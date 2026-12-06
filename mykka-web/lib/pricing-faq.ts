export interface PricingFaqItem {
  question: string
  answer: string
}

// Single source for both the visible pilot FAQ on /pricing and its FAQPage JSON-LD
// so structured data always matches visible page content.
export const PILOT_FAQ: PricingFaqItem[] = [
  {
    question: 'How much does Pretzel AI DLP cost during early access?',
    answer:
      'Pretzel is free during the pilot for up to 50 members per organization, with no cap on scans and all rule kinds included. Pricing will be announced with advance notice before anything changes.',
  },
  {
    question: 'Does Pretzel store the contents of AI prompts?',
    answer:
      'The full text of a prompt is never stored. Pretzel records which rule fired, which AI site, and which member triggered the event. For rules configured to report matched content, a short excerpt is stored in your organization’s audit log.',
  },
]
