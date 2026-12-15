export const isDeepEqual: {
  /**
   * @overload
   * @param {unknown} a
   * @param {unknown} b
   * @returns {boolean}
   */
  (a: unknown, b: unknown): boolean
  /**
   * @overload
   * @param {unknown} a
   * @returns {(c: unknown) => boolean}
   */
  (a: unknown): (c: unknown) => boolean
  /**
   * @overload
   * @param {unknown} a
   * @param {unknown} b
   * @param {import('./equal.js').EqualOptions} [options]
   * @param {boolean} [options.strict=false]
   * @param {boolean} [options.arrayOrderStrict=false]
   * @returns {boolean}
   */
  (
    a: unknown,
    b: unknown,
    options?: import('./equal.js').EqualOptions,
    strict?: boolean,
    arrayOrderStrict?: boolean,
  ): boolean
}
export const deepEqual: {
  /**
   * @overload
   * @param {unknown} a
   * @param {unknown} b
   * @returns {boolean}
   */
  (a: unknown, b: unknown): boolean
  /**
   * @overload
   * @param {unknown} a
   * @returns {(c: unknown) => boolean}
   */
  (a: unknown): (c: unknown) => boolean
  /**
   * @overload
   * @param {unknown} a
   * @param {unknown} b
   * @param {import('./equal.js').EqualOptions} [options]
   * @param {boolean} [options.strict=false]
   * @param {boolean} [options.arrayOrderStrict=false]
   * @returns {boolean}
   */
  (
    a: unknown,
    b: unknown,
    options?: import('./equal.js').EqualOptions,
    strict?: boolean,
    arrayOrderStrict?: boolean,
  ): boolean
}
export const deepEq: {
  /**
   * @overload
   * @param {unknown} a
   * @param {unknown} b
   * @returns {boolean}
   */
  (a: unknown, b: unknown): boolean
  /**
   * @overload
   * @param {unknown} a
   * @returns {(c: unknown) => boolean}
   */
  (a: unknown): (c: unknown) => boolean
  /**
   * @overload
   * @param {unknown} a
   * @param {unknown} b
   * @param {import('./equal.js').EqualOptions} [options]
   * @param {boolean} [options.strict=false]
   * @param {boolean} [options.arrayOrderStrict=false]
   * @returns {boolean}
   */
  (
    a: unknown,
    b: unknown,
    options?: import('./equal.js').EqualOptions,
    strict?: boolean,
    arrayOrderStrict?: boolean,
  ): boolean
}
export const isDeepDifferent: {
  /**
   * @overload
   * @param {unknown} a
   * @param {unknown} b
   * @returns {boolean}
   */
  (a: unknown, b: unknown): boolean
  /**
   * @overload
   * @param {unknown} a
   * @returns {(c: unknown) => boolean}
   */
  (a: unknown): (c: unknown) => boolean
}
export const deepDifferent: {
  /**
   * @overload
   * @param {unknown} a
   * @param {unknown} b
   * @returns {boolean}
   */
  (a: unknown, b: unknown): boolean
  /**
   * @overload
   * @param {unknown} a
   * @returns {(c: unknown) => boolean}
   */
  (a: unknown): (c: unknown) => boolean
}
export const deepDiff: {
  /**
   * @overload
   * @param {unknown} a
   * @param {unknown} b
   * @returns {boolean}
   */
  (a: unknown, b: unknown): boolean
  /**
   * @overload
   * @param {unknown} a
   * @returns {(c: unknown) => boolean}
   */
  (a: unknown): (c: unknown) => boolean
}
export namespace deep {
  export { different as isDifferent }
  export { different }
  export { different as diff }
  export { equal as isEqual }
  export { equal }
  export { equal as eq }
}
import { different } from './different.js'
import { equal } from './equal.js'
