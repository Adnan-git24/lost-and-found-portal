import { getSession } from './session.js';

const BASE = import.meta.env.VITE_API_URL || '/api';

export class ApiError extends Error {}

/**
 * Thin wrapper around fetch for the Spring Boot ApiResponse<T> envelope:
 *   { success: boolean, message: string, data: T }
 * The backend reports most failures with HTTP 200 and success=false,
 * so both cases are turned into a thrown ApiError here.
 */
export async function request(path, { method = 'GET', body, admin = false } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (admin) headers['X-ROLE'] = getSession()?.role || '';

  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError('Cannot reach the server. Check that the backend is running on port 8080.');
  }

  let payload = null;
  try {
    payload = await res.json();
  } catch {
    /* non-JSON response */
  }

  if (!payload) throw new ApiError(`Request failed (${res.status}).`);
  if (payload.success === false) throw new ApiError(payload.message || 'Something went wrong.');
  return payload.data;
}
