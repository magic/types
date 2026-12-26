// Written by Substack <3

import {
  isArray,
  isArrayBufferView,
  isDate,
  isFunction,
  isNull,
  isObject,
  isObjectNative,
  isUndefined,
} from '../fns.js'

/**
 * @typedef {object} EqualOptions
 * @property {boolean} [strict] compare array elements in place
 * @property {boolean} [arrayOrderStrict] element order is significant
 */

/**
 * @overload
 * @param {unknown} a
 * @param {unknown} b
 * @returns {boolean}
 */

/**
 * @overload
 * @param {unknown} a
 * @returns {(c: unknown) => boolean}
 */
/**
 * @overload
 * @param {unknown} a
 * @param {unknown} b
 * @param {import('./equal.js').EqualOptions} [options]
 * @param {boolean} [options.strict=false]
 * @param {boolean} [options.arrayOrderStrict=false]
 * @returns {boolean}
 */
export const equal = (a, ...rest) => {
  const [b, options = {}] = rest

  // curry — only when no second argument was passed at all. Testing the VALUE
  // instead (`isUndefined(b)`) made `equal(x, undefined)` return a predicate,
  // and a predicate is truthy: inside a comparison that reads as "equal", which
  // is how arrays of different lengths used to compare equal (see eq()).
  if (rest.length === 0) {
    if (isUndefined(a)) {
      return true
    }

    return c => equal(a, c, options)
  }

  return eq(a, b, options)
}

/**
 * The comparison itself — no curry, so every branch returns a boolean and a
 * missing counterpart compares as unequal rather than as a truthy function.
 *
 * @param {unknown} a
 * @param {unknown} b
 * @param {import('./equal.js').EqualOptions} [options]
 * @returns {boolean}
 */
const eq = (a, b, options = {}) => {
  const { strict = false, arrayOrderStrict = false } = options

  if (isNull(b)) {
    return a === b
  }

  // types must match
  if (typeof a !== typeof b) {
    return false
  }

  /* functions are handled by their toString value */
  if (isFunction(a) && isFunction(b)) {
    return a.toString() === b.toString()
  }

  if (!isObject(a) || !isObject(b)) {
    return a === b
  }

  // identical 'prototype' property.
  if ('prototype' in a && 'prototype' in b) {
    return a.prototype === b.prototype
  }

  // real types must match too
  if (Object.prototype.toString.call(a) !== Object.prototype.toString.call(b)) {
    return false
  }

  // dates
  if (isDate(a)) {
    return a.toString() === b.toString()
  }

  // binary data (Buffer, any TypedArray, DataView) — compare byte/element-wise.
  // isArrayBufferView (not isBuffer) so this is content-sensitive for ALL binary
  // types in EVERY environment, including browsers (no Node Buffer global).
  if (isArrayBufferView(a) && isArrayBufferView(b)) {
    if (a.length !== b.length) {
      return false
    }

    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) {
        return false
      }
    }

    return true
  }

  if (isArray(a) && isArray(b)) {
    if (a.length !== b.length) {
      return false
    }

    // Sort shallow copies, never the inputs: equal() is a pure predicate
    // and callers may pass shared (or identical) references.
    const left = !strict && !arrayOrderStrict ? [...a].sort() : a
    const right = !strict && !arrayOrderStrict ? [...b].sort() : b

    return !left.some((v, i) => !eq(v, right[i], options))
  }

  if (isObjectNative(a) && isObjectNative(b)) {
    const aObj = a
    const bObj = b

    const ka = Object.keys(aObj)
    const kb = Object.keys(bObj)

    // having the same number of owned properties (keys incorporates hasOwnProperty)
    if (ka.length !== kb.length) {
      return false
    }

    if (!strict) {
      ka.sort()
      kb.sort()
    }

    // ~~~cheap key test
    for (let i = 0; i < ka.length; i++) {
      if (ka[i] !== kb[i]) {
        return false
      }
    }

    // equivalent values for every corresponding key, and
    // ~~~ possibly expensive deep test
    return !ka.some(key => !eq(aObj[key], bObj[key], options))
  }

  return typeof a === typeof b
}

export default equal
