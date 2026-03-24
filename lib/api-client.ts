// Shared API fetch utility
// Eliminates duplicated fetch + error-handling boilerplate across hooks

export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

/**
 * Lightweight fetch wrapper with consistent error handling.
 * Throws `ApiError` on non-2xx responses, extracting the server error message.
 */
export async function apiFetch<T>(
  url: string,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(url, init)

  if (!res.ok) {
    const body = await res.json().catch(() => ({})) as Record<string, unknown>
    const errorObj = body?.error
    let message: string

    if (typeof errorObj === 'string') {
      message = errorObj
    } else if (
      typeof errorObj === 'object' &&
      errorObj !== null &&
      'message' in errorObj &&
      typeof (errorObj as Record<string, unknown>).message === 'string'
    ) {
      message = (errorObj as Record<string, unknown>).message as string
    } else if (typeof body?.message === 'string') {
      message = body.message as string
    } else {
      message = res.statusText || `Request failed with status ${res.status}`
    }

    throw new ApiError(res.status, message)
  }

  return res.json() as Promise<T>
}
