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
export declare function equal(a: unknown, b: unknown): boolean
export declare function equal(a: unknown): (c: unknown) => boolean
export declare function equal(
  a: unknown,
  b: unknown,
  options?: import('./equal.js').EqualOptions,
): boolean
export default equal
