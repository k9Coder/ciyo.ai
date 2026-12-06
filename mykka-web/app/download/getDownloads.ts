import { list } from '@vercel/blob'

export interface DownloadAsset {
  url: string
  size: number
}

export interface Downloads {
  version: string | null
  macArm: DownloadAsset | null
  macIntel: DownloadAsset | null
  windows: DownloadAsset | null
  linux: DownloadAsset | null
}

function extractSemver(pathname: string): [number, number, number] | null {
  const match = pathname.match(/(\d+)\.(\d+)\.(\d+)/)
  if (!match) return null
  return [Number(match[1]), Number(match[2]), Number(match[3])]
}

function compareDescSemver(aPath: string, bPath: string): number {
  const a = extractSemver(aPath)
  const b = extractSemver(bPath)
  if (!a && !b) return 0
  if (!a) return 1
  if (!b) return -1
  for (let i = 0; i < 3; i++) {
    if (b[i] !== a[i]) return b[i] - a[i]
  }
  return 0
}

function findAsset(blobs: { pathname: string; url: string; size: number }[], pattern: RegExp): DownloadAsset | null {
  const blob = blobs.find(b => pattern.test(b.pathname))
  if (!blob) return null
  return { url: blob.url, size: blob.size }
}

/** Reads installer blobs from Vercel Blob so a new release only needs new files uploaded, no code changes. */
export async function getDownloads(): Promise<Downloads> {
  let blobs: { pathname: string; url: string; size: number }[] = []
  try {
    const result = await list({ prefix: 'pretzel-desktop/' })
    blobs = [...result.blobs].sort((a, b) => compareDescSemver(a.pathname, b.pathname))
  } catch {
    return { version: null, macArm: null, macIntel: null, windows: null, linux: null }
  }

  const versionMatch = blobs.map(b => b.pathname.match(/(\d+\.\d+\.\d+)/)?.[1]).find(Boolean)
  const latestBlobs = versionMatch
    ? blobs.filter(b => b.pathname.includes(versionMatch))
    : blobs

  return {
    version: versionMatch ?? null,
    macArm: findAsset(latestBlobs, /arm64.*\.dmg$/i),
    macIntel: findAsset(latestBlobs, /^(?!.*arm64).*\.dmg$/i),
    windows: findAsset(latestBlobs, /\.exe$/i),
    linux: findAsset(latestBlobs, /\.AppImage$/i),
  }
}
