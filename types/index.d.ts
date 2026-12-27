export * from './fns.js'
export * as deep from './deep/index.js'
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
  eq: typeof import('./fns.js').isLengthEqual
  equal: typeof import('./fns.js').isLengthEqual
  gt: typeof import('./fns.js').isLengthGreater
  bigger: typeof import('./fns.js').isLengthGreater
  biggerequal: typeof import('./fns.js').isLengthGreaterOrEqual
  greater: typeof import('./fns.js').isLengthGreater
  greaterequal: typeof import('./fns.js').isLengthGreaterOrEqual
  gte: typeof import('./fns.js').isLengthGreaterOrEqual
  gteq: typeof import('./fns.js').isLengthGreaterOrEqual
  lower: typeof import('./fns.js').isLengthSmaller
  smaller: typeof import('./fns.js').isLengthSmaller
  lt: typeof import('./fns.js').isLengthSmaller
  lowerequal: typeof import('./fns.js').isLengthSmallerOrEqual
  smallerequal: typeof import('./fns.js').isLengthSmallerOrEqual
  lte: typeof import('./fns.js').isLengthSmallerOrEqual
  lteq: typeof import('./fns.js').isLengthSmallerOrEqual
  count: import('./lib.js').EnhancedLengthFunction
  length: import('./lib.js').EnhancedLengthFunction
  len: import('./lib.js').EnhancedLengthFunction
  ln: import('./lib.js').EnhancedLengthFunction
  isError: typeof import('./fns.js').isError
  error: typeof import('./fns.js').isError
  err: typeof import('./fns.js').isError
  isIterable: typeof import('./fns.js').isIterable
  isIter: typeof import('./fns.js').isIterable
  iterable: typeof import('./fns.js').isIterable
  iter: typeof import('./fns.js').isIterable
  isEmail: typeof import('./fns.js').isEmail
  isMail: typeof import('./fns.js').isEmail
  email: typeof import('./fns.js').isEmail
  mail: typeof import('./fns.js').isEmail
  isNull: typeof import('./fns.js').isNull
  isNil: typeof import('./fns.js').isNull
  null: typeof import('./fns.js').isNull
  nil: typeof import('./fns.js').isNull
  sym: typeof import('./fns.js').isSymbol
  symbol: typeof import('./fns.js').isSymbol
  isUndefinedOrNull: typeof import('./fns.js').isUndefinedOrNull
  undefinedOrNull: typeof import('./fns.js').isUndefinedOrNull
  undefinedOrNil: typeof import('./fns.js').isUndefinedOrNull
  undefOrNull: typeof import('./fns.js').isUndefinedOrNull
  undefOrNil: typeof import('./fns.js').isUndefinedOrNull
  isBuffer: typeof import('./fns.js').isBuffer
  buffer: typeof import('./fns.js').isBuffer
  buff: typeof import('./fns.js').isBuffer
  isArrayBufferView: typeof import('./fns.js').isArrayBufferView
  bufView: typeof import('./fns.js').isArrayBufferView
  arrBuffView: typeof import('./fns.js').isArrayBufferView
  isPromise: typeof import('./fns.js').isPromise
  promise: typeof import('./fns.js').isPromise
  isThenable: typeof import('./fns.js').isPromise
  isThen: typeof import('./fns.js').isPromise
  thenable: typeof import('./fns.js').isPromise
  then: typeof import('./fns.js').isPromise
  isArguments: typeof import('./fns.js').isArguments
  isArgs: typeof import('./fns.js').isArguments
  arguments: typeof import('./fns.js').isArguments
  args: typeof import('./fns.js').isArguments
  isUUID: typeof import('./fns.js').isUUID
  uuid: typeof import('./fns.js').isUUID
  isType: typeof import('./fns.js').isType
  testType: typeof import('./fns.js').isType
  type: typeof import('./fns.js').isType
  isTypes: typeof import('./fns.js').isType
  test: typeof import('./fns.js').isType
  types: typeof import('./fns.js').isType
  is: typeof import('./fns.js').isType
  isEmpty: typeof import('./fns.js').isEmpty
  empty: typeof import('./fns.js').isEmpty
  isNot: typeof import('./fns.js').isNot
  not: import('./lib.js').NotNamespace
  isNeq: typeof import('./fns.js').isNot
  neq: typeof import('./fns.js').isNot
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
  isBoolean: typeof import('./fns.js').isBoolean
  isBool: typeof import('./fns.js').isBoolean
  boolean: typeof import('./fns.js').isBoolean
  bool: typeof import('./fns.js').isBoolean
  isDefined: typeof import('./fns.js').isDefined
  isDef: typeof import('./fns.js').isDefined
  defined: typeof import('./fns.js').isDefined
  def: typeof import('./fns.js').isDefined
  isUndefined: typeof import('./fns.js').isUndefined
  isUndef: typeof import('./fns.js').isUndefined
  undefined: typeof import('./fns.js').isUndefined
  undef: typeof import('./fns.js').isUndefined
  isFunction: typeof import('./fns.js').isFunction
  isFunc: typeof import('./fns.js').isFunction
  isFn: typeof import('./fns.js').isFunction
  function: typeof import('./fns.js').isFunction
  func: typeof import('./fns.js').isFunction
  fn: typeof import('./fns.js').isFunction
  isAsyncFunction: typeof import('./fns.js').isAsyncFunction
  isAsyncFunc: typeof import('./fns.js').isAsyncFunction
  isAsyncFn: typeof import('./fns.js').isAsyncFunction
  asyncFunction: typeof import('./fns.js').isAsyncFunction
  asyncFunc: typeof import('./fns.js').isAsyncFunction
  asyncFn: typeof import('./fns.js').isAsyncFunction
  isGeneratorFunction: typeof import('./fns.js').isGeneratorFunction
  isGeneratorFn: typeof import('./fns.js').isGeneratorFunction
  isGeneratorFunc: typeof import('./fns.js').isGeneratorFunction
  generator: typeof import('./fns.js').isGeneratorFunction
  isGenerator: typeof import('./fns.js').isGeneratorFunction
  generatorFn: typeof import('./fns.js').isGeneratorFunction
  generatorFunc: typeof import('./fns.js').isGeneratorFunction
  generatorFunction: typeof import('./fns.js').isGeneratorFunction
  isNumber: typeof import('./fns.js').isNumber
  isNum: typeof import('./fns.js').isNumber
  number: typeof import('./fns.js').isNumber
  num: typeof import('./fns.js').isNumber
  isInteger: typeof import('./fns.js').isInteger
  isInt: typeof import('./fns.js').isInteger
  integer: typeof import('./fns.js').isInteger
  int: typeof import('./fns.js').isInteger
  isFloat: typeof import('./fns.js').isFloat
  float: typeof import('./fns.js').isFloat
  isObject: typeof import('./fns.js').isObject
  isObj: typeof import('./fns.js').isObject
  object: typeof import('./fns.js').isObject
  obj: typeof import('./fns.js').isObject
  isObjectNative: typeof import('./fns.js').isObjectNative
  objectNative: typeof import('./fns.js').isObjectNative
  isMergeableObject: typeof import('./fns.js').isMergeableObject
  mergeableObject: typeof import('./fns.js').isMergeableObject
  isMergeable: typeof import('./fns.js').isMergeableObject
  mergeable: typeof import('./fns.js').isMergeableObject
  isString: typeof import('./fns.js').isString
  isStr: typeof import('./fns.js').isString
  string: typeof import('./fns.js').isString
  str: typeof import('./fns.js').isString
  isRGBAObject: typeof import('./fns.js').isRGBAValue
  isRGBA: typeof import('./fns.js').isRGBAValue
  rgbaObject: typeof import('./fns.js').isRGBAValue
  rgba: typeof import('./fns.js').isRGBAValue
  isRGBObject: typeof import('./fns.js').isRGBValue
  isRGB: typeof import('./fns.js').isRGBValue
  rgbObject: typeof import('./fns.js').isRGBValue
  rgb: typeof import('./fns.js').isRGBValue
  isHexColor: typeof import('./fns.js').isHexColor
  isHex: typeof import('./fns.js').isHexColor
  hexColor: typeof import('./fns.js').isHexColor
  hex: typeof import('./fns.js').isHexColor
  isHexColor3: typeof import('./fns.js').isHexColor3
  isHex3: typeof import('./fns.js').isHexColor3
  hexColor3: typeof import('./fns.js').isHexColor3
  hex3: typeof import('./fns.js').isHexColor3
  isHexColor4: typeof import('./fns.js').isHexColor4
  isHex4: typeof import('./fns.js').isHexColor4
  hexColor4: typeof import('./fns.js').isHexColor4
  hex4: typeof import('./fns.js').isHexColor4
  isHexColor6: typeof import('./fns.js').isHexColor6
  isHex6: typeof import('./fns.js').isHexColor6
  hexColor6: typeof import('./fns.js').isHexColor6
  hex6: typeof import('./fns.js').isHexColor6
  isHexColor8: typeof import('./fns.js').isHexColor8
  isHex8: typeof import('./fns.js').isHexColor8
  hexColor8: typeof import('./fns.js').isHexColor8
  hex8: typeof import('./fns.js').isHexColor8
  isHexAlphaColor: typeof import('./fns.js').isHexAlphaColor
  isHexa: typeof import('./fns.js').isHexAlphaColor
  hexAlphaColor: typeof import('./fns.js').isHexAlphaColor
  hexa: typeof import('./fns.js').isHexAlphaColor
  isHexAlphaColor4: typeof import('./fns.js').isHexAlphaColor4
  isHexa4: typeof import('./fns.js').isHexAlphaColor4
  hexAlphaColor4: typeof import('./fns.js').isHexAlphaColor4
  hexa4: typeof import('./fns.js').isHexAlphaColor4
  isHexAlphaColor8: typeof import('./fns.js').isHexAlphaColor8
  isHexa8: typeof import('./fns.js').isHexAlphaColor8
  hexAlphaColor8: typeof import('./fns.js').isHexAlphaColor8
  hexa8: typeof import('./fns.js').isHexAlphaColor8
  isColor: typeof import('./fns.js').isColor
  isCol: typeof import('./fns.js').isColor
  color: typeof import('./fns.js').isColor
  col: typeof import('./fns.js').isColor
  isComparable: typeof import('./fns.js').isComparable
  Comparable: typeof import('./fns.js').isComparable
  comparable: typeof import('./fns.js').isComparable
  isDate: typeof import('./fns.js').isDate
  isTime: typeof import('./fns.js').isDate
  date: typeof import('./fns.js').isDate
  time: typeof import('./fns.js').isDate
  isRegExp: typeof import('./fns.js').isRegExp
  isRegex: typeof import('./fns.js').isRegExp
  regExp: typeof import('./fns.js').isRegExp
  regexp: typeof import('./fns.js').isRegExp
  regex: typeof import('./fns.js').isRegExp
  isTruthy: typeof import('./fns.js').isTruthy
  truthy: typeof import('./fns.js').isTruthy
  isFalsy: typeof import('./fns.js').isFalsy
  falsy: typeof import('./fns.js').isFalsy
  isLengthGreater: typeof import('./fns.js').isLengthGreater
  isLengthGreaterOrEqual: typeof import('./fns.js').isLengthGreaterOrEqual
  isLengthSmaller: typeof import('./fns.js').isLengthSmaller
  isLengthSmallerOrEqual: typeof import('./fns.js').isLengthSmallerOrEqual
  isLengthEqual: typeof import('./fns.js').isLengthEqual
  isMap: typeof import('./fns.js').isMap
  map: typeof import('./fns.js').isMap
  isSet: typeof import('./fns.js').isSet
  set: typeof import('./fns.js').isSet
  isWeakMap: typeof import('./fns.js').isWeakMap
  weakMap: typeof import('./fns.js').isWeakMap
  isWeakSet: typeof import('./fns.js').isWeakSet
  weakSet: typeof import('./fns.js').isWeakSet
  every: typeof import('./fns.js').isEvery
  all: typeof import('./fns.js').isEvery
  some: typeof import('./fns.js').isSome
  none: typeof import('./fns.js').isNone
  instance: typeof import('./fns.js').isInstanceOf
  instanceof: typeof import('./fns.js').isInstanceOf
  instanceOf: typeof import('./fns.js').isInstanceOf
  isCase: ((s: unknown, c?: 'up' | 'down') => boolean) & {
    upper: (s: unknown) => boolean
    lower: (s: unknown) => boolean
  }
  case: ((s: unknown, c?: 'up' | 'down') => boolean) & {
    upper: (s: unknown) => boolean
    lower: (s: unknown) => boolean
  }
  isUpperCase: typeof import('./fns.js').isUpperCase
  upperCase: typeof import('./fns.js').isUpperCase
  isLowerCase: typeof import('./fns.js').isLowerCase
  lowerCase: typeof import('./fns.js').isLowerCase
  isIp: typeof import('./fns.js').isIp
  ip: typeof import('./fns.js').isIp
  isIPv4: typeof import('./fns.js').isIPv4
  ipv4: typeof import('./fns.js').isIPv4
  v4: typeof import('./fns.js').isIPv4
  isIPv6: typeof import('./fns.js').isIPv6
  ipv6: typeof import('./fns.js').isIPv6
  v6: typeof import('./fns.js').isIPv6
  ipV4: typeof import('./fns.js').isIPv4
  ipV6: typeof import('./fns.js').isIPv6
  same: typeof import('./fns.js').isSameType
  sameType: typeof import('./fns.js').isSameType
  isSameType: typeof import('./fns.js').isSameType
  isSame: typeof import('./fns.js').isSameType
  ownProp: typeof import('./fns.js').isOwnProp
  prop: typeof import('./fns.js').isOwnProp
  ownProperty: typeof import('./fns.js').isOwnProp
  isOwnProp: typeof import('./fns.js').isOwnProp
  isOwnProperty: typeof import('./fns.js').isOwnProp
  isModule: typeof import('./fns.js').isModule
  module: typeof import('./fns.js').isModule
}
export declare const not: import('./lib.js').NotNamespace
export default is
