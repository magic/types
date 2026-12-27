/// <reference types="node" />
/**
 * Check if a value is an Array
 */
export declare const isArray: <P extends readonly ((e: unknown) => e is unknown)[]>(
  e: unknown,
  ...predicates: P
) => e is P extends readonly []
  ? unknown[]
  : (P[number] extends ((e: unknown) => e is infer U) ? U : never)[]
/**
 * Check if a value is a boolean
 * @param {unknown} e - value to test
 * @returns {e is boolean}
 */
export declare const isBoolean: (e: unknown) => e is boolean
/**
 * Check if a value is defined (not undefined)
 * @param {unknown} e - value to test
 * @returns {e is NonNullable<unknown>}
 */
export declare const isDefined: (e: unknown) => e is NonNullable<unknown>
/**
 * Check if a value is undefined
 * @param {unknown} e - value to test
 * @returns {e is undefined}
 */
export declare const isUndefined: (e: unknown) => e is undefined
/**
 * Check if a value is a function
 * @param {unknown} e - value to test
 * @returns {e is Function}
 */
export declare const isFunction: (e: unknown) => e is Function
/**
 * Check if a value is an async function
 * @param {unknown} e - value to test
 * @returns {e is (...args: unknown[]) => Promise<unknown>}
 */
export declare const isAsyncFunction: (e: unknown) => e is (...args: unknown[]) => Promise<unknown>
/**
 * Check if a value is a generator function
 * @param {unknown} e - value to test
 * @returns {e is GeneratorFunction}
 */
export declare const isGeneratorFunction: (e: unknown) => e is GeneratorFunction
/**
 * Check if a value is a number
 * @param {unknown} e - value to test
 * @returns {e is number}
 */
export declare const isNumber: (e: unknown) => e is number
/**
 * Check if a value is an integer
 * @param {unknown} e - value to test
 * @returns {e is number}
 */
export declare const isInteger: (e: unknown) => e is number
/**
 * Check if a value is a float (any number)
 * @param {unknown} e - value to test
 * @returns {e is number}
 */
export declare const isFloat: (e: unknown) => e is number
/**
 * Check if a value is an object (but not null)
 * @param {unknown} e - value to test
 * @returns {e is object}
 */
export declare const isObject: (e: unknown) => e is object
/**
 * Check if a value is a plain object (`{}`)
 * @param {unknown} e - value to test
 * @returns {e is Record<string, unknown>}
 */
export declare const isObjectNative: (e: unknown) => e is Record<string, unknown>
/**
 * Check if a value is mergeable (plain object, not Date or RegExp)
 * @param {unknown} e - value to test
 * @returns {e is Record<string, unknown>}
 */
export declare const isMergeableObject: (e: unknown) => e is Record<string, unknown>
/**
 * Alias for isMergeableObject
 * @type {(e: unknown) => e is Record<string, unknown>}
 */
export declare const isMergeable: (e: unknown) => e is Record<string, unknown>
/**
 * Check if a value is a string
 * @param {unknown} e - value to test
 * @returns {e is string}
 */
export declare const isString: (e: unknown) => e is string
/**
 * Check if a value is an RGB object {r,g,b}
 * @param {unknown} e - value to test
 * @returns {e is { r: number, g: number, b: number }}
 */
export declare const isRGBValue: (e: unknown) => e is {
  r: number
  g: number
  b: number
}
export declare const isRGBObject: typeof isRGBValue
/**
 * Check if a value is an RGBA object {r,g,b,a}
 * @param {unknown} e - value to test
 * @returns {e is { r: number, g: number, b: number, a: number }}
 */
export declare const isRGBAValue: (e: unknown) => e is {
  r: number
  g: number
  b: number
  a: number
}
export declare const isRGBAObject: typeof isRGBAValue
export declare const hexRegex: RegExp
/**
 * Check if a string is a valid hex color (#rgb, #rgba, #rrggbb, #rrggbbaa)
 * @param {unknown} e - value to test
 * @returns {boolean}
 */
export declare const isHexColor: (e: unknown) => boolean
/**
 * Check if a string is a 3-digit hex color
 * @param {unknown} e
 * @returns {boolean}
 */
export declare const isHexColor3: (e: unknown) => boolean
/**
 * Check if a string is a 4-digit hex color (#rgba)
 * @param {unknown} e
 * @returns {boolean}
 */
export declare const isHexColor4: (e: unknown) => boolean
/**
 * Check if a string is a 6-digit hex color (#rrggbb)
 * @param {unknown} e
 * @returns {boolean}
 */
export declare const isHexColor6: (e: unknown) => boolean
/**
 * Check if a string is an 8-digit hex color (#rrggbbaa)
 * @param {unknown} e
 * @returns {boolean}
 */
export declare const isHexColor8: (e: unknown) => boolean
/**
 * Check if a string is an alpha hex color (#rgba or #rrggbbaa)
 * @param {unknown} e
 * @returns {boolean}
 */
export declare const isHexAlphaColor: (e: unknown) => boolean
/**
 * Check if a string is a 4-digit alpha hex color (#rgba)
 * @param {unknown} e
 * @returns {boolean}
 */
export declare const isHexAlphaColor4: (e: unknown) => boolean
/**
 * Check if a string is an 8-digit alpha hex color (#rrggbbaa)
 * @param {unknown} e
 * @returns {boolean}
 */
export declare const isHexAlphaColor8: (e: unknown) => boolean
/**
 * Check if a value is a color (RGB, RGBA, or hex)
 * @param {unknown} e
 * @returns {boolean}
 */
export declare const isColor: (e: unknown) => boolean
/**
 * Check if a value is truthy
 * @param {unknown} e
 * @returns {boolean}
 */
export declare const isTruthy: (e: unknown) => boolean
/**
 * Check if a value is falsy or empty
 * @param {unknown} e
 * @returns {boolean}
 */
export declare const isFalsy: (e: unknown) => boolean
/**
 * Get the length/size of a value
 * - Arrays, strings, ArrayBuffer views (buffers / typed arrays) → `.length`
 * - Numbers → numeric value
 * - Maps, Sets → `.size`
 * - RegExp → pattern length
 * - Objects → number of keys
 * @param {unknown} arg
 * @returns {number} - length/size or -1 if unknown
 */
export declare const getLength: (arg: unknown) => number
/**
 * Compare two values by their length/size
 * @param {unknown} len
 * @param {unknown} e
 * @returns {boolean}
 */
export declare const compareCount: (len: unknown, e: unknown) => boolean
export declare function isLengthEqual(a: unknown, b: unknown): boolean
export declare function isLengthEqual(a: unknown): (c: unknown) => boolean
export declare function isLengthGreater(a: unknown, b: unknown): boolean
export declare function isLengthGreater(a: unknown): (c: unknown) => boolean
export declare function isLengthGreaterOrEqual(a: unknown, b: unknown): boolean
export declare function isLengthGreaterOrEqual(a: unknown): (c: unknown) => boolean
export declare function isLengthSmaller(a: unknown, b: unknown): boolean
export declare function isLengthSmaller(a: unknown): (c: unknown) => boolean
export declare function isLengthSmallerOrEqual(a: unknown, b: unknown): boolean
export declare function isLengthSmallerOrEqual(a: unknown): (c: unknown) => boolean
/**
 * Check if a value is empty
 * - null/undefined → true
 * - arrays, objects, regex → empty if size < 1
 * - errors/dates → never empty
 * - numbers, strings → falsy or 0, ""
 * @param {unknown} e
 * @returns {boolean}
 */
export declare const isEmpty: (e: unknown) => boolean
/**
 * Check if a value is iterable (Array-like with forEach or implements Symbol.iterator)
 * @param {unknown} e
 * @returns {e is Iterable<unknown>}
 */
export declare const isIterable: (e: unknown) => e is Iterable<unknown>
/**
 * Check if a string contains an `@` (naive email test)
 * @param {unknown} e
 * @returns {e is string}
 */
export declare const isEmail: (e: unknown) => e is string
/**
 * Check if a value is null
 * @param {unknown} e
 * @returns {e is null}
 */
export declare const isNull: (e: unknown) => e is null
/**
 * Check if a value is undefined or null
 * @param {unknown} e
 * @returns {e is null | undefined}
 */
export declare const isUndefinedOrNull: (e: unknown) => e is null | undefined
/**
 * Check if a value is a Node.js Buffer. Outside Node (where the `Buffer` global
 * does not exist) this is always `false` — there is no Buffer to be — guarded
 * so it never throws a ReferenceError in browsers. For the broader
 * "binary data comparable byte-wise" check (Buffer, any TypedArray, DataView)
 * use {@link isArrayBufferView}, which works in every environment.
 * @param {unknown} e
 * @returns {e is Buffer}
 */
export declare const isBuffer: (e: unknown) => e is Buffer
/**
 * Check if a value is an ArrayBuffer view — a Buffer, any TypedArray
 * (Uint8Array, Int8Array, Float64Array, …) or a DataView. Unlike `isBuffer`
 * this needs no Node global, so it works in browsers too; it is the predicate
 * for "binary data to compare byte-wise" (used by deep/equal and getLength).
 *
 * Note: a plain `ArrayBuffer` (the raw storage, not a view onto it) is NOT an
 * ArrayBuffer view — hence the name.
 *
 * The predicate narrows to the length-bearing, element-accessible shape
 * callers actually use (getLength reads `.length`, deep/equal indexes into it).
 * A `DataView` also passes `ArrayBuffer.isView` at runtime but has no
 * `.length`; it is the one value this predicate over-reports, and it is
 * pathological for both.
 * @param {unknown} e
 * @returns {e is { length: number; [index: number]: number }}
 */
export declare const isArrayBufferView: (e: unknown) => e is {
  length: number
  [index: number]: number
}
/**
 * Check if a value is a Promise
 * @param {unknown} e
 * @returns {e is Promise<unknown>}
 */
export declare const isPromise: (e: unknown) => e is Promise<unknown>
/**
 * Alias for isPromise
 * @type {(e: unknown) => e is Promise<unknown>}
 */
export declare const isThenable: (e: unknown) => e is Promise<unknown>
/**
 * Check if a value is the special `arguments` object
 * @param {unknown} e
 * @returns {e is IArguments}
 */
export declare const isArguments: (e: unknown) => e is IArguments
/**
 * Check if a string looks like a UUID v4 (basic structural test)
 * @param {unknown} e
 * @returns {boolean}
 */
export declare const isUUID: (e: unknown) => boolean
/**
 * Check if a value matches one of the given JS types
 * @param {unknown} e
 * @param {...string} types - typeof strings (e.g. "string", "number")
 * @returns {boolean}
 */
export declare const isType: (e: unknown, ...types: string[]) => boolean
export declare const isTypes: typeof isType
/**
 * Negation of isTypes
 * @param {unknown} e
 * @param {...string} types
 * @returns {boolean}
 */
export declare const isNot: (e: unknown, ...types: string[]) => boolean
/**
 * Check if two values have the same type
 * @param {unknown} a - first value to compare
 * @param {unknown} b - second value to compare
 * @returns {boolean} - true if both values are of the same type
 */
export declare const isSameType: (a: unknown, b: unknown) => boolean
/**
 * Check if a value is a string, number or a boolean
 * @param {unknown} a
 * @returns {a is string | number | boolean}
 */
export declare const isComparable: (a: unknown) => a is string | number | boolean
/**
 * Check if every element of an array matches a predicate
 * @template T
 * @param {T | T[]} arr - value or array of values to check
 * @param {((v: T) => boolean) | string} t - function or typeof string to validate elements
 * @returns {boolean} - true if all elements match the predicate
 */
export declare const isEvery: <T>(arr: T | T[], t: ((v: T) => boolean) | string) => boolean
/**
 * Check if some elements of an array match a predicate
 * @template T
 * @param {T | T[]} arr - value or array of values to check
 * @param {((v: T) => boolean) | string} t - function or typeof string to validate elements
 * @returns {boolean} - true if at least one element matches the predicate
 */
export declare const isSome: <T>(arr: T | T[], t: ((v: T) => boolean) | string) => boolean
/**
 * Check if no elements of an array match a predicate
 * @template T
 * @param {T | T[]} arr - value or array of values to check
 * @param {((v: T) => boolean) | string} t - function or typeof string to validate elements
 * @returns {boolean} - true if no elements match the predicate
 */
export declare const isNone: <T>(arr: T | T[], t: ((v: T) => boolean) | string) => boolean
/**
 * Check if a value is an instance of a given constructor
 * @template T
 * @param {unknown} e - value to check
 * @param {new (...args: any[]) => T} t - constructor function
 * @returns {e is T} - true if value is an instance of constructor
 */
export declare const isInstanceOf: <T>(e: unknown, t: new (...args: any[]) => T) => e is T
/**
 * Check if a value is an Error
 * @param {unknown} e - value to check
 * @returns {e is Error} - true if value is an Error
 */
export declare const isError: (e: unknown) => e is Error
/**
 * Check if a value is a Date
 * @param {unknown} e - value to check
 * @returns {e is Date} - true if value is a Date
 */
export declare const isDate: (e: unknown) => e is Date
/**
 * Check if a value is a RegExp
 * @param {unknown} e - value to check
 * @returns {e is RegExp} - true if value is a RegExp
 */
export declare const isRegExp: (e: unknown) => e is RegExp
/**
 * Check if a value is a Map
 * @param {unknown} a - value to check
 * @returns {a is Map<unknown, unknown>} - true if value is a Map
 */
export declare const isMap: (a: unknown) => a is Map<unknown, unknown>
/**
 * Check if a value is a Symbol
 * @param {unknown} a - value to check
 * @returns {a is Symbol} - true if value is a Symbol
 */
export declare const isSymbol: (a: unknown) => a is Symbol
/**
 * Check if a value is a Set
 * @param {unknown} a - value to check
 * @returns {a is Set<unknown>} - true if value is a Set
 */
export declare const isSet: (a: unknown) => a is Set<unknown>
/**
 * Check if a value is a WeakMap
 * @param {unknown} a - value to check
 * @returns {a is WeakMap<any, unknown>} - true if value is a WeakMap
 */
export declare const isWeakMap: (a: unknown) => a is WeakMap<any, unknown>
/**
 * Check if a value is a WeakSet
 * @param {unknown} a - value to check
 * @returns {a is WeakSet<any>} - true if value is a WeakSet
 */
export declare const isWeakSet: (a: unknown) => a is WeakSet<any>
/**
 * Check if a string is upper case
 * @param {unknown} s - value to check
 * @returns {s is string} - true if string is all upper case
 */
export declare const isUpperCase: (s: unknown) => s is string
/**
 * Check if a string is lower case
 * @param {unknown} s - value to check
 * @returns {s is string} - true if string is all lower case
 */
export declare const isLowerCase: (s: unknown) => s is string
/**
 * Check if an object has an own property key
 * @template {string | number | symbol} K
 * @param {unknown} o - object to check
 * @param {K} k - key to check
 * @returns {o is Record<K, unknown>} - true if object has own property key
 */
export declare const isOwnProp: <K extends string | number | symbol>(
  o: unknown,
  k: K,
) => o is Record<K, unknown>
/**
 * Check if an object has an own property key (alias of isOwnProp)
 * @param {unknown} o - object to check
 * @param {string} k - key to check
 * @returns {boolean} - true if object has own property key
 */
export declare const isOwnProperty: typeof isOwnProp
/**
 * Check if a value is a Module-like object
 * @param {unknown} s - value to check
 * @returns {s is object & { [Symbol.toStringTag]: 'Module' }} - true if value is a Module-like object
 */
export declare const isModule: (s: unknown) => s is object & {
  [Symbol.toStringTag]: 'Module'
}
/**
 * Check if a string is upper or lower case depending on mode
 * @type {((s: unknown, c?: 'up' | 'down') => boolean) & {
 *   upper: (s: unknown) => boolean,
 *   lower: (s: unknown) => boolean
 * }}
 */
export declare const isCase: ((s: unknown, c?: 'up' | 'down') => boolean) & {
  upper: (s: unknown) => boolean
  lower: (s: unknown) => boolean
}
/**
 * Check if a value is a valid IPv4 address
 * @param {unknown} a - value to check
 * @returns {boolean} - true if value is an IPv4 address
 */
export declare const isIPv4: (a: unknown) => boolean
/**
 * Check if a value is a valid IPv6 address
 * @param {unknown} a - value to check
 * @returns {boolean} - true if value is an IPv6 address
 */
export declare const isIPv6: (a: unknown) => boolean
export declare function isIp(a: unknown): boolean
export declare namespace isIp {
  export { isIPv4 as v4 }
  export { isIPv6 as v6 }
}
export declare const ipV4: typeof isIPv4
export declare const ipV6: typeof isIPv6
