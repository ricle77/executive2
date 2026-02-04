/* -------------------------------------------------------------------------- */
/*                                  SUCCESS                                   */
/* -------------------------------------------------------------------------- */

export type Success<T> = { success: true; data: T; error: null };

export function Success<T = null>(data: Readonly<T> = null as T): Success<T> {
  return { success: true, data, error: null };
}

/* -------------------------------------------------------------------------- */
/*                                  FAILURE                                   */
/* -------------------------------------------------------------------------- */

export type Failure<E extends Error> = { success: false; data: null; error: E };

export function Failure<E extends Error>(error: Readonly<E>): Failure<E> {
  return { success: false, data: null, error };
}
