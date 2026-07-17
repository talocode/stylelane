export class StyleLaneError extends Error {
  code?: string
  status?: number
  constructor(message: string, options?: { code?: string; status?: number }) {
    super(message)
    this.name = 'StyleLaneError'
    this.code = options?.code
    this.status = options?.status
  }
}

export class StyleLaneClient {
  private apiKey: string | undefined
  private baseUrl: string

  constructor(options: { apiKey?: string; baseUrl?: string } = {}) {
    this.apiKey = options.apiKey || process.env.TALOCODE_API_KEY
    this.baseUrl = (
      options.baseUrl ||
      process.env.TALOCODE_BASE_URL ||
      'https://api.talocode.site'
    ).replace(/\/+$/, '')
  }

  private async request<T>(method: string, path: string, body?: unknown): Promise<T> {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' }
    if (this.apiKey) headers.Authorization = `Bearer ${this.apiKey}`
    const response = await fetch(`${this.baseUrl}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    })
    if (!response.ok) {
      const data = (await response.json().catch(() => ({}))) as { error?: string; code?: string }
      throw new StyleLaneError(
        typeof data.error === 'string' ? data.error : `Request failed (${response.status})`,
        { code: data.code, status: response.status },
      )
    }
    return (await response.json()) as T
  }

  health() {
    return this.request('GET', '/v1/stylelane/health')
  }
  pricing() {
    return this.request('GET', '/v1/stylelane/pricing')
  }
  capabilities() {
    return this.request('GET', '/v1/stylelane/capabilities')
  }
  generate(input: Record<string, unknown>) {
    return this.request('POST', '/v1/stylelane/generate', input)
  }
  check(input: Record<string, unknown>) {
    return this.request('POST', '/v1/stylelane/check', input)
  }
}

export function createStyleLaneClient(options?: { apiKey?: string; baseUrl?: string }) {
  return new StyleLaneClient(options)
}
