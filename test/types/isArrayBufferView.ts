import type { Test } from '@magic/test'

import is, { isArrayBufferView } from '../../src/index.js'

export default [
  // --- true for every ArrayBuffer view -------------------------------------
  {
    fn: () => isArrayBufferView(new Uint8Array([1, 2])),
    info: 'Uint8Array is an ArrayBuffer view',
    expect: true,
  },
  {
    fn: () => isArrayBufferView(new Int8Array()),
    info: 'Int8Array is an ArrayBuffer view',
    expect: true,
  },
  {
    fn: () => isArrayBufferView(new Float64Array(4)),
    info: 'Float64Array is an ArrayBuffer view',
    expect: true,
  },
  {
    fn: () => isArrayBufferView(Buffer.from('x')),
    info: 'a Node Buffer IS an ArrayBuffer view (Buffer extends Uint8Array)',
    expect: true,
  },
  {
    fn: () => isArrayBufferView(new DataView(new ArrayBuffer(8))),
    info: 'DataView is an ArrayBuffer view',
    expect: true,
  },

  // --- false for a plain ArrayBuffer (storage, not a view) -----------------
  {
    fn: () => isArrayBufferView(new ArrayBuffer(8)),
    info: 'a plain ArrayBuffer is NOT a view — hence the name',
    expect: false,
  },

  // --- false for everything else -------------------------------------------
  { fn: () => isArrayBufferView({}), info: 'plain object', expect: false },
  { fn: () => isArrayBufferView([]), info: 'array', expect: false },
  { fn: () => isArrayBufferView('string'), info: 'string', expect: false },
  { fn: () => isArrayBufferView(0), info: 'number', expect: false },
  { fn: () => isArrayBufferView(null), info: 'null', expect: false },
  { fn: () => isArrayBufferView(undefined), info: 'undefined', expect: false },

  // --- namespace aliases ----------------------------------------------------
  {
    fn: () => is.isArrayBufferView(new Uint8Array()),
    info: 'is.isArrayBufferView alias',
    expect: true,
  },
  {
    fn: () => is.bufView(new Uint8Array()) && is.arrBuffView(new Uint8Array()),
    info: 'is.bufView / is.arrBuffView aliases',
    expect: true,
  },
  {
    fn: () => !is.bufView(new ArrayBuffer(8)),
    info: 'the aliases check VIEWS, not a plain ArrayBuffer',
    expect: true,
  },
  {
    fn: () => is.not.isArrayBufferView({}),
    info: 'is.not.isArrayBufferView is auto-generated',
    expect: true,
  },

  // --- isBuffer stays strict (the two predicates are distinct) -------------
  {
    fn: () => is.isArrayBufferView(new Uint8Array()) && !is.isBuffer(new Uint8Array()),
    info: 'a Uint8Array is an ArrayBuffer view but NOT a Buffer',
    expect: true,
  },
] satisfies Test[]
