import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter, Routes, Route, Navigate } from 'react-router-dom'

vi.mock('../src/hooks/useWireAuthToken', () => ({ useWireAuthToken: vi.fn() }))
vi.mock('../src/api', () => ({
  api: {
    onboarding: {
      applyTemplate: vi.fn(),
      applyGuided: vi.fn(),
      skip: vi.fn(),
    },
    tenant: { get: vi.fn() },
  },
}))

import { api } from '../src/api'
import { useTenant } from '../src/hooks/useTenant'
import { useWireAuthToken } from '../src/hooks/useWireAuthToken'
import { OnboardingProfilePage } from '../src/pages/OnboardingProfilePage'

// Stands in for TenantBootstrap's wizard gate: same useTenant() hook (and so
// the same refetchOnMount: false), bouncing back while the wizard isn't done.
function DashboardGate() {
  const { data } = useTenant()
  if (!data) return null
  if (!data.onboardingWizardCompleted) return <Navigate to="/onboarding/profile" replace />
  return <div>Dashboard</div>
}

function renderAt(qc: QueryClient) {
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={['/onboarding/profile']}>
        <Routes>
          <Route path="/onboarding/profile" element={<OnboardingProfilePage />} />
          <Route path="/dashboard" element={<DashboardGate />} />
          <Route path="/login" element={<div>Login</div>} />
          <Route path="/" element={<div>Home</div>} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  )
}

const newClient = () => new QueryClient({ defaultOptions: { queries: { retry: false } } })

async function renderFromRedirect() {
  const qc = newClient()
  vi.mocked(api.tenant.get).mockResolvedValueOnce({ onboardingWizardCompleted: false } as any)
  await qc.fetchQuery({ queryKey: ['tenant'], queryFn: api.tenant.get })
  return renderAt(qc)
}

beforeEach(() => {
  vi.clearAllMocks()
  vi.mocked(useWireAuthToken).mockReturnValue({ isLoaded: true, isSignedIn: true })
  vi.mocked(api.onboarding.applyGuided).mockResolvedValue({
    policyId: 'pol-1',
    wizardCompleted: true,
    subjectCount: 4,
    ruleCount: 18,
  })
  vi.mocked(api.onboarding.skip).mockResolvedValue({
    policyId: null,
    wizardCompleted: true,
  })
  vi.mocked(api.tenant.get).mockResolvedValue({ onboardingWizardCompleted: true } as any)
})

describe('OnboardingProfilePage', () => {
  it('walks through the guided wizard and lands on /dashboard with tailored payload', async () => {
    await renderFromRedirect()

    // Step 1: Language & Region -> continue (default English / US)
    expect(screen.getByText('What language & region do you work in?')).toBeInTheDocument()
    fireEvent.click(screen.getByText('Continue →'))

    // Step 2: Field & Team -> pick Finance, Accounting & Tax
    expect(screen.getByText('What field do you work in?')).toBeInTheDocument()
    fireEvent.click(screen.getByText('Finance, Accounting & Tax'))
    fireEvent.click(screen.getByText('Continue →'))

    // Step 3: Deep-dive tailored to Finance
    expect(screen.getByText('Deep-dive: Finance, Accounting & Tax')).toBeInTheDocument()
    fireEvent.click(screen.getByText('Continue →'))

    // Step 4: Field-filtered packs — Finance sees Passwords & Portal Logins, NOT Dev Secrets by default
    expect(screen.getByText('Recommended categories for Finance, Accounting & Tax')).toBeInTheDocument()
    expect(screen.getAllByText('Passwords & Portal Logins').length).toBeGreaterThan(0)
    expect(screen.queryByText('API Keys, Cloud & Dev Secrets')).not.toBeInTheDocument()
    fireEvent.click(screen.getByText('Continue →'))

    // Step 5: Org customization
    fireEvent.change(screen.getByLabelText('Protected company, client, or project names'), {
      target: { value: 'Acme Holdings' },
    })
    fireEvent.click(screen.getByText('+ Add'))
    fireEvent.click(screen.getByText('Review my policy →'))

    // Step 6: Review & Activate
    expect(screen.getByText('Review your tailored policy')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Activate policy/i }))

    expect(await screen.findByText('Dashboard')).toBeInTheDocument()
    expect(api.onboarding.applyGuided).toHaveBeenCalledWith(
      expect.objectContaining({
        language: 'en',
        region: 'us',
        field: 'finance',
        customTerms: ['Acme Holdings'],
        selectedPacks: expect.arrayContaining(['payments', 'pii', 'finance_hr', 'passwords']),
      }),
    )
  })

  it('switches the entire wizard UI and direction to Hebrew (RTL) when Hebrew is picked', async () => {
    await renderFromRedirect()

    // Click Hebrew card in Step 1 (there is also a quick toggle in the header; click the Hebrew card button)
    fireEvent.click(screen.getByText('Hebrew'))

    expect(screen.getByText('באיזו שפה ואזור אתם עובדים?')).toBeInTheDocument()
    fireEvent.click(screen.getByText('← המשך'))
    expect(screen.getByText('באיזה תחום אתם עוסקים?')).toBeInTheDocument()
    expect(screen.getByText('חשבונאות, מסים ופיננסים')).toBeInTheDocument()
  })

  it('offers Basic Safety Net or empty skip and lands on /dashboard', async () => {
    await renderFromRedirect()

    fireEvent.click(screen.getByText('Skip for now'))
    fireEvent.click(screen.getByText('Start with Basic Safety Net (Recommended)'))

    expect(await screen.findByText('Dashboard')).toBeInTheDocument()
    expect(api.onboarding.skip).toHaveBeenCalledWith({ applySafetyNet: true, language: 'en' })
  })

  it('supports skipping with an empty policy', async () => {
    await renderFromRedirect()

    fireEvent.click(screen.getByText('Skip for now'))
    fireEvent.click(screen.getByText('Skip with empty policy'))

    expect(await screen.findByText('Dashboard')).toBeInTheDocument()
    expect(api.onboarding.skip).toHaveBeenCalledWith(undefined)
  })

  describe('visited directly (typed-in URL)', () => {
    it('redirects to the dashboard when the wizard is already completed', async () => {
      renderAt(newClient())
      expect(await screen.findByText('Dashboard')).toBeInTheDocument()
      expect(screen.queryByText('What language & region do you work in?')).not.toBeInTheDocument()
    })

    it('shows the wizard when it is not completed yet', async () => {
      vi.mocked(api.tenant.get).mockResolvedValue({ onboardingWizardCompleted: false } as any)
      renderAt(newClient())
      expect(await screen.findByText('What language & region do you work in?')).toBeInTheDocument()
    })

    it('redirects to /login when signed out, without fetching the tenant', async () => {
      vi.mocked(useWireAuthToken).mockReturnValue({ isLoaded: true, isSignedIn: false })
      renderAt(newClient())
      expect(await screen.findByText('Login')).toBeInTheDocument()
      expect(api.tenant.get).not.toHaveBeenCalled()
    })

    it('hands off to / when the tenant cannot be loaded (e.g. a plain member gets 403)', async () => {
      vi.mocked(api.tenant.get).mockRejectedValue(new Error('Forbidden'))
      renderAt(newClient())
      expect(await screen.findByText('Home')).toBeInTheDocument()
    })
  })
})
