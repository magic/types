/**
 * @overload
 * @param {unknown} a
 * @param {unknown} b
 * @returns {boolean}
 */
export function equal(a: unknown, b: unknown): boolean
/**
 * @overload
 * @param {unknown} a
 * @returns {(c: unknown) => boolean}
 */
export function equal(a: unknown): (c: unknown) => boolean
/**
 * @overload
 * @param {unknown} a
 * @param {unknown} b
 * @param {EqualOptions} [options]
 * @param {boolean} [options.strict=false]
 * @param {boolean} [options.arrayOrderStrict=false]
 * @returns {boolean}
 */
export function equal(
  a: unknown,
  b: unknown,
  options?: EqualOptions,
  strict?: boolean,
  arrayOrderStrict?: boolean,
): boolean
export default equal
export type EqualOptions = {
  /**
   * compare array elements in place
   */
  strict?: boolean
  /**
   * element order is significant
   */
  arrayOrderStrict?: boolean
}
