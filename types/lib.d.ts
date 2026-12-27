import * as fns from './fns.js'
export type LengthComparison = typeof fns.isLengthEqual
export type EnhancedLengthFunction = typeof fns.getLength & {
  eq: LengthComparison
  equal: LengthComparison
  gt: LengthComparison
  bigger: LengthComparison
  biggerequal: LengthComparison
  greater: LengthComparison
  greaterequal: LengthComparison
  gte: LengthComparison
  gteq: LengthComparison
  lower: LengthComparison
  smaller: LengthComparison
  lt: LengthComparison
  lowerequal: LengthComparison
  smallerequal: LengthComparison
  lte: LengthComparison
  lteq: LengthComparison
}
export type NotNamespace = ((e: unknown, ...types: string[]) => boolean) & {
  [key: string]: any
}
export declare const is: {
  isDeepEqual: typeof import('./deep/equal.js').equal
  deepEqual: typeof import('./deep/equal.js').equal
  deepEq: typeof import('./deep/equal.js').equal
  isDeepDifferent: typeof import('./deep/different.js').different
  deepDifferent: typeof import('./deep/different.js').different
  deepDiff: typeof import('./deep/different.js').different
  deep: {
    isDifferent: typeof import('./deep/different.js').different
    different: typeof import('./deep/different.js').different
    diff: typeof import('./deep/different.js').different
    isEqual: typeof import('./deep/equal.js').equal
    equal: typeof import('./deep/equal.js').equal
    eq: typeof import('./deep/equal.js').equal
  }
  eq: typeof fns.isLengthEqual
  equal: typeof fns.isLengthEqual
  gt: typeof fns.isLengthGreater
  bigger: typeof fns.isLengthGreater
  biggerequal: typeof fns.isLengthGreaterOrEqual
  greater: typeof fns.isLengthGreater
  greaterequal: typeof fns.isLengthGreaterOrEqual
  gte: typeof fns.isLengthGreaterOrEqual
  gteq: typeof fns.isLengthGreaterOrEqual
  lower: typeof fns.isLengthSmaller
  smaller: typeof fns.isLengthSmaller
  lt: typeof fns.isLengthSmaller
  lowerequal: typeof fns.isLengthSmallerOrEqual
  smallerequal: typeof fns.isLengthSmallerOrEqual
  lte: typeof fns.isLengthSmallerOrEqual
  lteq: typeof fns.isLengthSmallerOrEqual
  count: EnhancedLengthFunction
  length: EnhancedLengthFunction
  len: EnhancedLengthFunction
  ln: EnhancedLengthFunction
  isError: typeof fns.isError
  error: typeof fns.isError
  err: typeof fns.isError
  isIterable: typeof fns.isIterable
  isIter: typeof fns.isIterable
  iterable: typeof fns.isIterable
  iter: typeof fns.isIterable
  isEmail: typeof fns.isEmail
  isMail: typeof fns.isEmail
  email: typeof fns.isEmail
  mail: typeof fns.isEmail
  isNull: typeof fns.isNull
  isNil: typeof fns.isNull
  null: typeof fns.isNull
  nil: typeof fns.isNull
  sym: typeof fns.isSymbol
  symbol: typeof fns.isSymbol
  isUndefinedOrNull: typeof fns.isUndefinedOrNull
  undefinedOrNull: typeof fns.isUndefinedOrNull
  undefinedOrNil: typeof fns.isUndefinedOrNull
  undefOrNull: typeof fns.isUndefinedOrNull
  undefOrNil: typeof fns.isUndefinedOrNull
  isBuffer: typeof fns.isBuffer
  buffer: typeof fns.isBuffer
  buff: typeof fns.isBuffer
  isArrayBufferView: typeof fns.isArrayBufferView
  bufView: typeof fns.isArrayBufferView
  arrBuffView: typeof fns.isArrayBufferView
  isPromise: typeof fns.isPromise
  promise: typeof fns.isPromise
  isThenable: typeof fns.isPromise
  isThen: typeof fns.isPromise
  thenable: typeof fns.isPromise
  then: typeof fns.isPromise
  isArguments: typeof fns.isArguments
  isArgs: typeof fns.isArguments
  arguments: typeof fns.isArguments
  args: typeof fns.isArguments
  isUUID: typeof fns.isUUID
  uuid: typeof fns.isUUID
  isType: typeof fns.isType
  testType: typeof fns.isType
  type: typeof fns.isType
  isTypes: typeof fns.isType
  test: typeof fns.isType
  types: typeof fns.isType
  is: typeof fns.isType
  isEmpty: typeof fns.isEmpty
  empty: typeof fns.isEmpty
  isNot: typeof fns.isNot
  not: NotNamespace
  isNeq: typeof fns.isNot
  neq: typeof fns.isNot
  isArray: <P extends readonly ((e: unknown) => e is unknown)[]>(
    e: unknown,
    ...predicates: P
  ) => e is P extends readonly []
    ? unknown[]
    : (P[number] extends ((e: unknown) => e is infer U) ? U : never)[]
  isArr: <P extends readonly ((e: unknown) => e is unknown)[]>(
    e: unknown,
    ...predicates: P
  ) => e is P extends readonly []
    ? unknown[]
    : (P[number] extends ((e: unknown) => e is infer U) ? U : never)[]
  array: <P extends readonly ((e: unknown) => e is unknown)[]>(
    e: unknown,
    ...predicates: P
  ) => e is P extends readonly []
    ? unknown[]
    : (P[number] extends ((e: unknown) => e is infer U) ? U : never)[]
  arr: <P extends readonly ((e: unknown) => e is unknown)[]>(
    e: unknown,
    ...predicates: P
  ) => e is P extends readonly []
    ? unknown[]
    : (P[number] extends ((e: unknown) => e is infer U) ? U : never)[]
  isBoolean: typeof fns.isBoolean
  isBool: typeof fns.isBoolean
  boolean: typeof fns.isBoolean
  bool: typeof fns.isBoolean
  isDefined: typeof fns.isDefined
  isDef: typeof fns.isDefined
  defined: typeof fns.isDefined
  def: typeof fns.isDefined
  isUndefined: typeof fns.isUndefined
  isUndef: typeof fns.isUndefined
  undefined: typeof fns.isUndefined
  undef: typeof fns.isUndefined
  isFunction: typeof fns.isFunction
  isFunc: typeof fns.isFunction
  isFn: typeof fns.isFunction
  function: typeof fns.isFunction
  func: typeof fns.isFunction
  fn: typeof fns.isFunction
  isAsyncFunction: typeof fns.isAsyncFunction
  isAsyncFunc: typeof fns.isAsyncFunction
  isAsyncFn: typeof fns.isAsyncFunction
  asyncFunction: typeof fns.isAsyncFunction
  asyncFunc: typeof fns.isAsyncFunction
  asyncFn: typeof fns.isAsyncFunction
  isGeneratorFunction: typeof fns.isGeneratorFunction
  isGeneratorFn: typeof fns.isGeneratorFunction
  isGeneratorFunc: typeof fns.isGeneratorFunction
  generator: typeof fns.isGeneratorFunction
  isGenerator: typeof fns.isGeneratorFunction
  generatorFn: typeof fns.isGeneratorFunction
  generatorFunc: typeof fns.isGeneratorFunction
  generatorFunction: typeof fns.isGeneratorFunction
  isNumber: typeof fns.isNumber
  isNum: typeof fns.isNumber
  number: typeof fns.isNumber
  num: typeof fns.isNumber
  isInteger: typeof fns.isInteger
  isInt: typeof fns.isInteger
  integer: typeof fns.isInteger
  int: typeof fns.isInteger
  isFloat: typeof fns.isFloat
  float: typeof fns.isFloat
  isObject: typeof fns.isObject
  isObj: typeof fns.isObject
  object: typeof fns.isObject
  obj: typeof fns.isObject
  isObjectNative: typeof fns.isObjectNative
  objectNative: typeof fns.isObjectNative
  isMergeableObject: typeof fns.isMergeableObject
  mergeableObject: typeof fns.isMergeableObject
  isMergeable: typeof fns.isMergeableObject
  mergeable: typeof fns.isMergeableObject
  isString: typeof fns.isString
  isStr: typeof fns.isString
  string: typeof fns.isString
  str: typeof fns.isString
  isRGBAObject: typeof fns.isRGBAValue
  isRGBA: typeof fns.isRGBAValue
  rgbaObject: typeof fns.isRGBAValue
  rgba: typeof fns.isRGBAValue
  isRGBObject: typeof fns.isRGBValue
  isRGB: typeof fns.isRGBValue
  rgbObject: typeof fns.isRGBValue
  rgb: typeof fns.isRGBValue
  isHexColor: typeof fns.isHexColor
  isHex: typeof fns.isHexColor
  hexColor: typeof fns.isHexColor
  hex: typeof fns.isHexColor
  isHexColor3: typeof fns.isHexColor3
  isHex3: typeof fns.isHexColor3
  hexColor3: typeof fns.isHexColor3
  hex3: typeof fns.isHexColor3
  isHexColor4: typeof fns.isHexColor4
  isHex4: typeof fns.isHexColor4
  hexColor4: typeof fns.isHexColor4
  hex4: typeof fns.isHexColor4
  isHexColor6: typeof fns.isHexColor6
  isHex6: typeof fns.isHexColor6
  hexColor6: typeof fns.isHexColor6
  hex6: typeof fns.isHexColor6
  isHexColor8: typeof fns.isHexColor8
  isHex8: typeof fns.isHexColor8
  hexColor8: typeof fns.isHexColor8
  hex8: typeof fns.isHexColor8
  isHexAlphaColor: typeof fns.isHexAlphaColor
  isHexa: typeof fns.isHexAlphaColor
  hexAlphaColor: typeof fns.isHexAlphaColor
  hexa: typeof fns.isHexAlphaColor
  isHexAlphaColor4: typeof fns.isHexAlphaColor4
  isHexa4: typeof fns.isHexAlphaColor4
  hexAlphaColor4: typeof fns.isHexAlphaColor4
  hexa4: typeof fns.isHexAlphaColor4
  isHexAlphaColor8: typeof fns.isHexAlphaColor8
  isHexa8: typeof fns.isHexAlphaColor8
  hexAlphaColor8: typeof fns.isHexAlphaColor8
  hexa8: typeof fns.isHexAlphaColor8
  isColor: typeof fns.isColor
  isCol: typeof fns.isColor
  color: typeof fns.isColor
  col: typeof fns.isColor
  isComparable: typeof fns.isComparable
  Comparable: typeof fns.isComparable
  comparable: typeof fns.isComparable
  isDate: typeof fns.isDate
  isTime: typeof fns.isDate
  date: typeof fns.isDate
  time: typeof fns.isDate
  isRegExp: typeof fns.isRegExp
  isRegex: typeof fns.isRegExp
  regExp: typeof fns.isRegExp
  regexp: typeof fns.isRegExp
  regex: typeof fns.isRegExp
  isTruthy: typeof fns.isTruthy
  truthy: typeof fns.isTruthy
  isFalsy: typeof fns.isFalsy
  falsy: typeof fns.isFalsy
  isLengthGreater: typeof fns.isLengthGreater
  isLengthGreaterOrEqual: typeof fns.isLengthGreaterOrEqual
  isLengthSmaller: typeof fns.isLengthSmaller
  isLengthSmallerOrEqual: typeof fns.isLengthSmallerOrEqual
  isLengthEqual: typeof fns.isLengthEqual
  isMap: typeof fns.isMap
  map: typeof fns.isMap
  isSet: typeof fns.isSet
  set: typeof fns.isSet
  isWeakMap: typeof fns.isWeakMap
  weakMap: typeof fns.isWeakMap
  isWeakSet: typeof fns.isWeakSet
  weakSet: typeof fns.isWeakSet
  every: typeof fns.isEvery
  all: typeof fns.isEvery
  some: typeof fns.isSome
  none: typeof fns.isNone
  instance: typeof fns.isInstanceOf
  instanceof: typeof fns.isInstanceOf
  instanceOf: typeof fns.isInstanceOf
  isCase: ((s: unknown, c?: 'up' | 'down') => boolean) & {
    upper: (s: unknown) => boolean
    lower: (s: unknown) => boolean
  }
  case: ((s: unknown, c?: 'up' | 'down') => boolean) & {
    upper: (s: unknown) => boolean
    lower: (s: unknown) => boolean
  }
  isUpperCase: typeof fns.isUpperCase
  upperCase: typeof fns.isUpperCase
  isLowerCase: typeof fns.isLowerCase
  lowerCase: typeof fns.isLowerCase
  isIp: typeof fns.isIp
  ip: typeof fns.isIp
  isIPv4: typeof fns.isIPv4
  ipv4: typeof fns.isIPv4
  v4: typeof fns.isIPv4
  isIPv6: typeof fns.isIPv6
  ipv6: typeof fns.isIPv6
  v6: typeof fns.isIPv6
  ipV4: typeof fns.isIPv4
  ipV6: typeof fns.isIPv6
  same: typeof fns.isSameType
  sameType: typeof fns.isSameType
  isSameType: typeof fns.isSameType
  isSame: typeof fns.isSameType
  ownProp: typeof fns.isOwnProp
  prop: typeof fns.isOwnProp
  ownProperty: typeof fns.isOwnProp
  isOwnProp: typeof fns.isOwnProp
  isOwnProperty: typeof fns.isOwnProp
  isModule: typeof fns.isModule
  module: typeof fns.isModule
}
export default is
