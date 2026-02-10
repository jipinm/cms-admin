import {
  defineComponent as e,
  toDisplayString as t,
  shallowRef as n,
  provide as o,
  inject as l,
  camelize as r,
  Fragment as a,
  isVNode as i,
  Comment as s,
  Text as u,
  reactive as c,
  watch as d,
  watchEffect as p,
  computed as v,
  onUnmounted as f,
  ref as h,
  openBlock as m,
  createElementBlock as y,
  normalizeClass as g,
  normalizeStyle as w,
  createElementVNode as x,
  renderSlot as b,
  createCommentVNode as C,
  renderList as S,
  onBeforeUnmount as R,
  unref as E,
  resolveDirective as k,
  withDirectives as _,
  createBlock as K,
  resolveDynamicComponent as I,
  vShow as O,
  toRaw as $,
  withModifiers as P,
  nextTick as T,
  onMounted as M,
  render as j,
  createVNode as A,
  getCurrentInstance as H,
  mergeProps as D,
  withCtx as F,
  Teleport as B,
  normalizeProps as N,
  vModelText as z,
  resolveComponent as L,
  h as W,
  triggerRef as V,
  cloneVNode as U,
  createTextVNode as G,
  guardReactiveProps as Y,
  onActivated as X,
  toRef as q,
  isReactive as Q
} from 'vue'
import Z from 'ant-design-vue/es/spin'
import J from 'ant-design-vue/es/pagination'
import ee from 'ant-design-vue/es/tooltip'
import te from 'ant-design-vue/es/empty'
import ne from 'ant-design-vue/es/button'
import oe from 'ant-design-vue/es/dropdown'
import le, { SubMenu as re, Item as ae } from 'ant-design-vue/es/menu'
var ie = '4.3.17',
  se = e({ name: 'STableColumn', slots: Object })
;(se.render = function (e, n, o, l, r, a) {
  return t(null)
}),
  (se.__file = 'src/components/Column.vue')
var ue = e({ name: 'STableColumnGroup', slots: Object, __SURELY_TABLE_COLUMN_GROUP: !0 })
;(ue.render = function (e, n, o, l, r, a) {
  return t(null)
}),
  (ue.__file = 'src/components/ColumnGroup.vue')
const ce = n(!0),
  de = n('light'),
  pe = n('#1677ff'),
  ve = n('surely-table'),
  fe = (e) => {
    void 0 !== e.animateRows && (ce.value = !!e.animateRows),
      void 0 !== e.theme && (de.value = e.theme),
      void 0 !== e.primaryColor && (pe.value = e.primaryColor),
      void 0 !== e.prefixCls && (ve.value = e.prefixCls)
  },
  he = Symbol('TableContextProps'),
  me = () => l(he, {})
let ye, ge
function we() {
  return void 0 === ge && (ge = /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform)), ge
}
function xe() {
  return (
    void 0 === ye &&
      (ye =
        (/iPad|iPhone|iPod/.test(navigator.platform) ||
          ('MacIntel' === navigator.platform && navigator.maxTouchPoints > 1)) &&
        !window.MSStream),
    ye
  )
}
const be = /Chrome\/(\d+)/.exec(navigator.userAgent)
be && be[1]
const Ce = {},
  Se = (() => {
    const e = {
      select: 'input',
      change: 'input',
      submit: 'form',
      reset: 'form',
      error: 'img',
      load: 'img',
      abort: 'img'
    }
    return (t) => {
      if ('boolean' == typeof Ce[t]) return Ce[t]
      const n = document.createElement(e[t] || 'div')
      return (Ce[(t = 'on' + t)] = t in n)
    }
  })(),
  Re = Array.isArray,
  Ee = (e) => null !== e && 'object' == typeof e
function ke(e, t) {
  return t ? `${t}-${e}` : `${e}`
}
function _e(e) {
  for (const t in e) Object.prototype.hasOwnProperty.call(e, t) && delete e[t]
}
function Ke(e) {
  return null == e ? [] : Array.isArray(e) ? e : [e]
}
function Ie(e, t) {
  if (!t && 'number' != typeof t) return e
  const n = Ke(t)
  let o = e
  for (let e = 0; e < n.length; e += 1) {
    if (!o) return null
    o = o[n[e]]
  }
  return o
}
const Oe = (e = [], t = !0) => {
  const n = Array.isArray(e) ? e : [e],
    o = []
  return (
    n.forEach((e) => {
      var n, l
      Array.isArray(e)
        ? o.push(...Oe(e, t))
        : e && e.type === a
          ? o.push(...Oe(e.children, t))
          : e && i(e)
            ? ((!t ||
                ((l = e) &&
                  (l.type === s ||
                    (l.type === a && 0 === l.children.length) ||
                    (l.type === u && '' === l.children.trim())))) &&
                t) ||
              o.push(e)
            : null != (n = e) && '' !== n && o.push(e)
    }),
    o
  )
}
function $e(e = []) {
  const t = Oe(e),
    n = []
  return (
    t.forEach((e) => {
      var t, o, l, a
      if (!e) return
      const i = e.key,
        s = (null === (t = e.props) || void 0 === t ? void 0 : t.style) || {},
        u = (null === (o = e.props) || void 0 === o ? void 0 : o.class) || '',
        c = e.props || {}
      for (const [e, t] of Object.entries(c)) c[r(e)] = t
      const { default: d, ...p } = e.children || {},
        v = Object.assign({}, p, c, { style: s, class: u })
      if (
        (i && (v.key = i),
        null === (l = e.type) || void 0 === l ? void 0 : l.__SURELY_TABLE_COLUMN_GROUP)
      )
        v.children = $e('function' == typeof d ? d() : d)
      else {
        const t = null === (a = e.children) || void 0 === a ? void 0 : a.default
        v.customRender = v.customRender || t
      }
      n.push(v)
    }),
    n
  )
}
const Pe = (e, t, n) =>
  0 !== n && Math.max(Math.abs(e.clientX - t.clientX), Math.abs(e.clientY - t.clientY)) <= n
function Te(e, t, n) {
  let o,
    l = e,
    r = []
  const a = t.length
  for (let e = 0; e < a; e++) {
    ;(o = l[t[e]]), e === a - 1 && (r = l), (l = (null == o ? void 0 : o[n]) || [])
  }
  return r.splice(t[a - 1], 1), r
}
function Me(e, t, n, o) {
  let l,
    r = e,
    a = []
  const i = t.length
  if (0 === i) return e.splice(0, 0, o), e
  for (let e = 0; e < i; e++) {
    ;(l = r[t[e]]), e === i - 1 && (a = r), (r = (null == l ? void 0 : l[n]) || [])
  }
  return a.splice(t[i - 1] + 1, 0, o), a
}
const je = (e) => {
  let t = !1
  try {
    t = e && 'function' == typeof e.then && 'function' == typeof e.catch
  } catch (e) {
    t = !1
  }
  return t
}
function Ae(e) {
  return e.some((e) => !i(e) || (e.type !== s && !(e.type === a && !Ae(e.children)))) ? e : null
}
let He = 0
const De = () => {
    if (!xe() || Se('dblclick')) return !1
    const e = new Date().getTime(),
      t = e - He < 200
    return (He = e), t
  },
  Fe = Symbol('SummaryCtx'),
  Be = Symbol('SummaryRowCtx')
e({
  name: 'SummaryContextProvider',
  props: { value: { type: Object } },
  setup(e, { slots: t }) {
    const n = c({})
    return (
      d(
        () => e.value,
        () => {
          _e(n), Object.assign(n, e.value)
        },
        { immediate: !0 }
      ),
      ((e) => {
        o(Fe, e)
      })(n),
      () => {
        var e
        return null === (e = t.default) || void 0 === e ? void 0 : e.call(t)
      }
    )
  }
})
let Ne = {}
function ze(e, t) {
  'production' === process.env.NODE_ENV || e || void 0 === console || console.error(`Warning: ${t}`)
}
function Le(e, t) {
  !(function (e, t, n) {
    t || Ne[n] || (e(!1, n), (Ne[n] = !0))
  })(ze, e, t)
}
var We = (e, t, n) => {
  Le(e, `[@surely-vue/table: ${t}] ${n}`)
}
function Ve(e, t) {
  const o = n()
  return (
    p(
      () => {
        o.value = e()
      },
      { flush: (null == t ? void 0 : t.flush) || 'sync' }
    ),
    o
  )
}
let Ue = 1
var Ge = e({
  name: 'STableSummaryCell',
  props: {
    index: { type: Number },
    colSpan: { type: Number, default: 1 },
    align: { type: String },
    columnKey: String
  },
  setup(e) {
    const t = l(Fe, {}),
      n = me(),
      o = l(Be, {}),
      r = 'id_' + Ue++,
      a = Ve(() => (e.columnKey ? n.columnKeyIndexMap.value[e.columnKey] : e.index)),
      i = v(() => ((e, t) => e >= 0 && e <= t)(a.value, n.allColumns.value.length))
    p(() => {
      i.value && o.updateCell(r, a.value, e.colSpan),
        'production' !== process.env.NODE_ENV &&
          setTimeout(() => {
            We(
              i.value,
              'TableSummaryCell',
              `'index=${e.index}' or 'columnKey=${e.columnKey}' is not valid`
            )
          })
    }),
      f(() => {
        o.removeCell(r)
      })
    const s = v(() => o.cells.value[a.value] || { width: 0, visible: !1, fixed: !1, style: {} }),
      { allColumns: u } = n,
      c = v(() => u.value[a.value]),
      m = v(() => n.pageData.value),
      y = h()
    d(
      c,
      () => {
        var e
        y.value = null === (e = c.value) || void 0 === e ? void 0 : e.dataIndex
      },
      { immediate: !0 }
    )
    const g = v(() => {
        let e = 0
        const t = m.value
        for (let n = 0; n < t.length; n++) {
          const o = t[n]
          if (((e += Number(o[y.value])), isNaN(e))) break
        }
        return e
      }),
      w = v(() => n.props.prefixCls),
      x = v(() => {
        const { fixed: e, isLastFixedLeft: t, isFirstFixedRight: n } = s.value
        return {
          [`${w.value}-cell`]: !0,
          [`${w.value}-summary-cell`]: !0,
          [`${w.value}-summary-cell-fixed-${e}`]: !!e,
          [`${w.value}-summary-cell-last-fixed-left`]: t,
          [`${w.value}-summary-cell-first-fixed-right`]: n
        }
      }),
      b = v(() => {
        const e = `${s.value.width}px`
        return { width: e, minWidth: e, maxWidth: e, order: a.value }
      }),
      C = v(() => ({ [`${w.value}-cell-inner`]: !0 }))
    return {
      prefixCls: w,
      column: c,
      summaryCtx: t,
      pageData: m,
      total: g,
      cellClass: x,
      cellConfig: s,
      cellStyle: b,
      cellInnerClass: C
    }
  }
})
;(Ge.render = function (e, t, n, o, l, r) {
  return e.cellConfig.visible
    ? (m(),
      y(
        'div',
        {
          key: 0,
          tabindex: '-1',
          role: 'cell',
          class: g(e.cellClass),
          style: w(e.cellConfig.style)
        },
        [
          x(
            'div',
            { class: g(e.cellInnerClass) },
            [
              x(
                'div',
                { class: g(`${e.prefixCls}-cell-content`) },
                [
                  b(e.$slots, 'default', { column: e.column, total: e.total, pageData: e.pageData })
                ],
                2
              )
            ],
            2
          )
        ],
        6
      ))
    : C('v-if', !0)
}),
  (Ge.__file = 'src/components/Summary/Cell.vue')
var Ye = e({
  name: 'STableSummaryRow',
  components: {},
  setup() {
    const e = me(),
      t = c({}),
      n = h([]),
      l = h([]),
      r = v(() => Object.values(t).sort((e, t) => e.index - t.index))
    ;((e) => {
      o(Be, e)
    })({
      cells: n,
      updateCell: (e, n, o) => {
        t[e] = { index: n, colSpan: o }
      },
      removeCell: (e) => {
        delete t[e]
      }
    })
    const a = Ve(() => e.leftColumns.value.length - 1),
      i = Ve(() => e.leftColumns.value.length + e.centerColumns.value.length - 1),
      s = Ve(() => e.allColumns.value.length - 1),
      u = () => {
        const t = []
        let o = 0
        const u = a.value,
          c = i.value,
          d = s.value
        let p = e.rightWidth.value
        for (let e = 0, n = r.value.length; e < n; e++) {
          const n = r.value[e],
            { index: l, colSpan: a = 1 } = n
          if (l <= u) {
            l - o > 0 && t.push({ index: o, colSpan: l - o, isPlaceholder: !0, fixed: 'left' })
            const e = { ...n, colSpan: Math.min(u - l + 1, a), fixed: 'left' }
            t.push(e), (o = l + e.colSpan)
          } else if (l <= c) {
            o <= u &&
              (t.push({ index: o, colSpan: u - o + 1, isPlaceholder: !0, fixed: 'left' }),
              (o = u + 1)),
              l - o > 0 && t.push({ index: o, colSpan: l - o, isPlaceholder: !0 })
            const e = { ...n, colSpan: Math.min(c - l + 1, a) }
            t.push(e), (o = l + e.colSpan)
          } else {
            o <= u &&
              (t.push({ index: o, colSpan: u - o + 1, isPlaceholder: !0, fixed: 'left' }),
              (o = u + 1)),
              o <= c && (t.push({ index: o, colSpan: c - o + 1, isPlaceholder: !0 }), (o = c + 1)),
              l - o > 0 && t.push({ index: o, colSpan: l - o, isPlaceholder: !0, fixed: 'right' })
            const e = { ...n, colSpan: Math.min(d - l + 1, a), fixed: 'right' }
            t.push(e), (o = l + e.colSpan)
          }
        }
        o <= u &&
          (t.push({ index: o, colSpan: u - o + 1, isPlaceholder: !0, fixed: 'left' }), (o = u + 1)),
          o <= c && (t.push({ index: o, colSpan: c - o + 1, isPlaceholder: !0 }), (o = c + 1)),
          o <= d && t.push({ index: o, colSpan: d - o + 1, isPlaceholder: !0, fixed: 'right' })
        const v = [],
          f = []
        t.forEach((n, o) => {
          const { index: l, colSpan: r, isPlaceholder: a, fixed: i } = n,
            s = e.getColumnPosition(l, r),
            { width: u, left: c } = s
          'right' === i && (p -= u)
          const d = {
            index: l,
            width: u,
            style: Object.assign(
              {
                width: `${u}px`,
                minWidth: `${u}px`,
                maxWidth: `${u}px`,
                order: l,
                borderRight: a && 0 === l ? 'none' : void 0
              },
              i ? { position: 'sticky', [i]: 'left' === i ? `${c}px` : `${p}px` } : {}
            ),
            fixed: i || !1,
            visible: !0
          }
          'left' !== i || (t[o + 1] && 'left' === t[o + 1].fixed)
            ? 'right' !== i ||
              (t[o - 1] && 'right' === t[o - 1].fixed) ||
              (d.isFirstFixedRight = !0)
            : ((d.isLastFixedLeft = !0), delete d.style.borderRight),
            a ? f.push(d) : (v[d.index] = d)
        }),
          (n.value = v),
          (l.value = f)
      }
    let p
    d(
      [e.allColumns, r],
      () => {
        p && p(),
          (p = ((e) => {
            let t,
              n = !1
            return {
              promise: new Promise((e, n) => {
                ;(t = n),
                  Promise.resolve().then(() => {
                    e('')
                  })
              })
                .then(() => {
                  n || e()
                })
                .catch(() => {}),
              cancel: () => {
                ;(n = !0), t && t()
              }
            }
          })(u).cancel)
      },
      { immediate: !0 }
    )
    const f = v(() => {
        const { prefixCls: t } = e.props
        return { [`${t}-row`]: !0, [`${t}-summary-row`]: !0 }
      }),
      m = v(() => {
        const { prefixCls: t } = e.props
        return { [`${t}-cell`]: !0, [`${t}-summary-cell`]: !0 }
      }),
      y = v(() => ({ width: `${e.bodyMaxWidth.value}px` }))
    return {
      prefixCls: v(() => e.props.prefixCls),
      rowClass: f,
      placeholderCell: l,
      cellClass: m,
      rowStyle: y
    }
  }
})
;(Ye.render = function (e, t, n, o, l, r) {
  return (
    m(),
    y(
      'div',
      { role: 'row', class: g(e.rowClass), style: w(e.rowStyle) },
      [
        b(e.$slots, 'default'),
        (m(!0),
        y(
          a,
          null,
          S(
            e.placeholderCell,
            (t) => (
              m(),
              y(
                'div',
                {
                  key: t.index,
                  tabindex: '-1',
                  role: 'cell',
                  class: g([
                    e.cellClass,
                    {
                      [`${e.prefixCls}-summary-cell-fixed-${t.fixed}`]: !!t.fixed,
                      [`${e.prefixCls}-summary-cell-last-fixed-left`]: t.isLastFixedLeft,
                      [`${e.prefixCls}-summary-cell-first-fixed-right`]: t.isFirstFixedRight
                    }
                  ]),
                  style: w(t.style)
                },
                '   ',
                6
              )
            )
          ),
          128
        ))
      ],
      6
    )
  )
}),
  (Ye.__file = 'src/components/Summary/Row.vue')
var Xe = e({
  name: 'STableSummary',
  props: { fixed: Boolean },
  setup: () => (
    We(
      !1,
      's-table-summary',
      'you do not need s-table-summary, you can use summaryFixed prop at s-table'
    ),
    {}
  )
})
;(Xe.render = function (e, t, n, o, l, r) {
  return b(e.$slots, 'default')
}),
  (Xe.__file = 'src/components/Summary/Summary.vue')
const qe = Symbol('HoverContextKey'),
  Qe = () =>
    l(qe, {
      hoverRowKey: h(),
      hoverColumnKey: h(),
      handleCellHover: () => {},
      handleCellBlur: () => {}
    }),
  Ze = Symbol('Level'),
  Je = () => l(Ze, void 0)
function et() {
  return !('undefined' == typeof window || !window.document || !window.document.createElement)
}
function tt(e, t) {
  ;(function (e) {
    return 'string' == typeof e && -1 !== e.indexOf('.') && 1 === parseFloat(e)
  })(e) && (e = '100%')
  var n = (function (e) {
    return 'string' == typeof e && -1 !== e.indexOf('%')
  })(e)
  return (
    (e = 360 === t ? e : Math.min(t, Math.max(0, parseFloat(e)))),
    n && (e = parseInt(String(e * t), 10) / 100),
    Math.abs(e - t) < 1e-6
      ? 1
      : (e =
          360 === t
            ? (e < 0 ? (e % t) + t : e % t) / parseFloat(String(t))
            : (e % t) / parseFloat(String(t)))
  )
}
function nt(e) {
  return e <= 1 ? ''.concat(100 * Number(e), '%') : e
}
function ot(e) {
  return 1 === e.length ? '0' + e : String(e)
}
function lt(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + 6 * n * (t - e) : n < 0.5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  )
}
function rt(e, t, n) {
  ;(e = tt(e, 255)), (t = tt(t, 255)), (n = tt(n, 255))
  var o = Math.max(e, t, n),
    l = Math.min(e, t, n),
    r = 0,
    a = o,
    i = o - l,
    s = 0 === o ? 0 : i / o
  if (o === l) r = 0
  else {
    switch (o) {
      case e:
        r = (t - n) / i + (t < n ? 6 : 0)
        break
      case t:
        r = (n - e) / i + 2
        break
      case n:
        r = (e - t) / i + 4
    }
    r /= 6
  }
  return { h: r, s: s, v: a }
}
function at(e, t, n, o) {
  var l = [
    ot(Math.round(e).toString(16)),
    ot(Math.round(t).toString(16)),
    ot(Math.round(n).toString(16))
  ]
  return o &&
    l[0].startsWith(l[0].charAt(1)) &&
    l[1].startsWith(l[1].charAt(1)) &&
    l[2].startsWith(l[2].charAt(1))
    ? l[0].charAt(0) + l[1].charAt(0) + l[2].charAt(0)
    : l.join('')
}
function it(e) {
  return st(e) / 255
}
function st(e) {
  return parseInt(e, 16)
}
var ut = {
  aliceblue: '#f0f8ff',
  antiquewhite: '#faebd7',
  aqua: '#00ffff',
  aquamarine: '#7fffd4',
  azure: '#f0ffff',
  beige: '#f5f5dc',
  bisque: '#ffe4c4',
  black: '#000000',
  blanchedalmond: '#ffebcd',
  blue: '#0000ff',
  blueviolet: '#8a2be2',
  brown: '#a52a2a',
  burlywood: '#deb887',
  cadetblue: '#5f9ea0',
  chartreuse: '#7fff00',
  chocolate: '#d2691e',
  coral: '#ff7f50',
  cornflowerblue: '#6495ed',
  cornsilk: '#fff8dc',
  crimson: '#dc143c',
  cyan: '#00ffff',
  darkblue: '#00008b',
  darkcyan: '#008b8b',
  darkgoldenrod: '#b8860b',
  darkgray: '#a9a9a9',
  darkgreen: '#006400',
  darkgrey: '#a9a9a9',
  darkkhaki: '#bdb76b',
  darkmagenta: '#8b008b',
  darkolivegreen: '#556b2f',
  darkorange: '#ff8c00',
  darkorchid: '#9932cc',
  darkred: '#8b0000',
  darksalmon: '#e9967a',
  darkseagreen: '#8fbc8f',
  darkslateblue: '#483d8b',
  darkslategray: '#2f4f4f',
  darkslategrey: '#2f4f4f',
  darkturquoise: '#00ced1',
  darkviolet: '#9400d3',
  deeppink: '#ff1493',
  deepskyblue: '#00bfff',
  dimgray: '#696969',
  dimgrey: '#696969',
  dodgerblue: '#1e90ff',
  firebrick: '#b22222',
  floralwhite: '#fffaf0',
  forestgreen: '#228b22',
  fuchsia: '#ff00ff',
  gainsboro: '#dcdcdc',
  ghostwhite: '#f8f8ff',
  goldenrod: '#daa520',
  gold: '#ffd700',
  gray: '#808080',
  green: '#008000',
  greenyellow: '#adff2f',
  grey: '#808080',
  honeydew: '#f0fff0',
  hotpink: '#ff69b4',
  indianred: '#cd5c5c',
  indigo: '#4b0082',
  ivory: '#fffff0',
  khaki: '#f0e68c',
  lavenderblush: '#fff0f5',
  lavender: '#e6e6fa',
  lawngreen: '#7cfc00',
  lemonchiffon: '#fffacd',
  lightblue: '#add8e6',
  lightcoral: '#f08080',
  lightcyan: '#e0ffff',
  lightgoldenrodyellow: '#fafad2',
  lightgray: '#d3d3d3',
  lightgreen: '#90ee90',
  lightgrey: '#d3d3d3',
  lightpink: '#ffb6c1',
  lightsalmon: '#ffa07a',
  lightseagreen: '#20b2aa',
  lightskyblue: '#87cefa',
  lightslategray: '#778899',
  lightslategrey: '#778899',
  lightsteelblue: '#b0c4de',
  lightyellow: '#ffffe0',
  lime: '#00ff00',
  limegreen: '#32cd32',
  linen: '#faf0e6',
  magenta: '#ff00ff',
  maroon: '#800000',
  mediumaquamarine: '#66cdaa',
  mediumblue: '#0000cd',
  mediumorchid: '#ba55d3',
  mediumpurple: '#9370db',
  mediumseagreen: '#3cb371',
  mediumslateblue: '#7b68ee',
  mediumspringgreen: '#00fa9a',
  mediumturquoise: '#48d1cc',
  mediumvioletred: '#c71585',
  midnightblue: '#191970',
  mintcream: '#f5fffa',
  mistyrose: '#ffe4e1',
  moccasin: '#ffe4b5',
  navajowhite: '#ffdead',
  navy: '#000080',
  oldlace: '#fdf5e6',
  olive: '#808000',
  olivedrab: '#6b8e23',
  orange: '#ffa500',
  orangered: '#ff4500',
  orchid: '#da70d6',
  palegoldenrod: '#eee8aa',
  palegreen: '#98fb98',
  paleturquoise: '#afeeee',
  palevioletred: '#db7093',
  papayawhip: '#ffefd5',
  peachpuff: '#ffdab9',
  peru: '#cd853f',
  pink: '#ffc0cb',
  plum: '#dda0dd',
  powderblue: '#b0e0e6',
  purple: '#800080',
  rebeccapurple: '#663399',
  red: '#ff0000',
  rosybrown: '#bc8f8f',
  royalblue: '#4169e1',
  saddlebrown: '#8b4513',
  salmon: '#fa8072',
  sandybrown: '#f4a460',
  seagreen: '#2e8b57',
  seashell: '#fff5ee',
  sienna: '#a0522d',
  silver: '#c0c0c0',
  skyblue: '#87ceeb',
  slateblue: '#6a5acd',
  slategray: '#708090',
  slategrey: '#708090',
  snow: '#fffafa',
  springgreen: '#00ff7f',
  steelblue: '#4682b4',
  tan: '#d2b48c',
  teal: '#008080',
  thistle: '#d8bfd8',
  tomato: '#ff6347',
  turquoise: '#40e0d0',
  violet: '#ee82ee',
  wheat: '#f5deb3',
  white: '#ffffff',
  whitesmoke: '#f5f5f5',
  yellow: '#ffff00',
  yellowgreen: '#9acd32'
}
function ct(e) {
  var t,
    n,
    o,
    l = { r: 0, g: 0, b: 0 },
    r = 1,
    a = null,
    i = null,
    s = null,
    u = !1,
    c = !1
  return (
    'string' == typeof e &&
      (e = (function (e) {
        if (((e = e.trim().toLowerCase()), 0 === e.length)) return !1
        var t = !1
        if (ut[e]) (e = ut[e]), (t = !0)
        else if ('transparent' === e) return { r: 0, g: 0, b: 0, a: 0, format: 'name' }
        var n = ft.rgb.exec(e)
        if (n) return { r: n[1], g: n[2], b: n[3] }
        if (((n = ft.rgba.exec(e)), n)) return { r: n[1], g: n[2], b: n[3], a: n[4] }
        if (((n = ft.hsl.exec(e)), n)) return { h: n[1], s: n[2], l: n[3] }
        if (((n = ft.hsla.exec(e)), n)) return { h: n[1], s: n[2], l: n[3], a: n[4] }
        if (((n = ft.hsv.exec(e)), n)) return { h: n[1], s: n[2], v: n[3] }
        if (((n = ft.hsva.exec(e)), n)) return { h: n[1], s: n[2], v: n[3], a: n[4] }
        if (((n = ft.hex8.exec(e)), n))
          return { r: st(n[1]), g: st(n[2]), b: st(n[3]), a: it(n[4]), format: t ? 'name' : 'hex8' }
        if (((n = ft.hex6.exec(e)), n))
          return { r: st(n[1]), g: st(n[2]), b: st(n[3]), format: t ? 'name' : 'hex' }
        if (((n = ft.hex4.exec(e)), n))
          return {
            r: st(n[1] + n[1]),
            g: st(n[2] + n[2]),
            b: st(n[3] + n[3]),
            a: it(n[4] + n[4]),
            format: t ? 'name' : 'hex8'
          }
        if (((n = ft.hex3.exec(e)), n))
          return {
            r: st(n[1] + n[1]),
            g: st(n[2] + n[2]),
            b: st(n[3] + n[3]),
            format: t ? 'name' : 'hex'
          }
        return !1
      })(e)),
    'object' == typeof e &&
      (ht(e.r) && ht(e.g) && ht(e.b)
        ? ((t = e.r),
          (n = e.g),
          (o = e.b),
          (l = { r: 255 * tt(t, 255), g: 255 * tt(n, 255), b: 255 * tt(o, 255) }),
          (u = !0),
          (c = '%' === String(e.r).substr(-1) ? 'prgb' : 'rgb'))
        : ht(e.h) && ht(e.s) && ht(e.v)
          ? ((a = nt(e.s)),
            (i = nt(e.v)),
            (l = (function (e, t, n) {
              ;(e = 6 * tt(e, 360)), (t = tt(t, 100)), (n = tt(n, 100))
              var o = Math.floor(e),
                l = e - o,
                r = n * (1 - t),
                a = n * (1 - l * t),
                i = n * (1 - (1 - l) * t),
                s = o % 6
              return {
                r: 255 * [n, a, r, r, i, n][s],
                g: 255 * [i, n, n, a, r, r][s],
                b: 255 * [r, r, i, n, n, a][s]
              }
            })(e.h, a, i)),
            (u = !0),
            (c = 'hsv'))
          : ht(e.h) &&
            ht(e.s) &&
            ht(e.l) &&
            ((a = nt(e.s)),
            (s = nt(e.l)),
            (l = (function (e, t, n) {
              var o, l, r
              if (((e = tt(e, 360)), (t = tt(t, 100)), (n = tt(n, 100)), 0 === t))
                (l = n), (r = n), (o = n)
              else {
                var a = n < 0.5 ? n * (1 + t) : n + t - n * t,
                  i = 2 * n - a
                ;(o = lt(i, a, e + 1 / 3)), (l = lt(i, a, e)), (r = lt(i, a, e - 1 / 3))
              }
              return { r: 255 * o, g: 255 * l, b: 255 * r }
            })(e.h, a, s)),
            (u = !0),
            (c = 'hsl')),
      Object.prototype.hasOwnProperty.call(e, 'a') && (r = e.a)),
    (r = (function (e) {
      return (e = parseFloat(e)), (isNaN(e) || e < 0 || e > 1) && (e = 1), e
    })(r)),
    {
      ok: u,
      format: e.format || c,
      r: Math.min(255, Math.max(l.r, 0)),
      g: Math.min(255, Math.max(l.g, 0)),
      b: Math.min(255, Math.max(l.b, 0)),
      a: r
    }
  )
}
var dt = '(?:'.concat('[-\\+]?\\d*\\.\\d+%?', ')|(?:').concat('[-\\+]?\\d+%?', ')'),
  pt = '[\\s|\\(]+('.concat(dt, ')[,|\\s]+(').concat(dt, ')[,|\\s]+(').concat(dt, ')\\s*\\)?'),
  vt = '[\\s|\\(]+('
    .concat(dt, ')[,|\\s]+(')
    .concat(dt, ')[,|\\s]+(')
    .concat(dt, ')[,|\\s]+(')
    .concat(dt, ')\\s*\\)?'),
  ft = {
    CSS_UNIT: new RegExp(dt),
    rgb: new RegExp('rgb' + pt),
    rgba: new RegExp('rgba' + vt),
    hsl: new RegExp('hsl' + pt),
    hsla: new RegExp('hsla' + vt),
    hsv: new RegExp('hsv' + pt),
    hsva: new RegExp('hsva' + vt),
    hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
    hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
    hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
    hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
  }
function ht(e) {
  return Boolean(ft.CSS_UNIT.exec(String(e)))
}
var mt = 2,
  yt = 0.16,
  gt = 0.05,
  wt = 0.05,
  xt = 0.15,
  bt = 5,
  Ct = 4,
  St = [
    { index: 7, opacity: 0.15 },
    { index: 6, opacity: 0.25 },
    { index: 5, opacity: 0.3 },
    { index: 5, opacity: 0.45 },
    { index: 5, opacity: 0.65 },
    { index: 5, opacity: 0.85 },
    { index: 4, opacity: 0.9 },
    { index: 3, opacity: 0.95 },
    { index: 2, opacity: 0.97 },
    { index: 1, opacity: 0.98 }
  ]
function Rt(e) {
  var t = rt(e.r, e.g, e.b)
  return { h: 360 * t.h, s: t.s, v: t.v }
}
function Et(e) {
  var t = e.r,
    n = e.g,
    o = e.b
  return '#'.concat(at(t, n, o, !1))
}
function kt(e, t, n) {
  var o
  return (
    (o =
      Math.round(e.h) >= 60 && Math.round(e.h) <= 240
        ? n
          ? Math.round(e.h) - mt * t
          : Math.round(e.h) + mt * t
        : n
          ? Math.round(e.h) + mt * t
          : Math.round(e.h) - mt * t) < 0
      ? (o += 360)
      : o >= 360 && (o -= 360),
    o
  )
}
function _t(e, t, n) {
  return 0 === e.h && 0 === e.s
    ? e.s
    : ((o = n ? e.s - yt * t : t === Ct ? e.s + yt : e.s + gt * t) > 1 && (o = 1),
      n && t === bt && o > 0.1 && (o = 0.1),
      o < 0.06 && (o = 0.06),
      Number(o.toFixed(2)))
  var o
}
function Kt(e, t, n) {
  var o
  return (o = n ? e.v + wt * t : e.v - xt * t) > 1 && (o = 1), Number(o.toFixed(2))
}
const It = (e, t) => {
    const n = (function (e) {
      for (
        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          n = [],
          o = ct(e),
          l = bt;
        l > 0;
        l -= 1
      ) {
        var r = Rt(o),
          a = Et(ct({ h: kt(r, l, !0), s: _t(r, l, !0), v: Kt(r, l, !0) }))
        n.push(a)
      }
      n.push(Et(o))
      for (var i = 1; i <= Ct; i += 1) {
        var s = Rt(o),
          u = Et(ct({ h: kt(s, i), s: _t(s, i), v: Kt(s, i) }))
        n.push(u)
      }
      return 'dark' === t.theme
        ? St.map(function (e) {
            var o,
              l,
              r,
              a = e.index,
              i = e.opacity
            return Et(
              ((o = ct(t.backgroundColor || '#141414')),
              (r = (100 * i) / 100),
              {
                r: ((l = ct(n[a])).r - o.r) * r + o.r,
                g: (l.g - o.g) * r + o.g,
                b: (l.b - o.b) * r + o.b
              })
            )
          })
        : n
    })(e, t)
    return {
      1: n[0],
      2: n[1],
      3: n[2],
      4: n[3],
      5: n[4],
      6: n[5],
      7: n[6],
      8: n[4],
      9: n[5],
      10: n[6]
    }
  },
  Ot = new Map(),
  $t = (e, t, n) => {
    d(
      [e, t, n],
      (o, [l, r, a]) => {
        if (l && r && a) {
          const e = `${r}-${l}-${a}`,
            t = Ot.get(e)
          1 === t
            ? (((e) => {
                if (!et()) return
                document.querySelectorAll(`style[data-surely-table-key="${e}"]`).forEach((e) => {
                  var t
                  null === (t = e.parentNode) || void 0 === t || t.removeChild(e)
                })
              })(e),
              Ot.delete(e))
            : Ot.set(e, t - 1)
        }
        et() &&
          document.getElementsByTagName('html')[0].setAttribute('data-surely-table-theme', n.value)
        const i = `${t.value}-${e.value}-${n.value}`
        if (Ot.has(i)) Ot.set(i, Ot.get(i) + 1)
        else {
          Ot.set(i, 1)
          const o = { [`--${t.value}-primary-color`]: e.value || '#1677ff' },
            l = It(e.value || '#1677ff', { theme: 'dark' === n.value ? 'dark' : 'default' })
          Array(10)
            .fill(0)
            .forEach((e, n) => {
              o[`--${t.value}-primary-color-${n + 1}`] = l[n + 1]
            }),
            ((e, t) => {
              if (!et()) return
              const n = document.createElement('style')
              ;(n.innerHTML =
                'html:root{' +
                Object.keys(t)
                  .map((e) => `${e}: ${t[e]};`)
                  .join('') +
                '}'),
                n.setAttribute('data-surely-table-key', e),
                document.head.appendChild(n)
            })(i, o)
        }
      },
      { immediate: !0 }
    )
  }
function Pt(e, t) {
  for (var n = -1, o = null == e ? 0 : e.length, l = Array(o); ++n < o; ) l[n] = t(e[n], n, e)
  return l
}
function Tt(e, t) {
  return e === t || (e != e && t != t)
}
function Mt(e, t) {
  for (var n = e.length; n--; ) if (Tt(e[n][0], t)) return n
  return -1
}
var jt = Array.prototype.splice
function At(e) {
  var t = -1,
    n = null == e ? 0 : e.length
  for (this.clear(); ++t < n; ) {
    var o = e[t]
    this.set(o[0], o[1])
  }
}
;(At.prototype.clear = function () {
  ;(this.__data__ = []), (this.size = 0)
}),
  (At.prototype.delete = function (e) {
    var t = this.__data__,
      n = Mt(t, e)
    return !(n < 0) && (n == t.length - 1 ? t.pop() : jt.call(t, n, 1), --this.size, !0)
  }),
  (At.prototype.get = function (e) {
    var t = this.__data__,
      n = Mt(t, e)
    return n < 0 ? void 0 : t[n][1]
  }),
  (At.prototype.has = function (e) {
    return Mt(this.__data__, e) > -1
  }),
  (At.prototype.set = function (e, t) {
    var n = this.__data__,
      o = Mt(n, e)
    return o < 0 ? (++this.size, n.push([e, t])) : (n[o][1] = t), this
  })
var Ht = 'object' == typeof global && global && global.Object === Object && global,
  Dt = 'object' == typeof self && self && self.Object === Object && self,
  Ft = Ht || Dt || Function('return this')(),
  Bt = Ft.Symbol,
  Nt = Object.prototype,
  zt = Nt.hasOwnProperty,
  Lt = Nt.toString,
  Wt = Bt ? Bt.toStringTag : void 0
var Vt = Object.prototype.toString
var Ut = '[object Null]',
  Gt = '[object Undefined]',
  Yt = Bt ? Bt.toStringTag : void 0
function Xt(e) {
  return null == e
    ? void 0 === e
      ? Gt
      : Ut
    : Yt && Yt in Object(e)
      ? (function (e) {
          var t = zt.call(e, Wt),
            n = e[Wt]
          try {
            e[Wt] = void 0
            var o = !0
          } catch (e) {
            // console.error(e)
          }
          var l = Lt.call(e)
          return o && (t ? (e[Wt] = n) : delete e[Wt]), l
        })(e)
      : (function (e) {
          return Vt.call(e)
        })(e)
}
function qt(e) {
  var t = typeof e
  return null != e && ('object' == t || 'function' == t)
}
var Qt = '[object AsyncFunction]',
  Zt = '[object Function]',
  Jt = '[object GeneratorFunction]',
  en = '[object Proxy]'
function tn(e) {
  if (!qt(e)) return !1
  var t = Xt(e)
  return t == Zt || t == Jt || t == Qt || t == en
}
var nn,
  on = Ft['__core-js_shared__'],
  ln = (nn = /[^.]+$/.exec((on && on.keys && on.keys.IE_PROTO) || '')) ? 'Symbol(src)_1.' + nn : ''
var rn = Function.prototype.toString
function an(e) {
  if (null != e) {
    try {
      return rn.call(e)
    } catch (e) {
      // console.error(e)
    }
    try {
      return e + ''
    } catch (e) {
      // console.error(e)
    }
  }
  return ''
}
var sn = /^\[object .+?Constructor\]$/,
  un = Function.prototype,
  cn = Object.prototype,
  dn = un.toString,
  pn = cn.hasOwnProperty,
  vn = RegExp(
    '^' +
      dn
        .call(pn)
        .replace(/[\\^$.*+?()[\]{}|]/g, '\\$&')
        .replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, '$1.*?') +
      '$'
  )
function fn(e) {
  return !(!qt(e) || ((t = e), ln && ln in t)) && (tn(e) ? vn : sn).test(an(e))
  var t
}
function hn(e, t) {
  var n = (function (e, t) {
    return null == e ? void 0 : e[t]
  })(e, t)
  return fn(n) ? n : void 0
}
var mn = hn(Ft, 'Map'),
  yn = hn(Object, 'create')
var gn = Object.prototype.hasOwnProperty
var wn = Object.prototype.hasOwnProperty
function xn(e) {
  var t = -1,
    n = null == e ? 0 : e.length
  for (this.clear(); ++t < n; ) {
    var o = e[t]
    this.set(o[0], o[1])
  }
}
function bn(e, t) {
  var n,
    o,
    l = e.__data__
  return (
    'string' == (o = typeof (n = t)) || 'number' == o || 'symbol' == o || 'boolean' == o
      ? '__proto__' !== n
      : null === n
  )
    ? l['string' == typeof t ? 'string' : 'hash']
    : l.map
}
function Cn(e) {
  var t = -1,
    n = null == e ? 0 : e.length
  for (this.clear(); ++t < n; ) {
    var o = e[t]
    this.set(o[0], o[1])
  }
}
;(xn.prototype.clear = function () {
  ;(this.__data__ = yn ? yn(null) : {}), (this.size = 0)
}),
  (xn.prototype.delete = function (e) {
    var t = this.has(e) && delete this.__data__[e]
    return (this.size -= t ? 1 : 0), t
  }),
  (xn.prototype.get = function (e) {
    var t = this.__data__
    if (yn) {
      var n = t[e]
      return '__lodash_hash_undefined__' === n ? void 0 : n
    }
    return gn.call(t, e) ? t[e] : void 0
  }),
  (xn.prototype.has = function (e) {
    var t = this.__data__
    return yn ? void 0 !== t[e] : wn.call(t, e)
  }),
  (xn.prototype.set = function (e, t) {
    var n = this.__data__
    return (
      (this.size += this.has(e) ? 0 : 1),
      (n[e] = yn && void 0 === t ? '__lodash_hash_undefined__' : t),
      this
    )
  }),
  (Cn.prototype.clear = function () {
    ;(this.size = 0), (this.__data__ = { hash: new xn(), map: new (mn || At)(), string: new xn() })
  }),
  (Cn.prototype.delete = function (e) {
    var t = bn(this, e).delete(e)
    return (this.size -= t ? 1 : 0), t
  }),
  (Cn.prototype.get = function (e) {
    return bn(this, e).get(e)
  }),
  (Cn.prototype.has = function (e) {
    return bn(this, e).has(e)
  }),
  (Cn.prototype.set = function (e, t) {
    var n = bn(this, e),
      o = n.size
    return n.set(e, t), (this.size += n.size == o ? 0 : 1), this
  })
function Sn(e) {
  var t = (this.__data__ = new At(e))
  this.size = t.size
}
;(Sn.prototype.clear = function () {
  ;(this.__data__ = new At()), (this.size = 0)
}),
  (Sn.prototype.delete = function (e) {
    var t = this.__data__,
      n = t.delete(e)
    return (this.size = t.size), n
  }),
  (Sn.prototype.get = function (e) {
    return this.__data__.get(e)
  }),
  (Sn.prototype.has = function (e) {
    return this.__data__.has(e)
  }),
  (Sn.prototype.set = function (e, t) {
    var n = this.__data__
    if (n instanceof At) {
      var o = n.__data__
      if (!mn || o.length < 199) return o.push([e, t]), (this.size = ++n.size), this
      n = this.__data__ = new Cn(o)
    }
    return n.set(e, t), (this.size = n.size), this
  })
var Rn = (function () {
    try {
      var e = hn(Object, 'defineProperty')
      return e({}, '', {}), e
    } catch (e) {}
  })(),
  En = Rn
function kn(e, t, n) {
  '__proto__' == t && En
    ? En(e, t, { configurable: !0, enumerable: !0, value: n, writable: !0 })
    : (e[t] = n)
}
var _n = Object.prototype.hasOwnProperty
function Kn(e, t, n) {
  var o = e[t]
  ;(_n.call(e, t) && Tt(o, n) && (void 0 !== n || t in e)) || kn(e, t, n)
}
function In(e, t, n, o) {
  var l = !n
  n || (n = {})
  for (var r = -1, a = t.length; ++r < a; ) {
    var i = t[r],
      s = o ? o(n[i], e[i], i, n, e) : void 0
    void 0 === s && (s = e[i]), l ? kn(n, i, s) : Kn(n, i, s)
  }
  return n
}
function On(e) {
  return null != e && 'object' == typeof e
}
function $n(e) {
  return On(e) && '[object Arguments]' == Xt(e)
}
var Pn = Object.prototype,
  Tn = Pn.hasOwnProperty,
  Mn = Pn.propertyIsEnumerable,
  jn = $n(
    (function () {
      return arguments
    })()
  )
    ? $n
    : function (e) {
        return On(e) && Tn.call(e, 'callee') && !Mn.call(e, 'callee')
      },
  An = Array.isArray
var Hn = 'object' == typeof exports && exports && !exports.nodeType && exports,
  Dn = Hn && 'object' == typeof module && module && !module.nodeType && module,
  Fn = Dn && Dn.exports === Hn ? Ft.Buffer : void 0,
  Bn =
    (Fn ? Fn.isBuffer : void 0) ||
    function () {
      return !1
    },
  Nn = 9007199254740991,
  zn = /^(?:0|[1-9]\d*)$/
function Ln(e, t) {
  var n = typeof e
  return (
    !!(t = null == t ? Nn : t) &&
    ('number' == n || ('symbol' != n && zn.test(e))) &&
    e > -1 &&
    e % 1 == 0 &&
    e < t
  )
}
var Wn = 9007199254740991
function Vn(e) {
  return 'number' == typeof e && e > -1 && e % 1 == 0 && e <= Wn
}
var Un = {}
function Gn(e) {
  return function (t) {
    return e(t)
  }
}
;(Un['[object Float32Array]'] =
  Un['[object Float64Array]'] =
  Un['[object Int8Array]'] =
  Un['[object Int16Array]'] =
  Un['[object Int32Array]'] =
  Un['[object Uint8Array]'] =
  Un['[object Uint8ClampedArray]'] =
  Un['[object Uint16Array]'] =
  Un['[object Uint32Array]'] =
    !0),
  (Un['[object Arguments]'] =
    Un['[object Array]'] =
    Un['[object ArrayBuffer]'] =
    Un['[object Boolean]'] =
    Un['[object DataView]'] =
    Un['[object Date]'] =
    Un['[object Error]'] =
    Un['[object Function]'] =
    Un['[object Map]'] =
    Un['[object Number]'] =
    Un['[object Object]'] =
    Un['[object RegExp]'] =
    Un['[object Set]'] =
    Un['[object String]'] =
    Un['[object WeakMap]'] =
      !1)
var Yn = 'object' == typeof exports && exports && !exports.nodeType && exports,
  Xn = Yn && 'object' == typeof module && module && !module.nodeType && module,
  qn = Xn && Xn.exports === Yn && Ht.process,
  Qn = (function () {
    try {
      var e = Xn && Xn.require && Xn.require('util').types
      return e || (qn && qn.binding && qn.binding('util'))
    } catch (e) {
      // console.error(e)
    }
  })(),
  Zn = Qn && Qn.isTypedArray,
  Jn = Zn
    ? Gn(Zn)
    : function (e) {
        return On(e) && Vn(e.length) && !!Un[Xt(e)]
      },
  eo = Object.prototype.hasOwnProperty
function to(e, t) {
  var n = An(e),
    o = !n && jn(e),
    l = !n && !o && Bn(e),
    r = !n && !o && !l && Jn(e),
    a = n || o || l || r,
    i = a
      ? (function (e, t) {
          for (var n = -1, o = Array(e); ++n < e; ) o[n] = t(n)
          return o
        })(e.length, String)
      : [],
    s = i.length
  for (var u in e)
    (!t && !eo.call(e, u)) ||
      (a &&
        ('length' == u ||
          (l && ('offset' == u || 'parent' == u)) ||
          (r && ('buffer' == u || 'byteLength' == u || 'byteOffset' == u)) ||
          Ln(u, s))) ||
      i.push(u)
  return i
}
var no = Object.prototype
function oo(e) {
  var t = e && e.constructor
  return e === (('function' == typeof t && t.prototype) || no)
}
function lo(e, t) {
  return function (n) {
    return e(t(n))
  }
}
var ro = lo(Object.keys, Object),
  ao = Object.prototype.hasOwnProperty
function io(e) {
  return null != e && Vn(e.length) && !tn(e)
}
function so(e) {
  return io(e)
    ? to(e)
    : (function (e) {
        if (!oo(e)) return ro(e)
        var t = []
        for (var n in Object(e)) ao.call(e, n) && 'constructor' != n && t.push(n)
        return t
      })(e)
}
var uo = Object.prototype.hasOwnProperty
function co(e) {
  if (!qt(e))
    return (function (e) {
      var t = []
      if (null != e) for (var n in Object(e)) t.push(n)
      return t
    })(e)
  var t = oo(e),
    n = []
  for (var o in e) ('constructor' != o || (!t && uo.call(e, o))) && n.push(o)
  return n
}
function po(e) {
  return io(e) ? to(e, !0) : co(e)
}
var vo = 'object' == typeof exports && exports && !exports.nodeType && exports,
  fo = vo && 'object' == typeof module && module && !module.nodeType && module,
  ho = fo && fo.exports === vo ? Ft.Buffer : void 0,
  mo = ho ? ho.allocUnsafe : void 0
function yo() {
  return []
}
var go = Object.prototype.propertyIsEnumerable,
  wo = Object.getOwnPropertySymbols,
  xo = wo
    ? function (e) {
        return null == e
          ? []
          : ((e = Object(e)),
            (function (e, t) {
              for (var n = -1, o = null == e ? 0 : e.length, l = 0, r = []; ++n < o; ) {
                var a = e[n]
                t(a, n, e) && (r[l++] = a)
              }
              return r
            })(wo(e), function (t) {
              return go.call(e, t)
            }))
      }
    : yo,
  bo = xo
function Co(e, t) {
  for (var n = -1, o = t.length, l = e.length; ++n < o; ) e[l + n] = t[n]
  return e
}
var So = lo(Object.getPrototypeOf, Object),
  Ro = Object.getOwnPropertySymbols
    ? function (e) {
        for (var t = []; e; ) Co(t, bo(e)), (e = So(e))
        return t
      }
    : yo,
  Eo = Ro
function ko(e, t, n) {
  var o = t(e)
  return An(e) ? o : Co(o, n(e))
}
function _o(e) {
  return ko(e, so, bo)
}
function Ko(e) {
  return ko(e, po, Eo)
}
var Io = hn(Ft, 'DataView'),
  Oo = hn(Ft, 'Promise'),
  $o = hn(Ft, 'Set'),
  Po = hn(Ft, 'WeakMap'),
  To = '[object Map]',
  Mo = '[object Promise]',
  jo = '[object Set]',
  Ao = '[object WeakMap]',
  Ho = '[object DataView]',
  Do = an(Io),
  Fo = an(mn),
  Bo = an(Oo),
  No = an($o),
  zo = an(Po),
  Lo = Xt
;((Io && Lo(new Io(new ArrayBuffer(1))) != Ho) ||
  (mn && Lo(new mn()) != To) ||
  (Oo && Lo(Oo.resolve()) != Mo) ||
  ($o && Lo(new $o()) != jo) ||
  (Po && Lo(new Po()) != Ao)) &&
  (Lo = function (e) {
    var t = Xt(e),
      n = '[object Object]' == t ? e.constructor : void 0,
      o = n ? an(n) : ''
    if (o)
      switch (o) {
        case Do:
          return Ho
        case Fo:
          return To
        case Bo:
          return Mo
        case No:
          return jo
        case zo:
          return Ao
      }
    return t
  })
var Wo = Lo,
  Vo = Object.prototype.hasOwnProperty
var Uo = Ft.Uint8Array
function Go(e) {
  var t = new e.constructor(e.byteLength)
  return new Uo(t).set(new Uo(e)), t
}
var Yo = /\w*$/
var Xo = Bt ? Bt.prototype : void 0,
  qo = Xo ? Xo.valueOf : void 0
var Qo = '[object Boolean]',
  Zo = '[object Date]',
  Jo = '[object Map]',
  el = '[object Number]',
  tl = '[object RegExp]',
  nl = '[object Set]',
  ol = '[object String]',
  ll = '[object Symbol]',
  rl = '[object ArrayBuffer]',
  al = '[object DataView]',
  il = '[object Float32Array]',
  sl = '[object Float64Array]',
  ul = '[object Int8Array]',
  cl = '[object Int16Array]',
  dl = '[object Int32Array]',
  pl = '[object Uint8Array]',
  vl = '[object Uint8ClampedArray]',
  fl = '[object Uint16Array]',
  hl = '[object Uint32Array]'
function ml(e, t, n) {
  var o,
    l,
    r,
    a = e.constructor
  switch (t) {
    case rl:
      return Go(e)
    case Qo:
    case Zo:
      return new a(+e)
    case al:
      return (function (e, t) {
        var n = t ? Go(e.buffer) : e.buffer
        return new e.constructor(n, e.byteOffset, e.byteLength)
      })(e, n)
    case il:
    case sl:
    case ul:
    case cl:
    case dl:
    case pl:
    case vl:
    case fl:
    case hl:
      return (function (e, t) {
        var n = t ? Go(e.buffer) : e.buffer
        return new e.constructor(n, e.byteOffset, e.length)
      })(e, n)
    case Jo:
      return new a()
    case el:
    case ol:
      return new a(e)
    case tl:
      return ((r = new (l = e).constructor(l.source, Yo.exec(l))).lastIndex = l.lastIndex), r
    case nl:
      return new a()
    case ll:
      return (o = e), qo ? Object(qo.call(o)) : {}
  }
}
var yl = Object.create,
  gl = (function () {
    function e() {}
    return function (t) {
      if (!qt(t)) return {}
      if (yl) return yl(t)
      e.prototype = t
      var n = new e()
      return (e.prototype = void 0), n
    }
  })(),
  wl = gl
var xl = Qn && Qn.isMap,
  bl = xl
    ? Gn(xl)
    : function (e) {
        return On(e) && '[object Map]' == Wo(e)
      }
var Cl = Qn && Qn.isSet,
  Sl = Cl
    ? Gn(Cl)
    : function (e) {
        return On(e) && '[object Set]' == Wo(e)
      },
  Rl = '[object Arguments]',
  El = '[object Function]',
  kl = '[object Object]',
  _l = {}
function Kl(e, t, n, o, l, r) {
  var a,
    i = 1 & t,
    s = 2 & t,
    u = 4 & t
  if ((n && (a = l ? n(e, o, l, r) : n(e)), void 0 !== a)) return a
  if (!qt(e)) return e
  var c = An(e)
  if (c) {
    if (
      ((a = (function (e) {
        var t = e.length,
          n = new e.constructor(t)
        return (
          t &&
            'string' == typeof e[0] &&
            Vo.call(e, 'index') &&
            ((n.index = e.index), (n.input = e.input)),
          n
        )
      })(e)),
      !i)
    )
      return (function (e, t) {
        var n = -1,
          o = e.length
        for (t || (t = Array(o)); ++n < o; ) t[n] = e[n]
        return t
      })(e, a)
  } else {
    var d = Wo(e),
      p = d == El || '[object GeneratorFunction]' == d
    if (Bn(e))
      return (function (e, t) {
        if (t) return e.slice()
        var n = e.length,
          o = mo ? mo(n) : new e.constructor(n)
        return e.copy(o), o
      })(e, i)
    if (d == kl || d == Rl || (p && !l)) {
      if (
        ((a =
          s || p
            ? {}
            : (function (e) {
                return 'function' != typeof e.constructor || oo(e) ? {} : wl(So(e))
              })(e)),
        !i)
      )
        return s
          ? (function (e, t) {
              return In(e, Eo(e), t)
            })(
              e,
              (function (e, t) {
                return e && In(t, po(t), e)
              })(a, e)
            )
          : (function (e, t) {
              return In(e, bo(e), t)
            })(
              e,
              (function (e, t) {
                return e && In(t, so(t), e)
              })(a, e)
            )
    } else {
      if (!_l[d]) return l ? e : {}
      a = ml(e, d, i)
    }
  }
  r || (r = new Sn())
  var v = r.get(e)
  if (v) return v
  r.set(e, a),
    Sl(e)
      ? e.forEach(function (o) {
          a.add(Kl(o, t, n, o, e, r))
        })
      : bl(e) &&
        e.forEach(function (o, l) {
          a.set(l, Kl(o, t, n, l, e, r))
        })
  var f = c ? void 0 : (u ? (s ? Ko : _o) : s ? po : so)(e)
  return (
    (function (e, t) {
      for (var n = -1, o = null == e ? 0 : e.length; ++n < o && !1 !== t(e[n], n, e); );
    })(f || e, function (o, l) {
      f && (o = e[(l = o)]), Kn(a, l, Kl(o, t, n, l, e, r))
    }),
    a
  )
}
;(_l[Rl] =
  _l['[object Array]'] =
  _l['[object ArrayBuffer]'] =
  _l['[object DataView]'] =
  _l['[object Boolean]'] =
  _l['[object Date]'] =
  _l['[object Float32Array]'] =
  _l['[object Float64Array]'] =
  _l['[object Int8Array]'] =
  _l['[object Int16Array]'] =
  _l['[object Int32Array]'] =
  _l['[object Map]'] =
  _l['[object Number]'] =
  _l[kl] =
  _l['[object RegExp]'] =
  _l['[object Set]'] =
  _l['[object String]'] =
  _l['[object Symbol]'] =
  _l['[object Uint8Array]'] =
  _l['[object Uint8ClampedArray]'] =
  _l['[object Uint16Array]'] =
  _l['[object Uint32Array]'] =
    !0),
  (_l['[object Error]'] = _l[El] = _l['[object WeakMap]'] = !1)
var Il = '[object Symbol]'
function Ol(e) {
  return 'symbol' == typeof e || (On(e) && Xt(e) == Il)
}
var $l = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
  Pl = /^\w*$/
function Tl(e, t) {
  if (An(e)) return !1
  var n = typeof e
  return (
    !('number' != n && 'symbol' != n && 'boolean' != n && null != e && !Ol(e)) ||
    Pl.test(e) ||
    !$l.test(e) ||
    (null != t && e in Object(t))
  )
}
var Ml = 'Expected a function'
function jl(e, t) {
  if ('function' != typeof e || (null != t && 'function' != typeof t)) throw new TypeError(Ml)
  var n = function () {
    var o = arguments,
      l = t ? t.apply(this, o) : o[0],
      r = n.cache
    if (r.has(l)) return r.get(l)
    var a = e.apply(this, o)
    return (n.cache = r.set(l, a) || r), a
  }
  return (n.cache = new (jl.Cache || Cn)()), n
}
jl.Cache = Cn
var Al,
  Hl,
  Dl,
  Fl =
    /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
  Bl = /\\(\\)?/g,
  Nl =
    ((Al = function (e) {
      var t = []
      return (
        46 === e.charCodeAt(0) && t.push(''),
        e.replace(Fl, function (e, n, o, l) {
          t.push(o ? l.replace(Bl, '$1') : n || e)
        }),
        t
      )
    }),
    (Hl = jl(Al, function (e) {
      return 500 === Dl.size && Dl.clear(), e
    })),
    (Dl = Hl.cache),
    Hl),
  zl = Nl,
  Ll = 1 / 0,
  Wl = Bt ? Bt.prototype : void 0,
  Vl = Wl ? Wl.toString : void 0
function Ul(e) {
  if ('string' == typeof e) return e
  if (An(e)) return Pt(e, Ul) + ''
  if (Ol(e)) return Vl ? Vl.call(e) : ''
  var t = e + ''
  return '0' == t && 1 / e == -Ll ? '-0' : t
}
function Gl(e, t) {
  return An(e)
    ? e
    : Tl(e, t)
      ? [e]
      : zl(
          (function (e) {
            return null == e ? '' : Ul(e)
          })(e)
        )
}
var Yl = 1 / 0
function Xl(e) {
  if ('string' == typeof e || Ol(e)) return e
  var t = e + ''
  return '0' == t && 1 / e == -Yl ? '-0' : t
}
function ql(e, t) {
  for (var n = 0, o = (t = Gl(t, e)).length; null != e && n < o; ) e = e[Xl(t[n++])]
  return n && n == o ? e : void 0
}
function Ql(e, t) {
  return t.length < 2
    ? e
    : ql(
        e,
        (function (e, t, n) {
          var o = -1,
            l = e.length
          t < 0 && (t = -t > l ? 0 : l + t),
            (n = n > l ? l : n) < 0 && (n += l),
            (l = t > n ? 0 : (n - t) >>> 0),
            (t >>>= 0)
          for (var r = Array(l); ++o < l; ) r[o] = e[o + t]
          return r
        })(t, 0, -1)
      )
}
function Zl(e, t) {
  return (
    null == (e = Ql(e, (t = Gl(t, e)))) ||
    delete e[Xl(((n = t), (o = null == n ? 0 : n.length), o ? n[o - 1] : void 0))]
  )
  var n, o
}
var Jl = '[object Object]',
  er = Function.prototype,
  tr = Object.prototype,
  nr = er.toString,
  or = tr.hasOwnProperty,
  lr = nr.call(Object)
function rr(e) {
  return (function (e) {
    if (!On(e) || Xt(e) != Jl) return !1
    var t = So(e)
    if (null === t) return !0
    var n = or.call(t, 'constructor') && t.constructor
    return 'function' == typeof n && n instanceof n && nr.call(n) == lr
  })(e)
    ? void 0
    : e
}
var ar = Bt ? Bt.isConcatSpreadable : void 0
function ir(e) {
  return An(e) || jn(e) || !!(ar && e && e[ar])
}
function sr(e, t, n, o, l) {
  var r = -1,
    a = e.length
  for (n || (n = ir), l || (l = []); ++r < a; ) {
    var i = e[r]
    t > 0 && n(i) ? (t > 1 ? sr(i, t - 1, n, o, l) : Co(l, i)) : o || (l[l.length] = i)
  }
  return l
}
function ur(e) {
  return (null == e ? 0 : e.length) ? sr(e, 1) : []
}
var cr = Math.max
function dr(e) {
  return e
}
var pr = En
    ? function (e, t) {
        return En(e, 'toString', {
          configurable: !0,
          enumerable: !1,
          value:
            ((n = t),
            function () {
              return n
            }),
          writable: !0
        })
        var n
      }
    : dr,
  vr = pr,
  fr = Date.now
var hr = (function (e) {
    var t = 0,
      n = 0
    return function () {
      var o = fr(),
        l = 16 - (o - n)
      if (((n = o), l > 0)) {
        if (++t >= 800) return arguments[0]
      } else t = 0
      return e.apply(void 0, arguments)
    }
  })(vr),
  mr = hr
var yr = (function (e) {
    return mr(
      (function (e, t, n) {
        return (
          (t = cr(void 0 === t ? e.length - 1 : t, 0)),
          function () {
            for (var o = arguments, l = -1, r = cr(o.length - t, 0), a = Array(r); ++l < r; )
              a[l] = o[t + l]
            l = -1
            for (var i = Array(t + 1); ++l < t; ) i[l] = o[l]
            return (
              (i[t] = n(a)),
              (function (e, t, n) {
                switch (n.length) {
                  case 0:
                    return e.call(t)
                  case 1:
                    return e.call(t, n[0])
                  case 2:
                    return e.call(t, n[0], n[1])
                  case 3:
                    return e.call(t, n[0], n[1], n[2])
                }
                return e.apply(t, n)
              })(e, this, i)
            )
          }
        )
      })(e, void 0, ur),
      e + ''
    )
  })(function (e, t) {
    var n = {}
    if (null == e) return n
    var o = !1
    ;(t = Pt(t, function (t) {
      return (t = Gl(t, e)), o || (o = t.length > 1), t
    })),
      In(e, Ko(e), n),
      o && (n = Kl(n, 7, rr))
    for (var l = t.length; l--; ) Zl(n, t[l])
    return n
  }),
  gr = yr
const wr = 'undefined' != typeof window ? window : void 0
function xr(e) {
  var t, n
  const o = 'function' == typeof (l = e) ? l() : E(l)
  var l
  return null !== (n = null === (t = o) || void 0 === t ? void 0 : t.$el) && void 0 !== n ? n : o
}
function br(e, t, n = {}) {
  const { window: o = wr, ignore: l, capture: r = !0, detectIframe: a = !1 } = n
  if (!o) return
  const i = h(!0)
  let s
  const u = (n) => {
      o.clearTimeout(s)
      const l = xr(e)
      l && l !== n.target && !n.composedPath().includes(l) && i.value && t(n)
    },
    c = (t) => {
      const n = xr(e)
      i.value =
        !!n &&
        !t.composedPath().includes(n) &&
        !((e) =>
          l &&
          l.some((t) => {
            const n = xr(t)
            return n && (e.target === n || e.composedPath().includes(n))
          }))(t)
    },
    d = (e) => {
      if (0 === e.button) {
        const t = e.composedPath()
        ;(e.composedPath = () => t), (s = o.setTimeout(() => u(e), 50))
      }
    },
    p = (n) => {
      var o
      const l = xr(e)
      'IFRAME' !== (null === (o = document.activeElement) || void 0 === o ? void 0 : o.tagName) ||
        (null == l ? void 0 : l.contains(document.activeElement)) ||
        t(event)
    }
  o.addEventListener('click', u, { passive: !0, capture: r }),
    o.addEventListener('pointerdown', c, { passive: !0 }),
    o.addEventListener('pointerup', d, { passive: !0 }),
    a && o.addEventListener('blur', p)
  const v = () => {
    o.removeEventListener('click', u, { capture: r }),
      o.removeEventListener('pointerdown', c),
      o.removeEventListener('pointerup', d),
      o.removeEventListener('blur', p)
  }
  return (
    R(() => {
      v()
    }),
    v
  )
}
var Cr = (function () {
    if ('undefined' != typeof Map) return Map
    function e(e, t) {
      var n = -1
      return (
        e.some(function (e, o) {
          return e[0] === t && ((n = o), !0)
        }),
        n
      )
    }
    return (function () {
      function t() {
        this.__entries__ = []
      }
      return (
        Object.defineProperty(t.prototype, 'size', {
          get: function () {
            return this.__entries__.length
          },
          enumerable: !0,
          configurable: !0
        }),
        (t.prototype.get = function (t) {
          var n = e(this.__entries__, t),
            o = this.__entries__[n]
          return o && o[1]
        }),
        (t.prototype.set = function (t, n) {
          var o = e(this.__entries__, t)
          ~o ? (this.__entries__[o][1] = n) : this.__entries__.push([t, n])
        }),
        (t.prototype.delete = function (t) {
          var n = this.__entries__,
            o = e(n, t)
          ~o && n.splice(o, 1)
        }),
        (t.prototype.has = function (t) {
          return !!~e(this.__entries__, t)
        }),
        (t.prototype.clear = function () {
          this.__entries__.splice(0)
        }),
        (t.prototype.forEach = function (e, t) {
          void 0 === t && (t = null)
          for (var n = 0, o = this.__entries__; n < o.length; n++) {
            var l = o[n]
            e.call(t, l[1], l[0])
          }
        }),
        t
      )
    })()
  })(),
  Sr =
    'undefined' != typeof window && 'undefined' != typeof document && window.document === document,
  Rr =
    'undefined' != typeof global && global.Math === Math
      ? global
      : 'undefined' != typeof self && self.Math === Math
        ? self
        : 'undefined' != typeof window && window.Math === Math
          ? window
          : Function('return this')(),
  Er =
    'function' == typeof requestAnimationFrame
      ? requestAnimationFrame.bind(Rr)
      : function (e) {
          return setTimeout(function () {
            return e(Date.now())
          }, 1e3 / 60)
        }
var kr = ['top', 'right', 'bottom', 'left', 'width', 'height', 'size', 'weight'],
  _r = 'undefined' != typeof MutationObserver,
  Kr = (function () {
    function e() {
      ;(this.connected_ = !1),
        (this.mutationEventsAdded_ = !1),
        (this.mutationsObserver_ = null),
        (this.observers_ = []),
        (this.onTransitionEnd_ = this.onTransitionEnd_.bind(this)),
        (this.refresh = (function (e, t) {
          var n = !1,
            o = !1,
            l = 0
          function r() {
            n && ((n = !1), e()), o && i()
          }
          function a() {
            Er(r)
          }
          function i() {
            var e = Date.now()
            if (n) {
              if (e - l < 2) return
              o = !0
            } else (n = !0), (o = !1), setTimeout(a, t)
            l = e
          }
          return i
        })(this.refresh.bind(this), 20))
    }
    return (
      (e.prototype.addObserver = function (e) {
        ~this.observers_.indexOf(e) || this.observers_.push(e), this.connected_ || this.connect_()
      }),
      (e.prototype.removeObserver = function (e) {
        var t = this.observers_,
          n = t.indexOf(e)
        ~n && t.splice(n, 1), !t.length && this.connected_ && this.disconnect_()
      }),
      (e.prototype.refresh = function () {
        this.updateObservers_() && this.refresh()
      }),
      (e.prototype.updateObservers_ = function () {
        var e = this.observers_.filter(function (e) {
          return e.gatherActive(), e.hasActive()
        })
        return (
          e.forEach(function (e) {
            return e.broadcastActive()
          }),
          e.length > 0
        )
      }),
      (e.prototype.connect_ = function () {
        Sr &&
          !this.connected_ &&
          (document.addEventListener('transitionend', this.onTransitionEnd_),
          window.addEventListener('resize', this.refresh),
          _r
            ? ((this.mutationsObserver_ = new MutationObserver(this.refresh)),
              this.mutationsObserver_.observe(document, {
                attributes: !0,
                childList: !0,
                characterData: !0,
                subtree: !0
              }))
            : (document.addEventListener('DOMSubtreeModified', this.refresh),
              (this.mutationEventsAdded_ = !0)),
          (this.connected_ = !0))
      }),
      (e.prototype.disconnect_ = function () {
        Sr &&
          this.connected_ &&
          (document.removeEventListener('transitionend', this.onTransitionEnd_),
          window.removeEventListener('resize', this.refresh),
          this.mutationsObserver_ && this.mutationsObserver_.disconnect(),
          this.mutationEventsAdded_ &&
            document.removeEventListener('DOMSubtreeModified', this.refresh),
          (this.mutationsObserver_ = null),
          (this.mutationEventsAdded_ = !1),
          (this.connected_ = !1))
      }),
      (e.prototype.onTransitionEnd_ = function (e) {
        var t = e.propertyName,
          n = void 0 === t ? '' : t
        kr.some(function (e) {
          return !!~n.indexOf(e)
        }) && this.refresh()
      }),
      (e.getInstance = function () {
        return this.instance_ || (this.instance_ = new e()), this.instance_
      }),
      (e.instance_ = null),
      e
    )
  })(),
  Ir = function (e, t) {
    for (var n = 0, o = Object.keys(t); n < o.length; n++) {
      var l = o[n]
      Object.defineProperty(e, l, { value: t[l], enumerable: !1, writable: !1, configurable: !0 })
    }
    return e
  },
  Or = function (e) {
    return (e && e.ownerDocument && e.ownerDocument.defaultView) || Rr
  },
  $r = Hr(0, 0, 0, 0)
function Pr(e) {
  return parseFloat(e) || 0
}
function Tr(e) {
  for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n]
  return t.reduce(function (t, n) {
    return t + Pr(e['border-' + n + '-width'])
  }, 0)
}
function Mr(e) {
  var t = e.clientWidth,
    n = e.clientHeight
  if (!t && !n) return $r
  var o = Or(e).getComputedStyle(e),
    l = (function (e) {
      for (var t = {}, n = 0, o = ['top', 'right', 'bottom', 'left']; n < o.length; n++) {
        var l = o[n],
          r = e['padding-' + l]
        t[l] = Pr(r)
      }
      return t
    })(o),
    r = l.left + l.right,
    a = l.top + l.bottom,
    i = Pr(o.width),
    s = Pr(o.height)
  if (
    ('border-box' === o.boxSizing &&
      (Math.round(i + r) !== t && (i -= Tr(o, 'left', 'right') + r),
      Math.round(s + a) !== n && (s -= Tr(o, 'top', 'bottom') + a)),
    !(function (e) {
      return e === Or(e).document.documentElement
    })(e))
  ) {
    var u = Math.round(i + r) - t,
      c = Math.round(s + a) - n
    1 !== Math.abs(u) && (i -= u), 1 !== Math.abs(c) && (s -= c)
  }
  return Hr(l.left, l.top, i, s)
}
var jr =
  'undefined' != typeof SVGGraphicsElement
    ? function (e) {
        return e instanceof Or(e).SVGGraphicsElement
      }
    : function (e) {
        return e instanceof Or(e).SVGElement && 'function' == typeof e.getBBox
      }
function Ar(e) {
  return Sr
    ? jr(e)
      ? (function (e) {
          var t = e.getBBox()
          return Hr(0, 0, t.width, t.height)
        })(e)
      : Mr(e)
    : $r
}
function Hr(e, t, n, o) {
  return { x: e, y: t, width: n, height: o }
}
var Dr = (function () {
    function e(e) {
      ;(this.broadcastWidth = 0),
        (this.broadcastHeight = 0),
        (this.contentRect_ = Hr(0, 0, 0, 0)),
        (this.target = e)
    }
    return (
      (e.prototype.isActive = function () {
        var e = Ar(this.target)
        return (
          (this.contentRect_ = e),
          e.width !== this.broadcastWidth || e.height !== this.broadcastHeight
        )
      }),
      (e.prototype.broadcastRect = function () {
        var e = this.contentRect_
        return (this.broadcastWidth = e.width), (this.broadcastHeight = e.height), e
      }),
      e
    )
  })(),
  Fr = function (e, t) {
    var n,
      o,
      l,
      r,
      a,
      i,
      s,
      u =
        ((o = (n = t).x),
        (l = n.y),
        (r = n.width),
        (a = n.height),
        (i = 'undefined' != typeof DOMRectReadOnly ? DOMRectReadOnly : Object),
        (s = Object.create(i.prototype)),
        Ir(s, { x: o, y: l, width: r, height: a, top: l, right: o + r, bottom: a + l, left: o }),
        s)
    Ir(this, { target: e, contentRect: u })
  },
  Br = (function () {
    function e(e, t, n) {
      if (
        ((this.activeObservations_ = []), (this.observations_ = new Cr()), 'function' != typeof e)
      )
        throw new TypeError('The callback provided as parameter 1 is not a function.')
      ;(this.callback_ = e), (this.controller_ = t), (this.callbackCtx_ = n)
    }
    return (
      (e.prototype.observe = function (e) {
        if (!arguments.length) throw new TypeError('1 argument required, but only 0 present.')
        if ('undefined' != typeof Element && Element instanceof Object) {
          if (!(e instanceof Or(e).Element))
            throw new TypeError('parameter 1 is not of type "Element".')
          var t = this.observations_
          t.has(e) ||
            (t.set(e, new Dr(e)), this.controller_.addObserver(this), this.controller_.refresh())
        }
      }),
      (e.prototype.unobserve = function (e) {
        if (!arguments.length) throw new TypeError('1 argument required, but only 0 present.')
        if ('undefined' != typeof Element && Element instanceof Object) {
          if (!(e instanceof Or(e).Element))
            throw new TypeError('parameter 1 is not of type "Element".')
          var t = this.observations_
          t.has(e) && (t.delete(e), t.size || this.controller_.removeObserver(this))
        }
      }),
      (e.prototype.disconnect = function () {
        this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this)
      }),
      (e.prototype.gatherActive = function () {
        var e = this
        this.clearActive(),
          this.observations_.forEach(function (t) {
            t.isActive() && e.activeObservations_.push(t)
          })
      }),
      (e.prototype.broadcastActive = function () {
        if (this.hasActive()) {
          var e = this.callbackCtx_,
            t = this.activeObservations_.map(function (e) {
              return new Fr(e.target, e.broadcastRect())
            })
          this.callback_.call(e, t, e), this.clearActive()
        }
      }),
      (e.prototype.clearActive = function () {
        this.activeObservations_.splice(0)
      }),
      (e.prototype.hasActive = function () {
        return this.activeObservations_.length > 0
      }),
      e
    )
  })(),
  Nr = 'undefined' != typeof WeakMap ? new WeakMap() : new Cr(),
  zr = function e(t) {
    if (!(this instanceof e)) throw new TypeError('Cannot call a class as a function.')
    if (!arguments.length) throw new TypeError('1 argument required, but only 0 present.')
    var n = Kr.getInstance(),
      o = new Br(t, n, this)
    Nr.set(this, o)
  }
;['observe', 'unobserve', 'disconnect'].forEach(function (e) {
  zr.prototype[e] = function () {
    var t
    return (t = Nr.get(this))[e].apply(t, arguments)
  }
})
var Lr = void 0 !== Rr.ResizeObserver ? Rr.ResizeObserver : zr
const Wr = (e, t, n, o) => {
    const { width: l, height: r, offsetHeight: a, offsetWidth: i } = n,
      { width: s, height: u, offsetHeight: c, offsetWidth: d } = o,
      p = Math.floor(l),
      v = Math.floor(r),
      f = Math.abs(i - l) < 1 ? l : i,
      h = Math.abs(a - r) < 1 ? r : a
    'width' === t
      ? (p === s && i === d) ||
        e.dispatchEvent(new CustomEvent('resizewidth', { detail: { width: f } }))
      : 'height' === t
        ? (v === u && a === c) ||
          e.dispatchEvent(new CustomEvent('resizeheight', { detail: { height: h } }))
        : (p === s && v === u && i === d && a === c) ||
          e.dispatchEvent(new CustomEvent('resize', { detail: { width: f, height: h } })),
      (e.__resizeObserver__rect = { width: p, height: v, offsetHeight: a, offsetWidth: i })
  },
  Vr = (e) => (t) => {
    const { target: n } = t[0],
      { width: o, height: l } = n.getBoundingClientRect(),
      { offsetWidth: r, offsetHeight: a } = n
    Wr(
      n,
      e,
      { width: o, height: l, offsetWidth: r, offsetHeight: a },
      n.__resizeObserver__rect || {}
    )
  },
  Ur = (e) => {
    e.__resizeObserver__listeners &&
      (e.__resizeObserver__listeners.unobserve(e),
      e.__resizeObserver__listeners.disconnect(),
      (e.__resizeObserver__listeners = null))
  }
var Gr = {
  created(e, t) {
    const { arg: n, value: o = !0 } = t
    if (o) {
      const t = new Lr(Vr(n))
      t.observe(e), (e.__resizeObserver__listeners = t)
    }
  },
  updated(e, t) {
    const { arg: n, value: o = !0 } = t
    if (o && !e.__resizeObserver__listeners) {
      const t = new Lr(Vr(n))
      t.observe(e), (e.__resizeObserver__listeners = t)
    } else o || Ur(e)
  },
  beforeUnmount(e, t) {
    const { arg: n, value: o = !0 } = t
    o &&
      Wr(
        e,
        n,
        { width: 0, height: 0, offsetHeight: 0, offsetWidth: 0 },
        e.__resizeObserver__rect || {}
      ),
      Ur(e)
  }
}
const Yr = Symbol('PopupContextProps'),
  Xr = () =>
    l(Yr, {
      showPopupContent: () => {},
      hidePopupContent: () => {},
      visible: n(!1),
      getPopupContainer: () => null,
      popupContainerHeight: n(0),
      popupContainerWidth: n(0)
    })
var qr = e({
  directives: { resize: Gr },
  props: { prefixCls: { type: String } },
  setup(e, { expose: t }) {
    const l = n(),
      r = n(),
      a = n(0),
      i = n(0),
      s = n(!1)
    let u = null
    const c = (e) => {
        ;(u = null), (s.value = !1), (e.style.opacity = '0'), (d.value = null)
      },
      d = n()
    let p
    const v = () => {
      const e = l.value
      if (!e || !s.value || !r.value) return void (s.value = !1)
      if (!u || !document.contains(u)) return
      const { x: t, y: n } = u.getBoundingClientRect(),
        { left: o, top: a, width: i } = r.value.getBoundingClientRect(),
        c = e.offsetWidth,
        d = e.children[0],
        p = Math.min(e.scrollHeight, d.scrollHeight)
      ;(e.style.opacity = '1'), (e.style.height = `${p}px`)
      let v = t - o
      const f = n - a
      v + c > i && (v = i - c),
        (v = Math.max(v, 0)),
        (e.style.left = `${v}px`),
        (e.style.top = `${f}px`)
    }
    br(l, () => {
      c(l.value)
    }),
      t({ alignPopup: v }),
      ((e) => {
        o(Yr, e)
      })({
        showPopupContent: (e, t, n) => {
          ;(s.value = !0),
            (d.value = () =>
              e
                ? e({
                    event: t,
                    ...n,
                    popupContaniner: l.value,
                    hidePopup: () => {
                      c(l.value)
                    }
                  })
                : null),
            (u = t.currentTarget),
            clearTimeout(p),
            (p = setTimeout(() => {
              v()
            })),
            t.preventDefault()
        },
        hidePopupContent: c,
        popupContainerHeight: i,
        popupContainerWidth: a,
        getPopupContainer: () => {
          var e
          return null !== (e = r.value) && void 0 !== e ? e : document.body
        },
        visible: s
      })
    return {
      hidePopup: c,
      alignPopup: v,
      handlePopupResize: () => {
        v()
      },
      handleRootResize: (e) => {
        ;(a.value = e.detail.width), (i.value = e.detail.height), v()
      },
      targetRef: l,
      rootRef: r,
      popupContent: d,
      visible: s
    }
  }
})
;(qr.render = function (e, t, n, o, l, r) {
  const i = k('resize')
  return (
    m(),
    y(
      a,
      null,
      [
        b(e.$slots, 'default'),
        _(
          (m(),
          y(
            'div',
            {
              style: {
                position: 'absolute',
                top: '0',
                left: '0',
                right: '0',
                bottom: '0',
                'pointer-events': 'none'
              },
              onResize: t[1] || (t[1] = (...t) => e.handleRootResize && e.handleRootResize(...t))
            },
            [
              x(
                'div',
                {
                  ref: 'rootRef',
                  class: g(`${e.prefixCls}-popup`),
                  style: {
                    position: 'absolute',
                    top: '0',
                    left: '0',
                    right: '0',
                    'pointer-events': 'all'
                  }
                },
                [
                  _(
                    x(
                      'div',
                      { ref: 'targetRef', class: g(`${e.prefixCls}-popup-container`) },
                      [
                        _(
                          (m(),
                          y(
                            'div',
                            {
                              class: g(`${e.prefixCls}-popup-container-inner`),
                              onResize:
                                t[0] ||
                                (t[0] = (...t) => e.handlePopupResize && e.handlePopupResize(...t))
                            },
                            [(m(), K(I(e.popupContent)))],
                            34
                          )),
                          [[i]]
                        )
                      ],
                      2
                    ),
                    [[O, e.visible]]
                  )
                ],
                2
              )
            ],
            32
          )),
          [[i]]
        )
      ],
      64
    )
  )
}),
  (qr.__file = 'src/components/PopupContainer.vue')
const Qr = () => ({
    prefixCls: String,
    disabled: Boolean,
    tabindex: [Number, String],
    name: String,
    id: String,
    style: { type: Object, default: void 0 },
    class: String,
    checked: Boolean,
    indeterminate: Boolean,
    ariaLabel: String
  }),
  Zr = () => ({
    ignoreCellKey: Boolean,
    showHeaderScrollbar: Boolean,
    deepWatchDataSource: Boolean,
    deepWatchColumns: Boolean,
    prefixCls: String,
    columnDrag: { type: Boolean, default: !1 },
    animateRows: { type: Boolean, default: void 0 },
    dropdownPrefixCls: { type: String, default: 'ant-dropdown' },
    columns: { type: Array, default: void 0 },
    dataSource: { type: Array, default: () => [] },
    virtual: { type: Boolean, default: void 0 },
    xVirtual: { type: Boolean, default: void 0 },
    rowHeight: { type: [Number, Function], default: void 0 },
    preserveRow: { type: Function, default: void 0 },
    autoHeaderHeight: { type: Boolean, default: !1 },
    headerHeight: { type: [Number, Array] },
    height: { type: [Number, String] },
    maxHeight: { type: [Number, String] },
    size: { type: String, default: 'default' },
    bordered: { type: Boolean, default: !1 },
    wrapText: { type: Boolean, default: !1 },
    loading: { type: [Boolean, Object], default: !1 },
    pagination: { type: [Boolean, Object], default: () => ({}) },
    direction: { type: String, default: void 0 },
    stripe: { type: Boolean, default: !1 },
    rowClassName: { type: [String, Function], default: void 0 },
    sticky: { type: [Boolean, Object], default: !1 },
    selectedRowKeys: { type: Array, default: void 0 },
    expandFixed: { type: [Boolean, String], default: void 0 },
    expandColumnWidth: { type: Number, default: void 0 },
    expandedRowKeys: { type: Array, default: void 0 },
    defaultExpandedRowKeys: { type: Array, default: void 0 },
    expandedRowRender: { type: Function, default: void 0 },
    expandRowByClick: { type: Boolean, default: void 0 },
    expandIcon: { type: Function, default: void 0 },
    onExpand: { type: Function, default: void 0 },
    onExpandedRowsChange: { type: Function, default: void 0 },
    defaultExpandAllRows: { type: Boolean, default: void 0 },
    indentSize: Number,
    expandIconColumnIndex: Number,
    childrenColumnName: { type: String, default: void 0 },
    rowExpandable: { type: Function, default: () => !0 },
    rowSelection: { type: Object, default: void 0 },
    rowHoverDelay: { type: Number, default: 50 },
    rowKey: { type: [Function, String] },
    customRow: { type: Function, default: () => ({}) },
    customCell: { type: Function, default: () => ({}) },
    customHeaderCell: { type: Function, default: () => ({}) },
    customSummaryCellProps: { type: Function, default: () => ({}) },
    showHeader: { type: Boolean, default: !0 },
    showSorterTooltip: { type: [Boolean, Object], default: !0 },
    getPopupContainer: { type: Function },
    locale: { type: Object, default: void 0 },
    scrollX: { type: [Number, String] },
    scroll: { type: Object, default: void 0 },
    rangeSelection: { type: [String, Boolean], default: 'single' },
    copyDelimiter: { type: String, default: '\t' },
    rowDrag: { type: [Boolean] },
    onChange: { type: Function },
    summaryFixed: { type: [Boolean, String], default: !1 },
    hasContextmenuPopup: Boolean,
    formatRangeCellText: { type: Function },
    tooltipDelay: { type: Number, default: 200 },
    editCellsInfo: { type: Array, default: () => {} },
    'onUpdate:selectedRowKeys': { type: Function },
    onScroll: { type: Function },
    'onUpdate:expandedRowKeys': { type: Function },
    onResizeColumn: { type: Function, default: void 0 },
    onRowDragEnd: { type: Function, default: void 0 },
    onColumnDragEnd: { type: Function, default: void 0 },
    onCellKeydown: { type: Function, default: void 0 },
    onCellClick: { type: Function, default: void 0 },
    onBeforeOpenEditor: { type: Function, default: void 0 },
    onOpenEditor: { type: Function, default: void 0 },
    onBeforeCloseEditor: { type: Function, default: void 0 },
    onCloseEditor: { type: Function, default: void 0 },
    'onUpdate:pagination': { type: Function },
    'onUpdate:dataSource': { type: Function }
  })
function Jr(e, t, n, o) {
  for (var l = e.length, r = n + (o ? 1 : -1); o ? r-- : ++r < l; ) if (t(e[r], r, e)) return r
  return -1
}
function ea(e) {
  var t = -1,
    n = null == e ? 0 : e.length
  for (this.__data__ = new Cn(); ++t < n; ) this.add(e[t])
}
function ta(e, t) {
  for (var n = -1, o = null == e ? 0 : e.length; ++n < o; ) if (t(e[n], n, e)) return !0
  return !1
}
function na(e, t) {
  return e.has(t)
}
;(ea.prototype.add = ea.prototype.push =
  function (e) {
    return this.__data__.set(e, '__lodash_hash_undefined__'), this
  }),
  (ea.prototype.has = function (e) {
    return this.__data__.has(e)
  })
var oa = 1,
  la = 2
function ra(e, t, n, o, l, r) {
  var a = n & oa,
    i = e.length,
    s = t.length
  if (i != s && !(a && s > i)) return !1
  var u = r.get(e),
    c = r.get(t)
  if (u && c) return u == t && c == e
  var d = -1,
    p = !0,
    v = n & la ? new ea() : void 0
  for (r.set(e, t), r.set(t, e); ++d < i; ) {
    var f = e[d],
      h = t[d]
    if (o) var m = a ? o(h, f, d, t, e, r) : o(f, h, d, e, t, r)
    if (void 0 !== m) {
      if (m) continue
      p = !1
      break
    }
    if (v) {
      if (
        !ta(t, function (e, t) {
          if (!na(v, t) && (f === e || l(f, e, n, o, r))) return v.push(t)
        })
      ) {
        p = !1
        break
      }
    } else if (f !== h && !l(f, h, n, o, r)) {
      p = !1
      break
    }
  }
  return r.delete(e), r.delete(t), p
}
function aa(e) {
  var t = -1,
    n = Array(e.size)
  return (
    e.forEach(function (e, o) {
      n[++t] = [o, e]
    }),
    n
  )
}
function ia(e) {
  var t = -1,
    n = Array(e.size)
  return (
    e.forEach(function (e) {
      n[++t] = e
    }),
    n
  )
}
var sa = 1,
  ua = 2,
  ca = '[object Boolean]',
  da = '[object Date]',
  pa = '[object Error]',
  va = '[object Map]',
  fa = '[object Number]',
  ha = '[object RegExp]',
  ma = '[object Set]',
  ya = '[object String]',
  ga = '[object Symbol]',
  wa = '[object ArrayBuffer]',
  xa = '[object DataView]',
  ba = Bt ? Bt.prototype : void 0,
  Ca = ba ? ba.valueOf : void 0
var Sa = 1,
  Ra = Object.prototype.hasOwnProperty
var Ea = 1,
  ka = '[object Arguments]',
  _a = '[object Array]',
  Ka = '[object Object]',
  Ia = Object.prototype.hasOwnProperty
function Oa(e, t, n, o, l, r) {
  var a = An(e),
    i = An(t),
    s = a ? _a : Wo(e),
    u = i ? _a : Wo(t),
    c = (s = s == ka ? Ka : s) == Ka,
    d = (u = u == ka ? Ka : u) == Ka,
    p = s == u
  if (p && Bn(e)) {
    if (!Bn(t)) return !1
    ;(a = !0), (c = !1)
  }
  if (p && !c)
    return (
      r || (r = new Sn()),
      a || Jn(e)
        ? ra(e, t, n, o, l, r)
        : (function (e, t, n, o, l, r, a) {
            switch (n) {
              case xa:
                if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1
                ;(e = e.buffer), (t = t.buffer)
              case wa:
                return !(e.byteLength != t.byteLength || !r(new Uo(e), new Uo(t)))
              case ca:
              case da:
              case fa:
                return Tt(+e, +t)
              case pa:
                return e.name == t.name && e.message == t.message
              case ha:
              case ya:
                return e == t + ''
              case va:
                var i = aa
              case ma:
                var s = o & sa
                if ((i || (i = ia), e.size != t.size && !s)) return !1
                var u = a.get(e)
                if (u) return u == t
                ;(o |= ua), a.set(e, t)
                var c = ra(i(e), i(t), o, l, r, a)
                return a.delete(e), c
              case ga:
                if (Ca) return Ca.call(e) == Ca.call(t)
            }
            return !1
          })(e, t, s, n, o, l, r)
    )
  if (!(n & Ea)) {
    var v = c && Ia.call(e, '__wrapped__'),
      f = d && Ia.call(t, '__wrapped__')
    if (v || f) {
      var h = v ? e.value() : e,
        m = f ? t.value() : t
      return r || (r = new Sn()), l(h, m, n, o, r)
    }
  }
  return (
    !!p &&
    (r || (r = new Sn()),
    (function (e, t, n, o, l, r) {
      var a = n & Sa,
        i = _o(e),
        s = i.length
      if (s != _o(t).length && !a) return !1
      for (var u = s; u--; ) {
        var c = i[u]
        if (!(a ? c in t : Ra.call(t, c))) return !1
      }
      var d = r.get(e),
        p = r.get(t)
      if (d && p) return d == t && p == e
      var v = !0
      r.set(e, t), r.set(t, e)
      for (var f = a; ++u < s; ) {
        var h = e[(c = i[u])],
          m = t[c]
        if (o) var y = a ? o(m, h, c, t, e, r) : o(h, m, c, e, t, r)
        if (!(void 0 === y ? h === m || l(h, m, n, o, r) : y)) {
          v = !1
          break
        }
        f || (f = 'constructor' == c)
      }
      if (v && !f) {
        var g = e.constructor,
          w = t.constructor
        g == w ||
          !('constructor' in e) ||
          !('constructor' in t) ||
          ('function' == typeof g && g instanceof g && 'function' == typeof w && w instanceof w) ||
          (v = !1)
      }
      return r.delete(e), r.delete(t), v
    })(e, t, n, o, l, r))
  )
}
function $a(e, t, n, o, l) {
  return (
    e === t ||
    (null == e || null == t || (!On(e) && !On(t)) ? e != e && t != t : Oa(e, t, n, o, $a, l))
  )
}
var Pa = 1,
  Ta = 2
function Ma(e) {
  return e == e && !qt(e)
}
function ja(e, t) {
  return function (n) {
    return null != n && n[e] === t && (void 0 !== t || e in Object(n))
  }
}
function Aa(e) {
  var t = (function (e) {
    for (var t = so(e), n = t.length; n--; ) {
      var o = t[n],
        l = e[o]
      t[n] = [o, l, Ma(l)]
    }
    return t
  })(e)
  return 1 == t.length && t[0][2]
    ? ja(t[0][0], t[0][1])
    : function (n) {
        return (
          n === e ||
          (function (e, t, n, o) {
            var l = n.length,
              r = l,
              a = !o
            if (null == e) return !r
            for (e = Object(e); l--; ) {
              var i = n[l]
              if (a && i[2] ? i[1] !== e[i[0]] : !(i[0] in e)) return !1
            }
            for (; ++l < r; ) {
              var s = (i = n[l])[0],
                u = e[s],
                c = i[1]
              if (a && i[2]) {
                if (void 0 === u && !(s in e)) return !1
              } else {
                var d = new Sn()
                if (o) var p = o(u, c, s, e, t, d)
                if (!(void 0 === p ? $a(c, u, Pa | Ta, o, d) : p)) return !1
              }
            }
            return !0
          })(n, e, t)
        )
      }
}
function Ha(e, t) {
  return null != e && t in Object(e)
}
function Da(e, t) {
  return (
    null != e &&
    (function (e, t, n) {
      for (var o = -1, l = (t = Gl(t, e)).length, r = !1; ++o < l; ) {
        var a = Xl(t[o])
        if (!(r = null != e && n(e, a))) break
        e = e[a]
      }
      return r || ++o != l
        ? r
        : !!(l = null == e ? 0 : e.length) && Vn(l) && Ln(a, l) && (An(e) || jn(e))
    })(e, t, Ha)
  )
}
var Fa = 1,
  Ba = 2
function Na(e, t) {
  return Tl(e) && Ma(t)
    ? ja(Xl(e), t)
    : function (n) {
        var o = (function (e, t, n) {
          var o = null == e ? void 0 : ql(e, t)
          return void 0 === o ? n : o
        })(n, e)
        return void 0 === o && o === t ? Da(n, e) : $a(t, o, Fa | Ba)
      }
}
function za(e) {
  return Tl(e)
    ? ((t = Xl(e)),
      function (e) {
        return null == e ? void 0 : e[t]
      })
    : (function (e) {
        return function (t) {
          return ql(t, e)
        }
      })(e)
  var t
}
function La(e) {
  return 'function' == typeof e
    ? e
    : null == e
      ? dr
      : 'object' == typeof e
        ? An(e)
          ? Na(e[0], e[1])
          : Aa(e)
        : za(e)
}
var Wa = /\s/
var Va = /^\s+/
function Ua(e) {
  return e
    ? e
        .slice(
          0,
          (function (e) {
            for (var t = e.length; t-- && Wa.test(e.charAt(t)); );
            return t
          })(e) + 1
        )
        .replace(Va, '')
    : e
}
var Ga = NaN,
  Ya = /^[-+]0x[0-9a-f]+$/i,
  Xa = /^0b[01]+$/i,
  qa = /^0o[0-7]+$/i,
  Qa = parseInt
function Za(e) {
  if ('number' == typeof e) return e
  if (Ol(e)) return Ga
  if (qt(e)) {
    var t = 'function' == typeof e.valueOf ? e.valueOf() : e
    e = qt(t) ? t + '' : t
  }
  if ('string' != typeof e) return 0 === e ? e : +e
  e = Ua(e)
  var n = Xa.test(e)
  return n || qa.test(e) ? Qa(e.slice(2), n ? 2 : 8) : Ya.test(e) ? Ga : +e
}
var Ja = 1 / 0,
  ei = 17976931348623157e292
function ti(e) {
  var t = (function (e) {
      return e
        ? (e = Za(e)) === Ja || e === -Ja
          ? (e < 0 ? -1 : 1) * ei
          : e == e
            ? e
            : 0
        : 0 === e
          ? e
          : 0
    })(e),
    n = t % 1
  return t == t ? (n ? t - n : t) : 0
}
var ni = Math.max
function oi(e, t, n) {
  var o = null == e ? 0 : e.length
  if (!o) return -1
  var l = null == n ? 0 : ti(n)
  return l < 0 && (l = ni(o + l, 0)), Jr(e, La(t), l)
}
var li = Math.max,
  ri = Math.min
var ai = '[object Number]'
function ii(e) {
  return 'number' == typeof e || (On(e) && Xt(e) == ai)
}
const si = Symbol('viewportRef'),
  ui = Symbol('autoHeaderHeight'),
  ci = ['moz', 'ms', 'webkit']
const di = (function () {
  if ('undefined' == typeof window) return () => {}
  if (window.requestAnimationFrame) return window.requestAnimationFrame.bind(window)
  const e = ci.filter((e) => `${e}RequestAnimationFrame` in window)[0]
  return e
    ? window[`${e}RequestAnimationFrame`]
    : (function () {
        let e = 0
        return function (t) {
          const n = new Date().getTime(),
            o = Math.max(0, 16 - (n - e)),
            l = window.setTimeout(function () {
              t(n + o)
            }, o)
          return (e = n + o), l
        }
      })()
})()
function pi(e, t = 1) {
  let n = t
  const o = {
    id: di(function t() {
      ;(n -= 1), n <= 0 ? e() : (o.id = di(t))
    })
  }
  return o
}
function vi(e, t, o, l, r, a) {
  const i = n([]),
    s = n({}),
    u = n({}),
    c = {},
    f = n({}),
    m = h(0),
    y = v(() => ('small' === e.size ? 39 : 'middle' === e.size ? 47 : 55)),
    g = v(() =>
      'small' === e.size
        ? e.rowHeight || 39
        : 'middle' === e.size
          ? e.rowHeight || 47
          : e.rowHeight || 54
    )
  let w
  const x = h(0),
    b = h(-1),
    C = h(0)
  p(() => {
    const e = (function (e, t, n) {
      var o = null == e ? 0 : e.length
      if (!o) return -1
      var l = o - 1
      return (
        void 0 !== n && ((l = ti(n)), (l = n < 0 ? li(o + l, 0) : ri(l, o - 1))),
        Jr(e, La(t), l, !0)
      )
    })(i.value, (e) => e < m.value - o.value - 50)
    C.value = e < 0 ? 0 : e
  })
  const S = h(0)
  d(
    l,
    () => {
      S.value = l.value
    },
    { immediate: !0 }
  ),
    p(() => {
      if (t.value.length === i.value.length)
        if (r.value)
          if (o.value) {
            let e =
              (function (e, t) {
                let n = 0,
                  o = e.length - 1
                for (; n < o; ) {
                  const l = n + Math.floor((o - n) / 2)
                  t(e[l]) ? (o = l) : (n = l + 1)
                }
                return n
              })(i.value, (e) => e >= S.value - 50) - 1
            ;(e = e < 0 ? 0 : e), (x.value = e > C.value ? C.value : e)
            let t = oi(i.value, (e) => e >= S.value + o.value + 50, x.value)
            ;(t = t >= 0 ? t : i.value.length - 1),
              (b.value = t > i.value.length - 1 ? i.value.length - 1 : t)
          } else (x.value = 0), (b.value = -1)
        else (x.value = 0), (b.value = t.value.length - 1)
    })
  const E = n({}),
    k = h(!1)
  setTimeout(() => {
    k.value = !0
  })
  const _ = h(!0),
    K = h(!1),
    I = n({})
  let O
  const $ = () => {
    pi.cancel(O),
      (O = pi(() => {
        const e = E.value,
          t = {}
        let n = !1
        Object.values(I.value).forEach(({ rowKey: e, height: n }) => {
          ;(t[e] = t[e] || 0), n > t[e] && (t[e] = n)
        })
        for (const [o, l] of Object.entries(t)) e[o] !== l && ((e[o] = l), (n = !0))
        n && ((E.value = e), (K.value = !K.value))
      }))
  }
  let P
  d([x, b, k], ([e, t], [n, o]) => {
    !1 === k.value ? (_.value = !0) : (_.value = e === n && t === o)
  }),
    d([K, s], () => {
      pi.cancel(P),
        (P = pi(
          () => {
            const e = y.value,
              n = E.value,
              o = s.value,
              l = f.value,
              r = t.value,
              a = r.length,
              u = {}
            let c = 0
            const d = []
            for (let t = 0; t < a; t++) {
              const { rowKey: a } = r[t],
                i = void 0 !== n[a] ? n[a] : void 0 === o[a] ? l[a] : o[a]
              ;(u[a] = i), d.push(c)
              c += void 0 === i ? e : i
            }
            ;(f.value = u), (m.value = c), (i.value = d)
          },
          _.value ? 0 : 1
        ))
    }),
    R(() => {
      pi.cancel(w), pi.cancel(P)
    })
  d(
    [t, g],
    ([t, n], [o, l]) => {
      ;((t = [], n = !1) => {
        var o
        const l = {},
          r = {},
          a = {},
          i = y.value,
          u = E.value,
          d = e.rowHeight
        if ('function' == typeof d)
          for (let e = 0, n = t.length; e < n; e++) {
            const { record: n, rowKey: o, isExpandRow: s = !1 } = t[e]
            let p = d(n, s, i)
            ;(p = ii(p) ? p : void 0),
              (l[o] = p),
              (r[o] = o in c ? c[o] : void 0),
              (a[o] = void 0 !== p ? p : u[o])
          }
        else {
          let e = d
          if (ii(e))
            for (let i = 0, s = t.length; i < s; i++) {
              const { rowKey: s, isExpandRow: d = !1 } = t[i]
              d && (e = void 0),
                (l[s] = e),
                (r[s] = s in c ? c[s] : void 0),
                (a[s] = n ? (void 0 !== e ? e : u[s]) : null !== (o = u[s]) && void 0 !== o ? o : e)
            }
          else
            for (let e = 0, n = t.length; e < n; e++) {
              const { rowKey: n } = t[e]
              ;(l[n] = void 0), (r[n] = n in c ? c[n] : void 0), (a[n] = u[n])
            }
        }
        ;(s.value = l), (c.value = r), (E.value = a)
      })(t, n !== l),
        ((t = []) => {
          const n = {}
          if (e.preserveRow) {
            for (let o = 0, l = t.length; o < l; o++) {
              const { rowKey: l, rowIndex: r } = t[o]
              e.preserveRow({ index: o, record: t[o] }) && (n[l] = r)
            }
            u.value = n
          } else u.value = {}
        })(t),
        (k.value = !1),
        setTimeout(() => {
          k.value = !0
        })
    },
    { immediate: !0 }
  )
  return {
    rowPosition: i,
    rowHeights: s,
    viewportHeight: m,
    addHeight: (e, t, n, o) => {
      pi.cancel(w)
    },
    mergedRowHeights: f,
    startIndex: x,
    endIndex: b,
    getRowHeight: (e, n = 1) => {
      const o = t.value,
        l = Math.min(o.length - 1, e + n - 1)
      let r = 0
      const a = f.value
      for (let t = e; t <= l; t++) {
        const { rowKey: e } = o[t]
        r += void 0 === a[e] ? y.value : a[e]
      }
      return r
    },
    addRowHeight: (e, t, n) => {
      const o = I.value[e] || {}
      ;(o.rowKey === t && o.height === n) || ((I.value[e] = { rowKey: t, height: n }), $())
    },
    removeRowHeight: (e) => {
      I.value[e] && (delete I.value[e], $())
    },
    getRowPositionByKey: (e) => {
      var t
      const n = null === (t = a.value[e]) || void 0 === t ? void 0 : t.flattenIndex
      return void 0 !== n ? i.value[n] : void We(!1, 'scrollTo', `\`rowKey = ${e}\` is Invalid`)
    },
    preserveRows: u
  }
}
pi.cancel = function (e) {
  e &&
    (function (e) {
      if ('undefined' == typeof window) return null
      if (window.cancelAnimationFrame) return window.cancelAnimationFrame(e)
      const t = ci.filter(
        (e) => `${e}CancelAnimationFrame` in window || `${e}CancelRequestAnimationFrame` in window
      )[0]
      t
        ? (window[`${t}CancelAnimationFrame`] || window[`${t}CancelRequestAnimationFrame`]).call(
            this,
            e
          )
        : clearTimeout(e)
    })(e.id)
}
var fi = function (e, t, n) {
  const o = e.length,
    l = [],
    r = Math.max(
      ((e, t) => {
        const n = e.length
        let o = 0,
          l = e.length - 1,
          r = n
        for (; o <= l; ) {
          const n = ((l - o) >> 1) + o
          e[n].left >= t ? ((l = n - 1), (r = n)) : (o = n + 1)
        }
        return r
      })(e, t) - 1,
      0
    )
  for (let t = r; t < o; t++) {
    const o = e[t]
    if (!(o.left <= n)) break
    l.push(o)
  }
  return l
}
let hi = !1
if ('undefined' != typeof window && window.getComputedStyle) {
  const e = document.createElement('div')
  ;['', '-webkit-', '-moz-', '-ms-'].some((t) => {
    try {
      e.style.position = t + 'sticky'
    } catch (e) {}
    return '' != e.style.position
  }) && (hi = !0)
} else hi = !0
var mi = hi
const yi = '__Internal__Expand__Columnkey'
function gi(e) {
  const t = e && e.fixed
  return !0 === t ? 'left' : t
}
function wi({
  props: e,
  rawColumns: t,
  bodyScrollWidth: o,
  baseHeight: l,
  measureWidthRef: r,
  expandType: a,
  expandable: i,
  scrollLeft: s,
  bodyWidth: u,
  xVirtual: c,
  draggingColumnKey: f,
  latestRangeStartCell: m
}) {
  const y = n([]),
    g = n([]),
    w = n([]),
    x = n([]),
    b = n([]),
    C = n([]),
    S = n([]),
    R = n(1),
    E = n([]),
    k = n(new Map()),
    _ = n(0)
  p(() => {
    _.value = E.value.reduce((e, t) => e + t, 0)
  })
  const K = (function () {
      const e = {}
      return (t, n, o) => {
        var l, r
        if (void 0 === o || void 0 === t) return 0
        const a = t.$el || t
        if ('number' == typeof o) return o
        if (void 0 !== (null === (l = e[n]) || void 0 === l ? void 0 : l[o]))
          return null === (r = e[n]) || void 0 === r ? void 0 : r[o]
        {
          const t = o.match(/^(.*)px$/)
          let l = Number(null == t ? void 0 : t[1])
          if (((e[n] = e[n] || {}), Number.isNaN(l))) {
            const e = document.createElement('div')
            ;(e.style.width = o),
              (e.style.height = '0px'),
              (a.style.width = `${n}px`),
              a.appendChild(e),
              (l = Math.floor(e.offsetWidth)),
              a.removeChild(e)
          }
          return (e[n][o] = l), e[n][o]
        }
      }
    })(),
    I = n([]),
    O = v(() => {
      const t = e.rowSelection || {},
        { checkStrictly: n = !0, fixed: o } = t
      return { ...t, checkStrictly: n, fixed: !0 === o ? 'left' : o }
    }),
    $ = Ve(() =>
      'nest' === a.value && void 0 === e.expandIconColumnIndex
        ? e.rowSelection
          ? 1
          : 0
        : e.expandIconColumnIndex > 0 && e.rowSelection
          ? e.expandIconColumnIndex - 1
          : e.expandIconColumnIndex
    )
  p(() => {
    let n = t.value.slice()
    if (i.value) {
      const o = $.value || 0,
        l = t.value[o],
        r = e.expandColumnWidth || 48,
        a = !0 === e.expandFixed ? 'left' : e.expandFixed
      let i
      i =
        'left' !== a || $.value
          ? 'right' === a && $.value === t.value.length
            ? 'right'
            : gi(l)
          : 'left'
      const s = {
        title: '',
        fixed: i,
        width: r,
        minWidth: r,
        maxWidth: r,
        columnKey: yi,
        type: 'expand',
        finallyWidth: r,
        __Internal__Column__: !0
      }
      o >= 0 && n.splice(o, 0, s)
    }
    if (e.rowSelection) {
      const { columnWidth: e = 48, fixed: t, columnTitle: o } = O.value,
        l = {
          width: e,
          minWidth: e,
          maxWidth: e,
          finallyWidth: e,
          title: o,
          type: 'checkbox',
          columnKey: '__Internal__Checkbox__Columnkey',
          __Internal__Column__: !0
        }
      if ('row' === a.value && n.length && !$.value) {
        const [e, ...o] = n,
          r = t || gi(o[0])
        r && (e.fixed = r), (n = [e, { ...l, fixed: r }, ...o])
      } else n = [{ ...l, fixed: t || gi(n[0]) }, ...n]
    }
    n.length || (n = [{ customRender: () => null }]), (I.value = n)
  }),
    d(
      [I, l, o, r],
      () => {
        var t, n, a, i
        const s = I.value
        let u = 1
        const c = [],
          d = [],
          p = [],
          v = [],
          f = [],
          h = [],
          m = []
        if (((k.value = new Map()), !r.value)) return
        const _ = []
        let O = 0
        const $ = (e, t, n, l, a, i, s) => {
          for (let m = 0, y = e.length; m < y; m++) {
            if (!e[m]) continue
            const {
                width: y,
                fixed: g = s,
                children: w,
                ellipsis: x = !1,
                minWidth: b,
                maxWidth: C
              } = e[m],
              S = K(r.value, o.value, y),
              R = K(r.value, o.value, b),
              E = C ? K(r.value, o.value, C) : 1 / 0,
              I = Math.min(Math.max(S, R), E),
              P = ke(m, i),
              T =
                ((f = e[m]),
                (h = P),
                f.columnKey
                  ? f.columnKey
                  : 'key' in f && void 0 !== f.key && null !== f.key
                    ? f.key
                    : h),
              M = !0 === g ? 'left' : g,
              j = Object.assign({}, e[m], {
                finallyWidth: I,
                columnKey: T,
                originColumn: e[m],
                showTitle:
                  !0 === x || ('object' == typeof x && !1 !== (null == x ? void 0 : x.showTitle)),
                fixed: M,
                hidden: !0 === e[m].hidden
              })
            if ((k.value.set(T, j), j.hidden)) break
            w && w.length
              ? ((j.children = []),
                'left' === M ? t.push(j) : 'right' === M ? l.push(j) : n.push(j),
                (u = Math.max(u, a + 1)),
                $(w, j.children, j.children, j.children, a + 1, P, M))
              : (void 0 === j.width && _.push(j),
                (O += j.finallyWidth),
                'left' === M
                  ? (c.push(j), t.push(j))
                  : 'right' === M
                    ? (d.push(j), l.push(j))
                    : (p.push(j), j.autoHeight && v.push(j), n.push(j)))
          }
          var f, h
        }
        $(s, f, m, h, 1, '__SURELY_TABLE_COLUMN_Key__')
        let P = o.value - O
        const T = _.length
            ? _
            : c.concat(p, d).filter((e) => !e.resizable && !e.__Internal__Column__),
          M = Math.floor(P / T.length)
        if (P > 0)
          for (let e = 0, o = T.length; e < o; e++) {
            const l = T[e]
            let r = 0
            ;(r =
              e === o - 1 && P > M
                ? l.finallyWidth + P
                : Math.max(
                    Math.min(
                      l.finallyWidth + M,
                      null !== (t = l.maxWidth) && void 0 !== t ? t : 1 / 0
                    ),
                    null !== (n = l.minWidth) && void 0 !== n ? n : 50
                  )),
              (P -= r - l.finallyWidth),
              (l.finallyWidth = r)
          }
        else
          for (let e = 0, t = _.length; e < t; e++) {
            const t = T[e]
            t.finallyWidth = Math.min(
              null !== (a = t.minWidth) && void 0 !== a ? a : 50,
              null !== (i = t.maxWidth) && void 0 !== i ? i : 1 / 0
            )
          }
        E.value =
          void 0 !== e.headerHeight
            ? Array.isArray(e.headerHeight)
              ? e.headerHeight.concat(new Array(u).fill(l.value)).slice(0, u)
              : new Array(u).fill(e.headerHeight)
            : new Array(u).fill(l.value)
        const j = (e, t, n, o) => {
          let l = 0,
            r = t
          return (
            e.forEach((e) => {
              ;(e.left = r),
                (e.top = n),
                e.children
                  ? ((e.rowSpan = 1),
                    (e.height = E.value[u - o]),
                    (e.finallyWidth = j(e.children, r, e.height, o - 1)))
                  : ((e.rowSpan = o), (e.height = E.value.slice(u - o).reduce((e, t) => t + e, 0))),
                (r += e.finallyWidth),
                (l += e.finallyWidth)
            }),
            l
          )
        }
        j(f.concat(m, h), 0, 0, u),
          (y.value = c),
          (g.value = d),
          (w.value = p),
          (x.value = v),
          (b.value = f),
          (C.value = h),
          (S.value = m),
          (R.value = u)
      },
      { immediate: !0 }
    )
  const P = n([])
  let T = {}
  const M = n({})
  p(() => {
    T = {}
    const e = {}
    ;(P.value = []
      .concat(y.value, w.value, g.value)
      .map((t, n) => ((t.columnIndex = n), (e[t.columnKey] = n), t))),
      (M.value = e)
  })
  const j = n([]),
    A = n()
  p(() => {
    if (e.autoHeaderHeight) {
      j.value = (function (e) {
        const t = []
        !(function e(n, o, l = 0) {
          t[l] = t[l] || []
          let r = o
          return n.filter(Boolean).map((n) => {
            const o = { key: n.columnKey, column: n, colStart: r }
            let a = 1
            const i = n.children
            return (
              i &&
                i.length > 0 &&
                ((a = e(i, r, l + 1).reduce((e, t) => e + t, 0)), (o.hasSubColumns = !0)),
              'colSpan' in n && ({ colSpan: a } = n),
              'rowSpan' in n && (o.rowSpan = n.rowSpan),
              (o.colSpan = a),
              (o.colEnd = o.colStart + a - 1),
              t[l].push(o),
              (r += a),
              a
            )
          })
        })(e, 0)
        const n = t.length
        for (let e = 0; e < n; e += 1)
          t[e].forEach((t) => {
            'rowSpan' in t || t.hasSubColumns || (t.rowSpan = n - e)
          })
        return t
      })([].concat(b.value, S.value, C.value))
      const t = [],
        n = []
      let o = 0,
        l = 0
      const r = P.value,
        a = r.length,
        i = e.direction
      for (let e = 0; e < a; e += 1)
        if ('rtl' === i) {
          ;(n[e] = l), (l += r[e].finallyWidth || 0)
          const i = a - e - 1
          ;(t[i] = o), (o += r[i].finallyWidth || 0)
        } else {
          ;(t[e] = o), (o += r[e].finallyWidth || 0)
          const i = a - e - 1
          ;(n[i] = l), (l += r[i].finallyWidth || 0)
        }
      A.value = { left: t, right: n }
    } else j.value = []
  })
  const H = h(0),
    D = h(0),
    F = h(0),
    B = Ve(() => H.value + D.value + F.value)
  p(() => {
    const e = y.value.reduce((e, t) => e + (t.finallyWidth || 0), 0)
    H.value = e
    const t = w.value.reduce((e, t) => e + (t.finallyWidth || 0), 0)
    D.value = t
    const n = g.value.reduce((e, t) => e + (t.finallyWidth || 0), 0)
    F.value = n
  })
  const N = (e, t = 1) => {
      if (`${e}-${t}` in T) return T[`${e}-${t}`]
      const n = P.value
      let o = 0,
        l = 0,
        r = 0
      if (n[e]) {
        const a = n[e].left
        for (let a = e, i = e + t; a < i; a++)
          n[a] && ((o += n[a].finallyWidth || 0), (l += n[a].minWidth), (r += n[a].maxWidth))
        T[`${e}-${t}`] = { width: o, left: a, minWidth: l, maxWidth: r }
      }
      return T[`${e}-${t}`] || { width: o, left: 0, minWidth: l, maxWidth: r }
    },
    z = n([]),
    L = n([]),
    W = h(!1),
    V = Ve(() => u.value - (mi ? F.value : 0)),
    U = (e) => (e.length > 2e3 ? e.slice(0, 2e3) : e)
  d([s, V, w, c], ([e, t, n]) => {
    var o
    if (!c.value) return (z.value = U(n)), void (W.value = !W.value)
    const l = fi(n, e - 20, t + e + 20),
      r = x.value.filter((e) => !l.find((t) => e === t))
    if (
      ((z.value = U([].concat(r, l))), null === (o = m.value) || void 0 === o ? void 0 : o.column)
    ) {
      const e = k.value.get(m.value.column.columnKey)
      !e || e.fixed || z.value.find((t) => t.columnKey === e.columnKey) || z.value.splice(0, 0, e)
    }
    W.value = !W.value
  })
  const G = (e, t, n) =>
    fi(e, t, n).map((e) =>
      Object.assign({}, e, e.children ? { children: G(e.children, t, n) } : {})
    )
  return (
    d(W, () => {
      if (!c.value) return void (L.value = U(S.value))
      const e = s.value - 20,
        t = V.value + s.value + 20,
        n = fi(S.value, e, t),
        o = n[0],
        l = n.length - 1,
        r = n[l]
      if (
        ((null == o ? void 0 : o.children) &&
          (n[0] = Object.assign({}, n[0], { children: G(o.children, e, t) })),
        r &&
          r !== o &&
          r.children &&
          (n[l] = Object.assign({}, n[l], { children: G(r.children, e, t) })),
        (L.value = U(n)),
        null !== f.value && !L.value.find((e) => e.columnKey === f.value))
      ) {
        const e = k.value.get(f.value)
        L.value.push(e.children ? Object.assign({}, e, { children: [] }) : e)
      }
    }),
    {
      leftColumns: y,
      rightColumns: g,
      centerColumns: w,
      leftHeaderColumns: b,
      rightHeaderColumns: C,
      centerHeaderColumns: S,
      leftWidth: H,
      rightWidth: F,
      centerWidth: D,
      bodyMaxWidth: B,
      maxRowSpan: R,
      headerHeight: E,
      maxHeaderHeight: _,
      allColumns: P,
      getColumnPosition: N,
      getColumnPositionByKey: (e) => {
        const t = M.value[e]
        return void 0 !== t ? N(t) : void We(!1, 'scrollTo', `\`columnKey = ${e}\` is Invalid`)
      },
      columnKeyIndexMap: M,
      expandIconColumnIndex: $,
      visibleCenterColumns: z,
      visibleCenterHeaderColumns: L,
      columnRowsForAutoHeaderHeight: j,
      stickyOffsets: A
    }
  )
}
function xi(e, t) {
  return $a(e, t)
}
function bi(e, t, n, o) {
  const l = h(10),
    r = c({ current: 1 }),
    a = v(() => t.size),
    i = h({})
  p(() => {
    let n = {}
    const { pagination: o } = t
    if (!1 === t.pagination) n = {}
    else {
      const { total: t = 0, ...i } = o && 'object' == typeof o ? o : {},
        s = (function (...e) {
          const t = {}
          return (
            e.forEach((e) => {
              e &&
                Object.keys(e).forEach((n) => {
                  const o = e[n]
                  void 0 !== o && (t[n] = o)
                })
            }),
            t
          )
        })(r, i, { total: t > 0 ? t : e.value })
      ;(l.value = s.defaultPageSize || 10), (s.pageSize = s.pageSize || l.value)
      const u = Math.ceil((t || e.value) / s.pageSize)
      s.current > u && (s.current = u || 1)
      const c = 'small' === a.value || 'middle' === a.value ? 'small' : void 0
      ;(s.size = s.size || c), delete s.onChange, (n = s)
    }
    xi(n, i.value) || (i.value = n)
  })
  const s = (e = 1, t) => {
    ;(r.current = e), (r.pageSize = t || i.value.pageSize)
  }
  let u
  const f = (e, n) => {
    clearTimeout(u),
      (u = setTimeout(() => {
        var l, r, a, u
        ;(e === i.value.current &&
          (n || (null === (l = i.value) || void 0 === l ? void 0 : l.pageSize)) ===
            i.value.pageSize) ||
          (null === (a = null === (r = t.pagination) || void 0 === r ? void 0 : r.onChange) ||
            void 0 === a ||
            a.call(r, e, n),
          s(e, n),
          null == o || o(e, n || (null === (u = i.value) || void 0 === u ? void 0 : u.pageSize)))
      }, 0))
  }
  d(i, () => {
    var e, n
    const { current: a, pageSize: u } = i.value,
      c = r.pageSize || l.value
    ;(a === r.current && (u || c) === c) ||
      (null === (n = null === (e = t.pagination) || void 0 === e ? void 0 : e.onChange) ||
        void 0 === n ||
        n.call(e, a, u),
      s(a, u),
      null == o || o(a, u || c))
  })
  R(() => {
    clearTimeout(u)
  })
  const m = v(() => {
      const e = 'rtl' === t.direction ? 'left' : 'right',
        { position: n } = i.value,
        o = {}
      if (!1 === t.pagination) return {}
      if (null !== n && Array.isArray(n)) {
        const t = n.find((e) => -1 !== e.indexOf('top')),
          l = n.find((e) => -1 !== e.indexOf('bottom')),
          r = n.every((e) => 'none' == `${e}`)
        t || l || r || (o.bottom = e),
          t && (o.top = t.toLowerCase().replace('top', '')),
          l && (o.bottom = l.toLowerCase().replace('bottom', ''))
      } else o.bottom = e
      return o
    }),
    y = v(() => {
      const e = n.value
      if (!1 === t.pagination || !i.value.pageSize) return e
      const { current: o = 1, total: r, pageSize: a = l.value } = i.value
      return e.length < r
        ? e.length > a
          ? (We(
              !1,
              'Table',
              '`dataSource` length is less than `pagination.total` but large than `pagination.pageSize`. Please make sure your config correct data with async mode.'
            ),
            e.slice((o - 1) * a, o * a))
          : e
        : e.slice((o - 1) * a, o * a)
    })
  return {
    mergedPagination: i,
    onChange: f,
    onShowSizeChange: (e, n) => {
      var o, l
      f(e, n),
        null === (l = null === (o = t.pagination) || void 0 === o ? void 0 : o.onShowSizeChange) ||
          void 0 === l ||
          l.call(o, e, n)
    },
    pos: m,
    refreshPagination: s,
    pageData: y
  }
}
const Ci = 'ascend',
  Si = 'descend'
function Ri(e) {
  return 'object' == typeof e.sorter && 'number' == typeof e.sorter.multiple && e.sorter.multiple
}
function Ei(e) {
  return 'function' == typeof e ? e : !(!e || 'object' != typeof e || !e.compare) && e.compare
}
function ki(e, t) {
  let n = []
  function o(e) {
    n.push({ column: e, key: e.columnKey, multiplePriority: Ri(e), sortOrder: e.sortOrder })
  }
  return (
    (e || []).forEach((e) => {
      e.children
        ? ('sortOrder' in e && o(e), (n = [...n, ...ki(e.children, t)]))
        : e.sorter &&
          ('sortOrder' in e
            ? o(e)
            : t &&
              e.defaultSortOrder &&
              n.push({
                column: e,
                key: e.columnKey,
                multiplePriority: Ri(e),
                sortOrder: e.defaultSortOrder
              }))
    }),
    n
  )
}
function _i(e, t, n) {
  const o = t.slice().sort((e, t) => t.multiplePriority - e.multiplePriority),
    l = e.slice(),
    r = o.filter(({ column: { sorter: e }, sortOrder: t }) => Ei(e) && t)
  return r.length
    ? l
        .sort((e, t) => {
          for (let n = 0; n < r.length; n += 1) {
            const o = r[n],
              {
                column: { sorter: l },
                sortOrder: a
              } = o,
              i = Ei(l)
            if (i && a) {
              const n = i(e, t, a)
              if (0 !== n) return a === Ci ? n : -n
            }
          }
          return 0
        })
        .map((e) => {
          const o = e[n]
          return o ? Object.assign({}, e, { [n]: _i(o, t, n) }) : e
        })
    : l
}
function Ki(e) {
  const { column: t, sortOrder: n } = e
  return { column: t.originColumn, order: n, field: t.dataIndex, columnKey: t.columnKey }
}
function Ii(e) {
  const t = e.filter(({ sortOrder: e }) => e).map(Ki)
  return 0 === t.length && e.length
    ? Object.assign({}, Ki(e[e.length - 1]), { column: void 0 })
    : t.length <= 1
      ? t[0] || {}
      : t
}
function Oi(e, t, o, l) {
  let r = !0
  const a = n([]),
    i = n([])
  p(() => {
    let e = !0
    const t = ki(o.value, !1)
    r && o.value.length > 0 && ((r = !1), (a.value = ki(o.value, !0)))
    let n = []
    const l = (t) => {
      e ? n.push(t) : n.push(Object.assign({}, t, { sortOrder: null }))
    }
    if (t.length) {
      let n = null
      t.forEach((t) => {
        null === n
          ? (l(t), t.sortOrder && (!1 === t.multiplePriority ? (e = !1) : (n = !0)))
          : ((n && !1 !== t.multiplePriority) || (e = !1), l(t))
      })
    } else n = a.value
    i.value === n || xi(i.value, n) || (i.value = n)
  })
  const s = v(() => _i(t.value, i.value, 'children')),
    u = v(() => Ii(i.value))
  return {
    sortedData: s,
    sorterStates: i,
    sorter: u,
    getSorters: (e) => Ii(e),
    changeSorter: function (e) {
      let t
      ;(t =
        !1 !== e.multiplePriority && i.value.length && !1 !== i.value[0].multiplePriority
          ? [...i.value.filter(({ key: t }) => t !== e.key), e]
          : [e]),
        (a.value = t),
        l(Ii(t), t)
    }
  }
}
function $i(e, t) {
  let n = []
  return (
    (e || []).forEach((e) => {
      var o, l
      const r =
        e.filterDropdown ||
        (null === (o = null == e ? void 0 : e.slots) || void 0 === o ? void 0 : o.filterDropdown) ||
        e.customFilterDropdown
      if (e.filters || r || 'onFilter' in e)
        if ('filteredValue' in e) {
          let t = e.filteredValue
          r || (t = null !== (l = null == t ? void 0 : t.map(String)) && void 0 !== l ? l : t),
            n.push({ column: e, key: e.columnKey, filteredKeys: t, forceFiltered: e.filtered })
        } else
          n.push({
            column: e,
            key: e.columnKey,
            filteredKeys: t && e.defaultFilteredValue ? e.defaultFilteredValue : void 0,
            forceFiltered: e.filtered
          })
      'children' in e && (n = [...n, ...$i(e.children, t)])
    }),
    n
  )
}
function Pi(e) {
  let t = []
  return (
    (e || []).forEach(({ value: e, children: n }) => {
      t.push(e), n && (t = t.concat(Pi(n)))
    }),
    t
  )
}
function Ti(e) {
  const t = {}
  return (
    e.forEach(({ key: e, filteredKeys: n, column: o }) => {
      var l
      const r =
          o.filterDropdown ||
          (null === (l = null == o ? void 0 : o.slots) || void 0 === l
            ? void 0
            : l.filterDropdown) ||
          o.customFilterDropdown,
        { filters: a } = o
      if (r) t[e] = n || null
      else if (Array.isArray(n)) {
        const o = Pi(a)
        t[e] = o.filter((e) => n.includes(String(e)))
      } else t[e] = null
    }),
    t
  )
}
function Mi(e, t) {
  return t.reduce((e, t) => {
    const {
      column: { onFilter: n, filters: o },
      filteredKeys: l
    } = t
    return n && l && l.length
      ? e.filter((e) =>
          l.some((t) => {
            const l = Pi(o),
              r = l.findIndex((e) => String(e) === String(t)),
              a = -1 !== r ? l[r] : t
            return n(a, e)
          })
        )
      : e
  }, e)
}
function ji(e, t) {
  const n = new Set()
  return (
    e.forEach((e) => {
      t.has(e) || n.add(e)
    }),
    n
  )
}
function Ai(e, t, n, o, l, r) {
  const a = [],
    i = new Set(
      e.filter((e) => {
        const t = !!n[e]
        return t || a.push(e), t
      })
    )
  let s
  return (
    ze(
      !a.length,
      `Tree missing follow keys: ${a
        .slice(0, 100)
        .map((e) => `'${e}'`)
        .join(', ')}`
    ),
    (s =
      !0 === t
        ? (function (e, t, n, o) {
            const l = new Set(e),
              r = new Set()
            for (let e = 0; e <= n; e += 1)
              (t.get(e) || new Set()).forEach((e) => {
                const { rowKey: t, children: n = [] } = e
                l.has(t) &&
                  !o(e) &&
                  n
                    .filter((e) => !o(e))
                    .forEach((e) => {
                      l.add(e.rowKey)
                    })
              })
            const a = new Set()
            for (let e = n; e >= 0; e -= 1)
              (t.get(e) || new Set()).forEach((e) => {
                const { parent: t } = e
                if (o(e) || !e.parent || a.has(e.parent.rowKey)) return
                if (o(e.parent)) return void a.add(t.rowKey)
                let n = !0,
                  i = !1
                ;(t.children || [])
                  .filter((e) => !o(e))
                  .forEach(({ rowKey: e }) => {
                    const t = l.has(e)
                    n && !t && (n = !1), i || (!t && !r.has(e)) || (i = !0)
                  }),
                  n && l.add(t.rowKey),
                  i && r.add(t.rowKey),
                  a.add(t.rowKey)
              })
            return { checkedKeys: Array.from(l), halfCheckedKeys: Array.from(ji(r, l)) }
          })(i, o, l, r)
        : (function (e, t, n, o, l) {
            const r = new Set(e)
            let a = new Set(t)
            for (let e = 0; e <= o; e += 1)
              (n.get(e) || new Set()).forEach((e) => {
                const { rowKey: t, record: n, children: o = [] } = e
                r.has(t) ||
                  a.has(t) ||
                  l(n) ||
                  o
                    .filter((e) => !l(e.record))
                    .forEach((e) => {
                      r.delete(e.rowKey)
                    })
              })
            a = new Set()
            const i = new Set()
            for (let e = o; e >= 0; e -= 1)
              (n.get(e) || new Set()).forEach((e) => {
                const { parent: t, record: n } = e
                if (l(n) || !e.parent || i.has(e.parent.rowKey)) return
                if (l(e.parent.record)) return void i.add(t.rowKey)
                let o = !0,
                  s = !1
                ;(t.children || [])
                  .filter((e) => !l(e.record))
                  .forEach(({ rowKey: e }) => {
                    const t = r.has(e)
                    o && !t && (o = !1), s || (!t && !a.has(e)) || (s = !0)
                  }),
                  o || r.delete(t.rowKey),
                  s && a.add(t.rowKey),
                  i.add(t.rowKey)
              })
            return { checkedKeys: Array.from(r), halfCheckedKeys: Array.from(ji(a, r)) }
          })(i, t.halfCheckedKeys, o, l, r)),
    s
  )
}
const Hi = 'SELECT_ALL',
  Di = 'SELECT_INVERT',
  Fi = 'SELECT_NONE'
function Bi(e, t, o, l) {
  const r = n(new Map()),
    [a, i] = (function (e, t) {
      const { defaultValue: n, value: o = h() } = t || {}
      let l = 'function' == typeof e ? e() : e
      void 0 !== o.value && (l = E(o)), void 0 !== n && (l = 'function' == typeof n ? n() : n)
      const r = h(l),
        a = h(l)
      return (
        p(() => {
          let e = void 0 !== o.value ? o.value : r.value
          t.postState && (e = t.postState(e)), (a.value = e)
        }),
        d(o, () => {
          r.value = o.value
        }),
        [
          a,
          function (e) {
            const n = a.value
            ;(r.value = e), $(a.value) !== e && t.onChange && t.onChange(e, n)
          }
        ]
      )
    })(e.selectedRowKeys || t.value.selectedRowKeys || t.value.defaultSelectedRowKeys || [], {
      value: v(() => e.selectedRowKeys || t.value.selectedRowKeys)
    }),
    s = (e) => {
      var t
      return !!(null === (t = l.checkboxPropsMap.value.get(e.rowKey)) || void 0 === t
        ? void 0
        : t.disabled)
    },
    u = h(!0),
    c = h(!1),
    f = h(!0),
    m = h(!0),
    y = h(!1),
    g = n(new Map()),
    w = h(0),
    x = n([]),
    b = n([]),
    C = v(() => {
      const e = 'radio' === t.value.type ? x.value.slice(0, 1) : x.value
      return new Set(e)
    }),
    S = v(() => ('radio' === t.value.type ? new Set() : new Set(b.value)))
  d(o, () => {
    g.value = new Map()
  }),
    p(() => {
      const e = l.keyEntities.value,
        t = C.value
      let n = !0,
        o = !1,
        r = !0,
        a = !0,
        i = !1
      l.pageDataRowKeys.value.forEach((l) => {
        const d = e[l],
          { level: p } = d
        s(d) ? (t.has(l) ? (o = !0) : (r = !1)) : ((n = !1), t.has(l) ? (i = !0) : (a = !1))
        let v = g.value.get(p)
        v || ((v = new Set()), g.value.set(p, v)),
          v.add(d),
          (u.value = n),
          (f.value = r),
          (c.value = o),
          (m.value = a),
          (y.value = i),
          (w.value = Math.max(w.value, p))
      })
    }),
    p(() => {
      if (t.value.checkStrictly) (x.value = a.value || []), (b.value = [])
      else {
        const { checkedKeys: e, halfCheckedKeys: t } = Ai(
          a.value,
          !0,
          l.keyEntities.value,
          g.value,
          w.value,
          s
        )
        ;(x.value = e || []), (b.value = t)
      }
    })
  const [R, k] = (function (e) {
    const t = 'function' == typeof e ? e() : e,
      n = h(t)
    return [
      n,
      function (e) {
        n.value = e
      }
    ]
  })(null)
  d(
    () => e.rowSelection,
    () => {
      e.rowSelection || i([])
    },
    { immediate: !0 }
  )
  const _ = (n) => {
      var o
      let a, s
      const { preserveSelectedRowKeys: u, onChange: c } = t.value,
        { getRecordByKey: d } = l
      if (u) {
        const e = new Map()
        ;(a = n),
          (s = n.map((t) => {
            let n = d(t)
            return !n && r.value.has(t) && (n = r.value.get(t)), e.set(t, n), n
          })),
          (r.value = e)
      } else
        (a = []),
          (s = []),
          n.forEach((e) => {
            const t = d(e)
            void 0 !== t && (a.push(e), s.push(t))
          })
      i(a),
        null === (o = e['onUpdate:selectedRowKeys']) || void 0 === o || o.call(e, a, s),
        null == c || c(a, s)
    },
    K = v(() => {
      const { onSelectInvert: e, onSelectNone: n, selections: o, hideSelectAll: r } = t.value,
        { pageData: a, getRowKey: i, locale: s } = l
      if (!o || r) return null
      return (!0 === o ? [Hi, Di, Fi] : o).map((t) =>
        t === Hi
          ? {
              key: 'all',
              text: s.value.selectionAll,
              onSelect() {
                _(l.allDataRootRowKeys.value)
              }
            }
          : t === Di
            ? {
                key: 'invert',
                text: s.value.selectInvert,
                onSelect() {
                  const t = new Set(C.value)
                  a.value.forEach((e, n) => {
                    const o = i.value(e, n)
                    t.has(o) ? t.delete(o) : t.add(o)
                  })
                  const n = Array.from(t)
                  e &&
                    (We(
                      !1,
                      'Table',
                      '`onSelectInvert` will be removed in future. Please use `onChange` instead.'
                    ),
                    e(n)),
                    _(n)
                }
              }
            : t === Fi
              ? {
                  key: 'none',
                  text: s.value.selectNone,
                  onSelect() {
                    null == n || n(), _([])
                  }
                }
              : t
      )
    })
  return {
    derivedSelectedKeySet: C,
    derivedSelectedKeys: x,
    derivedHalfSelectedKeySet: S,
    setSelectedKeys: _,
    triggerSingleSelection: (e, n, o, r) => {
      const { onSelect: a } = t.value,
        { getRecordByKey: i } = l || {}
      if (a) {
        const t = o.map((e) => i(e))
        a(i(e), n, t, r)
      }
      _(o)
    },
    mergedSelections: K,
    lastSelectedKey: R,
    setLastSelectedKey: k,
    mergedRowSelection: t,
    isCheckboxDisabled: s,
    maxLevel: w,
    levelEntities: g,
    allDisabled: u,
    allDisabledAndChecked: f,
    allDisabledSomeChecked: c,
    checkedCurrentAll: m,
    checkedCurrentSome: y
  }
}
function Ni(...e) {
  const t = []
  for (let n = 0; n < e.length; n++) {
    const o = e[n]
    if (o)
      if ('string' == typeof o) t.push(o)
      else if (Re(o))
        for (let e = 0; e < o.length; e++) {
          const n = Ni(o[e])
          n && t.push(n)
        }
      else if (Ee(o)) for (const e in o) o[e] && t.push(e)
  }
  return t.join(' ')
}
var zi = e({
  name: 'STableExpandIcon',
  props: {
    prefixCls: String,
    record: Object,
    expanded: Boolean,
    expandable: Boolean,
    disabled: Boolean,
    onExpand: Function
  },
  emits: ['expand'],
  setup(e, { emit: t }) {
    const n = me(),
      o = v(() => {
        const { prefixCls: t, expanded: n, expandable: o, disabled: l } = e,
          r = `${t}-row-expand-icon`
        return {
          [r]: !0,
          [`${r}-spaced`]: !o,
          [`${r}-expanded`]: o && n,
          [`${r}-collapsed`]: o && !n,
          [`${r}-disabled`]: !!l
        }
      })
    return {
      handleClick: () => {
        e.disabled || t('expand', e.record)
      },
      className: o,
      label: v(() => (e.expanded ? n.locale.value.collapse : n.locale.value.expand)),
      expandIcon: v(() => n.props.expandIcon),
      props: e
    }
  }
})
const Li = ['aria-label']
;(zi.render = function (e, t, n, o, l, r) {
  return e.expandIcon
    ? (m(),
      y('span', { key: 0, onClick: t[0] || (t[0] = P(() => {}, ['stop'])) }, [
        (m(), K(I(() => e.expandIcon(e.props))))
      ]))
    : (m(),
      y(
        'button',
        {
          key: 1,
          type: 'button',
          class: g(e.className),
          'aria-label': e.label,
          onClick: t[1] || (t[1] = P((...t) => e.handleClick && e.handleClick(...t), ['stop']))
        },
        null,
        10,
        Li
      ))
}),
  (zi.__file = 'src/components/ExpandIcon.vue')
var Wi = {
  created(e, t) {
    const { value: n = {} } = t,
      { resizeObserver: o } = n
    o && o.observe(e)
  },
  unmounted(e, t) {
    const { value: n = {} } = t,
      { resizeObserver: o, calMaxHeight: l } = n
    o && o.unobserve(e),
      T(() => {
        l && l()
      })
  }
}
const Vi = Symbol('edit'),
  Ui = () =>
    l(Vi, {
      editCellKeys: h([]),
      openEditor: () => {},
      closeEditor: () => {},
      oldValuesMap: n({})
    }),
  Gi = Symbol('BodyContextProps'),
  Yi = () =>
    l(Gi, {
      tooltipOpen: h(!1),
      dragRowPlaceholderRef: h(),
      bodyRef: h(),
      onBodyCellContextmenu: () => {}
    }),
  Xi = Symbol('ContextSlots'),
  qi = () => l(Xi, {}),
  Qi = e({
    name: 'TableSlotsContextProvider',
    inheritAttrs: !1,
    props: { value: { type: Object } },
    setup(e, { slots: t }) {
      const n = c({})
      return (
        d(
          () => e.value,
          () => {
            _e(n), Object.assign(n, e.value)
          },
          { immediate: !0 }
        ),
        ((e) => {
          o(Xi, e)
        })(n),
        () => {
          var e
          return null === (e = t.default) || void 0 === e ? void 0 : e.call(t)
        }
      )
    }
  }),
  Zi = Symbol('BodyRowsContextProps'),
  Ji = Symbol('BodyRowContextProps'),
  es =
    '<svg viewBox="64 64 896 896" focusable="false" data-icon="stop" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372 0-89 31.3-170.8 83.5-234.8l523.3 523.3C682.8 852.7 601 884 512 884zm288.5-137.2L277.2 223.5C341.2 171.3 423 140 512 140c205.4 0 372 166.6 372 372 0 89-31.3 170.8-83.5 234.8z"></path></svg>',
  ts = 'down',
  ns = 'left',
  os = 10,
  ls = 10,
  rs = 'ICON_TYPE_DOWN',
  as = 'ICON_TYPE_FORBID',
  is = (e) => {
    const {
      getScrollContainer: t,
      scrollAxis: n,
      onScrollCallback: o = () => {},
      showVerticalScrollbar: l,
      showHorizontalScrollbar: r
    } = e
    let a = null,
      i = 0,
      s = !1,
      u = !1,
      c = !1,
      d = !1
    const p = -1 !== n.indexOf('x'),
      f = -1 !== n.indexOf('y'),
      h = v(() => {
        var t, n
        return null !== (n = null === (t = e.scrollByTick) || void 0 === t ? void 0 : t.value) &&
          void 0 !== n
          ? n
          : 20
      }),
      m = () => {
        null === a && ((a = window.setInterval(y, 100)), (i = 0))
      },
      y = () => {
        i++
        const t = i > 20 ? 200 : i > 10 ? 80 : 40
        if (f) {
          const n = e.getVerticalPosition()
          c && e.setVerticalPosition(n - t), d && e.setVerticalPosition(n + t)
        }
        if (p) {
          const n = e.getHorizontalPosition()
          s && e.setHorizontalPosition(n - t), u && e.setHorizontalPosition(n + t)
        }
        o()
      },
      g = () => {
        a && (window.clearInterval(a), (a = null))
      }
    return {
      check: (e, n = !1) => {
        const o = n || !l.value
        if (o && !r.value) return
        const a = t().getBoundingClientRect(),
          i = h.value
        ;(s = e.clientX < a.left + i),
          (u = e.clientX > a.right - i),
          (c = e.clientY < a.top + i && !o),
          (d = e.clientY > a.bottom - i && !o),
          s || u || c || d ? m() : g()
      },
      ensureCleared: g
    }
  }
var ss = e({
  name: 'RowDragHandler',
  props: { columnKey: [String, Number], disabled: Boolean, column: Object },
  setup(e, { slots: t }) {
    const o = h(!1),
      r = h(),
      {
        prefixCls: a,
        dragRowsHandle: i,
        draggingRowKey: s,
        insertToRowKey: u,
        onRowDragEnd: p,
        scrollTo: f,
        bodyMaxWidth: m,
        isMyChildren: y,
        getRecordByKey: g,
        getIndexsByKey: w,
        childrenColumnName: x,
        getKeyByIndexs: b,
        scrollTop: C,
        scrollLeft: S,
        showVerticalScrollbar: E,
        showHorizontalScrollbar: k
      } = me(),
      { dragRowPlaceholderRef: _, bodyRef: K } = Yi(),
      { height: I, top: O, rowKey: $ } = l(Ji, { top: h(0), height: h(0), rowKey: h() }),
      P = qi()
    let T
    const H = h(),
      D = h(),
      F = h(),
      B = document.createElement('div'),
      N = h(!0)
    let z = null,
      L = {},
      W = 0
    const V = []
    let U = null
    const G = h(rs)
    M(() => {
      i.has(e.columnKey) ? i.get(e.columnKey).add(r.value) : i.set(e.columnKey, new Set([r.value]))
    }),
      R(() => {
        var t
        null === (t = i.get(e.columnKey)) || void 0 === t || t.delete(r.value),
          0 === i.get(e.columnKey).size && i.delete(e.columnKey),
          pi.cancel(T),
          j(null, B)
      })
    const Y = (e) => {
        e.forEach((e) => {
          const { target: t, type: n, listener: o, options: l } = e
          t.addEventListener(n, o, l)
        }),
          V.push(() => {
            e.forEach((e) => {
              const { target: t, type: n, listener: o, options: l } = e
              t.removeEventListener(n, o, l)
            })
          })
      },
      X = n(),
      q = (e, t) => {
        if (((X.value = e), !o.value)) {
          if (Pe(e, t, 4)) return
          ;(o.value = !0),
            (F.value = e.clientY),
            (s.value = $.value),
            (W = r.value.parentElement.offsetWidth)
          ce().appendChild(B), se()
        }
        ;(N.value = !0),
          (D.value = e.clientX),
          (H.value = e.clientY),
          (() => {
            const { y: e, height: t } = L,
              n = window.pageYOffset || document.documentElement.scrollTop
            return H.value + ls <= e
              ? ((B.style.top = e + n - 20 + 'px'), !0)
              : H.value > e + t && ((B.style.top = e + n + t - ls + 'px'), !0)
          })()
            ? ((N.value = !1), pe())
            : (de(e, !1), (B.style.top = e.pageY - ls + 'px')),
          (() => {
            const { x: e, width: t } = L,
              n = window.pageXOffset || document.documentElement.scrollLeft
            return D.value + os <= e
              ? ((B.style.left = e + n - 20 + 'px'), !0)
              : D.value + os >= e + t && ((B.style.left = e + n + t - 20 + 'px'), !0)
          })()
            ? (N.value = !1)
            : (B.style.left = e.pageX - os + 'px')
      }
    let Q, Z
    const J = (e) => {
        for (let t = 0; t < e.length; t++) if (e[t].identifier === Z.identifier) return e[t]
        return null
      },
      ee = (e) => {
        if (o.value) {
          o.value = !1
          ce().removeChild(B)
        }
        ;(X.value = e),
          (z = null),
          (Z = null),
          (Q = null),
          pe(),
          (s.value = null),
          (u.value = null),
          (_.value.style.opacity = '0'),
          V.forEach((e) => e()),
          (V.length = 0),
          pi.cancel(T)
      },
      te = (e) => {
        e.cancelable && e.preventDefault()
      },
      ne = (e) => {
        const t = J(e.touches)
        t && q(t, Z)
      },
      oe = (e) => {
        let t = J(e.touches)
        t || (t = Q), ee(t)
      },
      le = (e) => e.preventDefault(),
      re = (e) => {
        q(e, z)
      },
      ae = (e) => {
        ee(e)
      },
      ie = () => {
        var n
        let l =
          '<svg viewBox="0 0 512 512" focusable="false" data-icon="stop" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M464 208L352 96L240 208"></path><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M352 113.13V416"></path><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M48 304l112 112l112-112"></path><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M160 398V96"></path></svg>'
        if (G.value === as) l = es
        return P.rowDragGhost
          ? 'preTargetInfo' in ue &&
              P.rowDragGhost({
                record: g($.value),
                preTargetInfo: ue.preTargetInfo,
                nextTargetInfo: ue.nextTargetInfo,
                column: e.column,
                icon: A('span', { class: `${a.value}-drag-ghost-image-icon`, innerHTML: l }, null),
                allowed: N.value,
                dragging: o.value,
                event: X.value
              })
          : [
              A('span', { class: `${a.value}-drag-ghost-image-icon`, innerHTML: l }, null),
              A(
                'span',
                { class: `${a.value}-drag-ghost-image-label`, style: { maxWidth: `${W}px` } },
                [null === (n = t.label) || void 0 === n ? void 0 : n.call(t)]
              )
            ]
      },
      se = () => {
        U || ((U = A(ie)), j(U, B))
      }
    d(
      [a],
      () => {
        B.className = `${a.value}-drag-ghost-image`
      },
      { immediate: !0 }
    )
    const ue = c({}),
      ce = () => document.fullscreenElement || document.body
    d([o, H, N], () => {
      pi.cancel(T),
        (T = pi(() => {
          if ((o.value && !N.value && (G.value = as), o.value && N.value)) {
            const t = (() => {
              const { top: e } = r.value.getBoundingClientRect()
              return H.value - e >= 0 ? ts : 'up'
            })()
            G.value = t === ts ? rs : 'ICON_TYPE_UP'
            const n = []
            for (const t of i.get(e.columnKey).values()) {
              const { y: e } = t.getBoundingClientRect(),
                o = +t.getAttribute('data-scroll-top'),
                l = +t.getAttribute('data-height'),
                r = t.getAttribute('data-row-key-type')
              let a = t.getAttribute('data-row-key')
              ;(a = 'number' === r ? +a : a),
                n.push({
                  y: e,
                  top: o,
                  height: l,
                  rowKey: a,
                  record: g(a),
                  indexs: w(a),
                  centerY: e + l / 2
                })
            }
            n.sort((e, t) => e.centerY - t.centerY)
            let o = n[n.length - 1] || null,
              l = null
            const a = H.value
            for (let e = 0, t = n.length; e < t; e++) {
              const t = n[e],
                { centerY: r } = t
              if (a <= r) {
                ;(o = n[e - 1] || null), (l = t)
                break
              }
            }
            const s = {
              record: g($.value),
              top: O.value,
              height: I.value,
              dir: t,
              rowKey: $.value,
              event: X.value,
              column: e.column,
              preTargetInfo: o,
              nextTargetInfo: l,
              insertToRowKey: void 0
            }
            Object.assign(ue, s),
              (() => {
                const { preTargetInfo: e, nextTargetInfo: t } = ue
                if (y($.value, null == e ? void 0 : e.rowKey) || !N.value)
                  return (_.value.style.opacity = '0'), void (u.value = null)
                let n = null
                const o = e ? e.indexs.slice(0, -1) : []
                let l = o.length ? b(o.join('-')) : null
                if (t) {
                  const { y: e, centerY: o, record: l, rowKey: r } = t
                  l[x.value] && H.value > e + ls && H.value < o && (n = r)
                }
                if (e && null === n)
                  if (
                    (t &&
                      !y(e.rowKey, t.rowKey) &&
                      ((r = t.indexs),
                      (a = e.indexs),
                      r.slice(0, -1).join('-') !== a.slice(0, -1).join('-'))) ||
                    !t
                  ) {
                    const { centerY: r, height: a, y: i } = e
                    if (H.value < r + a / 4) n = o.length ? b(o.join('-')) : null
                    else if (H.value < i + a && (!t || t.indexs.length < e.indexs.length)) {
                      const e = o.slice(0, -1)
                      ;(n = e.length ? b(e.join('-')) : null), (l = n)
                    } else l = null
                  } else y(e.rowKey, t.rowKey) && (n = e.rowKey)
                var r, a
                n === $.value && (n = null),
                  n !== (null == t ? void 0 : t.rowKey)
                    ? ((_.value.style.opacity = '1'),
                      (_.value.style.top = `${e ? e.top + e.height : 0}px`),
                      (_.value.style.width = `${m.value}px`),
                      !t && e
                        ? (_.value.style.top = e.top + e.height - _.value.offsetHeight + 'px')
                        : e || (_.value.style.top = `${e ? e.top + e.height + 1 : 0}px`))
                    : (_.value.style.opacity = '0'),
                  (ue.insertToRowKey = null != n ? n : l),
                  (u.value = ue.insertToRowKey)
              })()
          } else _.value.style.opacity = '0'
        }))
    })
    const { check: de, ensureCleared: pe } = is({
      getScrollContainer: () => K.value,
      scrollAxis: 'y',
      getVerticalPosition: () => C.value,
      setVerticalPosition: (e) => {
        f(e)
      },
      getHorizontalPosition: () => S.value,
      setHorizontalPosition: (e) => f({ left: e }),
      showVerticalScrollbar: E,
      showHorizontalScrollbar: k
    })
    d(o, () => {
      !o.value && N.value && p(Object.assign({}, ue, { event: X.value }))
    })
    const ve = v(() => ({
      [`${a.value}-drag-handle`]: !0,
      [`${a.value}-drag-handle-disabled`]: e.disabled,
      [`${a.value}-drag-dragging`]: o.value
    }))
    return {
      dragIcon:
        '\n<svg viewBox="64 64 896 896" focusable="false" data-icon="holder" width="1em" height="1em" fill="currentColor" aria-hidden="true">\n  <path d="M300 276.5a56 56 0 1056-97 56 56 0 00-56 97zm0 284a56 56 0 1056-97 56 56 0 00-56 97zM640 228a56 56 0 10112 0 56 56 0 00-112 0zm0 284a56 56 0 10112 0 56 56 0 00-112 0zM300 844.5a56 56 0 1056-97 56 56 0 00-56 97zM640 796a56 56 0 10112 0 56 56 0 00-112 0z"></path>\n</svg>\n',
      dragging: o,
      className: ve,
      spanRef: r,
      top: O,
      height: I,
      rowKey: $,
      rowKeyType: v(() => typeof $.value),
      onMousedown: (t) => {
        if ((t.preventDefault(), e.disabled)) return
        ;(o.value = !1), (z = t), (L = K.value.getBoundingClientRect())
        const n = document
        Y([
          { target: n, type: 'mousemove', listener: re },
          { target: n, type: 'mouseup', listener: ae },
          { target: n, type: 'contextmenu', listener: le }
        ])
      },
      onTouchStart: (t) => {
        if (e.disabled) return
        o.value = !1
        const n = t.touches[0]
        ;(Q = n), (Z = n), (L = K.value.getBoundingClientRect())
        const l = r.value,
          a = [
            { target: document, type: 'touchmove', listener: te, options: { passive: !1 } },
            { target: l, type: 'touchmove', listener: ne, options: { passive: !0 } },
            { target: l, type: 'touchend', listener: oe, options: { passive: !0 } },
            { target: l, type: 'touchcancel', listener: oe, options: { passive: !0 } }
          ]
        Y(a)
      }
    }
  }
})
const us = [
  'aria-grabbed',
  'data-scroll-top',
  'data-height',
  'data-row-key',
  'data-row-key-type',
  'innerHTML'
]
;(ss.render = function (e, t, n, o, l, r) {
  return (
    m(),
    y(
      'span',
      {
        ref: 'spanRef',
        class: g(e.className),
        'aria-grabbed': e.dragging,
        'aria-hidden': 'true',
        'data-scroll-top': e.top,
        'data-height': e.height,
        'data-row-key': e.rowKey,
        'data-row-key-type': e.rowKeyType,
        unselectable: 'on',
        onMousedown: t[0] || (t[0] = P((...t) => e.onMousedown && e.onMousedown(...t), ['stop'])),
        onTouchstartPassive: t[1] || (t[1] = (...t) => e.onTouchStart && e.onTouchStart(...t)),
        innerHTML: e.dragIcon
      },
      null,
      42,
      us
    )
  )
}),
  (ss.__file = 'src/components/Drag/RowHandler.vue')
var cs = e({
  __name: 'BodyCellTooltip',
  props: {
    prefixCls: String,
    tooltipProps: { type: Object, default: () => ({}) },
    getPopupContainer: Function,
    open: Boolean,
    onCellLeave: Function,
    align: Object,
    shouldOpen: { type: [Function, Boolean] },
    allowEnter: { type: Boolean, default: !0 }
  },
  emits: ['cellLeave', 'cellEnter'],
  setup(e) {
    const t = me(),
      n = h(),
      o = () => n.value || document.body,
      l = e,
      r = v(() => {
        const e = Math.min(250, t.bodyMaxWidth.value)
        return Object.assign(
          l.allowEnter ? { maxWidth: `${e}px` } : { pointerEvents: 'none', maxWidth: `${e}px` },
          l.tooltipProps.overlayStyle
        )
      }),
      i = v(() =>
        Ni([
          l.tooltipProps.overlayClass,
          {
            [`${l.prefixCls}-tooltip`]: !0,
            [`${l.prefixCls}-tooltip-hide-arrow`]: !1 === l.tooltipProps.showArrow
          }
        ])
      ),
      s = v(() => ({ offset: [0, 13] })),
      u = H(),
      c = h(!1),
      p = (e) => {
        const t = document.createRange()
        t.setStart(e, 0), t.setEnd(e, e.childNodes.length)
        let n = t.getBoundingClientRect().width,
          o = t.getBoundingClientRect().height
        n - Math.floor(n) < 0.001 && (n = Math.floor(n))
        o - Math.floor(o) < 0.001 && (o = Math.floor(o))
        const {
            pLeft: l,
            pRight: r,
            pTop: a,
            pBottom: i
          } = ((e) => {
            const t = window.getComputedStyle(e, null)
            return {
              pLeft: Number.parseInt(t.paddingLeft, 10) || 0,
              pRight: Number.parseInt(t.paddingRight, 10) || 0,
              pTop: Number.parseInt(t.paddingTop, 10) || 0,
              pBottom: Number.parseInt(t.paddingBottom, 10) || 0
            }
          })(e),
          s = l + r,
          u = a + i,
          c = e.getBoundingClientRect()
        return n + s > c.width || o + u > c.height || e.scrollWidth > e.offsetWidth
      }
    d(
      () => l.open,
      (e) => {
        e
          ? 'function' == typeof l.shouldOpen
            ? T(() => {
                const e = ((e) => {
                  var t
                  let n =
                    (null === (t = null == e ? void 0 : e.vnode) || void 0 === t ? void 0 : t.el) ||
                    (e && (e.$el || e))
                  for (; n && !n.tagName; ) n = n.nextSibling
                  return n
                })(u)
                if (e) {
                  const t = e.parentElement.querySelectorAll('[data-cell-content]')[0],
                    n = t && p(t)
                  c.value = l.shouldOpen(n)
                }
              })
            : (c.value = l.shouldOpen)
          : (c.value = !1)
      },
      { immediate: !0, flush: 'post' }
    )
    const f = h()
    return (
      d(
        [t.scrollLeft, t.scrollTop],
        () => {
          var e
          ;(null === (e = f.value) || void 0 === e ? void 0 : e.forcePopupAlign) &&
            f.value.forcePopupAlign()
        },
        { flush: 'post' }
      ),
      (t, l) => (
        m(),
        y(
          a,
          null,
          [
            c.value
              ? (m(),
                K(
                  E(ee),
                  D(
                    {
                      key: 0,
                      ref_key: 'tooltipRef',
                      ref: f,
                      'get-popup-container': o,
                      align: s.value
                    },
                    e.tooltipProps,
                    { open: e.open, 'overlay-style': r.value, 'overlay-class-name': i.value }
                  ),
                  {
                    title: F(() => [b(t.$slots, 'title')]),
                    default: F(() => [b(t.$slots, 'default')]),
                    _: 3
                  },
                  16,
                  ['align', 'open', 'overlay-style', 'overlay-class-name']
                ))
              : b(t.$slots, 'default', { key: 1 }),
            (m(),
            K(
              B,
              { to: e.getPopupContainer() },
              [
                x(
                  'div',
                  {
                    ref_key: 'tooltipContainer',
                    ref: n,
                    onMouseleave: l[0] || (l[0] = (e) => t.$emit('cellLeave')),
                    onMouseenter: l[1] || (l[1] = (e) => t.$emit('cellEnter'))
                  },
                  null,
                  544
                )
              ],
              8,
              ['to']
            ))
          ],
          64
        )
      )
    )
  }
})
cs.__file = 'src/components/Body/BodyCellTooltip.vue'
const ds = {
  MAC_ENTER: 3,
  BACKSPACE: 8,
  TAB: 9,
  NUM_CENTER: 12,
  ENTER: 13,
  SHIFT: 16,
  CTRL: 17,
  ALT: 18,
  PAUSE: 19,
  CAPS_LOCK: 20,
  ESC: 27,
  SPACE: 32,
  PAGE_UP: 33,
  PAGE_DOWN: 34,
  END: 35,
  HOME: 36,
  LEFT: 37,
  UP: 38,
  RIGHT: 39,
  DOWN: 40,
  PRINT_SCREEN: 44,
  INSERT: 45,
  DELETE: 46,
  ZERO: 48,
  ONE: 49,
  TWO: 50,
  THREE: 51,
  FOUR: 52,
  FIVE: 53,
  SIX: 54,
  SEVEN: 55,
  EIGHT: 56,
  NINE: 57,
  QUESTION_MARK: 63,
  A: 65,
  B: 66,
  C: 67,
  D: 68,
  E: 69,
  F: 70,
  G: 71,
  H: 72,
  I: 73,
  J: 74,
  K: 75,
  L: 76,
  M: 77,
  N: 78,
  O: 79,
  P: 80,
  Q: 81,
  R: 82,
  S: 83,
  T: 84,
  U: 85,
  V: 86,
  W: 87,
  X: 88,
  Y: 89,
  Z: 90,
  META: 91,
  WIN_KEY_RIGHT: 92,
  CONTEXT_MENU: 93,
  NUM_ZERO: 96,
  NUM_ONE: 97,
  NUM_TWO: 98,
  NUM_THREE: 99,
  NUM_FOUR: 100,
  NUM_FIVE: 101,
  NUM_SIX: 102,
  NUM_SEVEN: 103,
  NUM_EIGHT: 104,
  NUM_NINE: 105,
  NUM_MULTIPLY: 106,
  NUM_PLUS: 107,
  NUM_MINUS: 109,
  NUM_PERIOD: 110,
  NUM_DIVISION: 111,
  F1: 112,
  F2: 113,
  F3: 114,
  F4: 115,
  F5: 116,
  F6: 117,
  F7: 118,
  F8: 119,
  F9: 120,
  F10: 121,
  F11: 122,
  F12: 123,
  NUMLOCK: 144,
  SEMICOLON: 186,
  DASH: 189,
  EQUALS: 187,
  COMMA: 188,
  PERIOD: 190,
  SLASH: 191,
  APOSTROPHE: 192,
  SINGLE_QUOTE: 222,
  OPEN_SQUARE_BRACKET: 219,
  BACKSLASH: 220,
  CLOSE_SQUARE_BRACKET: 221,
  WIN_KEY: 224,
  MAC_FF_META: 224,
  WIN_IME: 229,
  isTextModifyingKeyEvent: function (e) {
    const { keyCode: t } = e
    if ((e.altKey && !e.ctrlKey) || e.metaKey || (t >= ds.F1 && t <= ds.F12)) return !1
    switch (t) {
      case ds.ALT:
      case ds.CAPS_LOCK:
      case ds.CONTEXT_MENU:
      case ds.CTRL:
      case ds.DOWN:
      case ds.END:
      case ds.ESC:
      case ds.HOME:
      case ds.INSERT:
      case ds.LEFT:
      case ds.MAC_FF_META:
      case ds.META:
      case ds.NUMLOCK:
      case ds.NUM_CENTER:
      case ds.PAGE_DOWN:
      case ds.PAGE_UP:
      case ds.PAUSE:
      case ds.PRINT_SCREEN:
      case ds.RIGHT:
      case ds.SHIFT:
      case ds.UP:
      case ds.WIN_KEY:
      case ds.WIN_KEY_RIGHT:
        return !1
      default:
        return !0
    }
  },
  isCharacterKey: function (e) {
    if (e >= ds.ZERO && e <= ds.NINE) return !0
    if (e >= ds.NUM_ZERO && e <= ds.NUM_MULTIPLY) return !0
    if (e >= ds.A && e <= ds.Z) return !0
    if (-1 !== window.navigator.userAgent.indexOf('WebKit') && 0 === e) return !0
    switch (e) {
      case ds.SPACE:
      case ds.QUESTION_MARK:
      case ds.NUM_PLUS:
      case ds.NUM_MINUS:
      case ds.NUM_PERIOD:
      case ds.NUM_DIVISION:
      case ds.SEMICOLON:
      case ds.DASH:
      case ds.EQUALS:
      case ds.COMMA:
      case ds.PERIOD:
      case ds.SLASH:
      case ds.APOSTROPHE:
      case ds.SINGLE_QUOTE:
      case ds.OPEN_SQUARE_BRACKET:
      case ds.BACKSLASH:
      case ds.CLOSE_SQUARE_BRACKET:
        return !0
      default:
        return !1
    }
  }
}
var ps = e({
  inheritAttrs: !1,
  props: {
    prefixCls: { type: String },
    recordIndexs: { type: Array },
    rowKey: { type: [Number, String] },
    column: { type: Object, default: () => ({}) },
    record: { type: Object, default: () => ({}) },
    value: { validator: () => !0 },
    customEditable: { type: Boolean, default: !1 },
    multiple: { type: Boolean, default: !1 },
    autoHeight: { type: Boolean, default: !1 },
    cellKey: { type: String },
    getPopupContainer: Function,
    onCloseEditor: Function,
    onKeydown: Function
  },
  emits: ['closeEditor', 'keydown'],
  setup(e, { expose: t, emit: o }) {
    var l, r, a
    const i = qi(),
      s =
        null !==
          (a =
            null === (r = null === (l = e.column) || void 0 === l ? void 0 : l.valueGetter) ||
            void 0 === r
              ? void 0
              : r.call(l, {
                  value: e.value,
                  record: e.record,
                  column: e.column,
                  recordIndexs: e.recordIndexs
                })) && void 0 !== a
          ? a
          : e.value,
      u = h(s),
      c = n(null),
      d = me()
    M(() => {
      T(() => {
        var t, n, o, l
        c.value &&
          !e.multiple &&
          (null === (n = (t = c.value).focus) || void 0 === n || n.call(t),
          null === (l = (o = c.value).select) || void 0 === l || l.call(o))
      })
    }),
      t({ value: u, inputRef: c })
    const p = (t, n) => {
        e.column.valueChange &&
          e.column.valueChange(t, {
            column: e.column,
            record: e.record,
            recordIndexs: e.recordIndexs,
            newValue: n,
            oldValue: s
          })
      },
      f = v(() => d.props.childrenColumnName || 'children'),
      m = () => {
        const t = e.recordIndexs
        let n = d.props.dataSource || [],
          l = {}
        t.forEach((e) => {
          ;(l = n[e]), (n = l[f.value] || [])
        })
        const r = e.column.valueParser
            ? e.column.valueParser({
                column: e.column,
                record: l,
                recordIndexs: t,
                newValue: u.value,
                oldValue: s
              })
            : u.value,
          a = e.column.valueSetter
        if (a) {
          const n = a({
            column: e.column,
            record: l,
            recordIndexs: t,
            newValue: u.value,
            oldValue: s
          })
          if (je(n))
            return void n
              .then((e) => {
                e && o('closeEditor')
              })
              .catch(() => {})
          n && o('closeEditor')
        } else
          We(
            void 0 !== e.column.dataIndex || null !== e.column.dataIndex,
            'Editable',
            'If not have column dataIndex, you should to set valueSetter for editable columns, otherwise the value cannot be modified.'
          ),
            (function (e, t, n) {
              if (!t && 'number' != typeof t) return e
              const o = Ke(t)
              let l = e
              for (let e = 0; e < o.length; e += 1) {
                const t = o[e]
                if (e === o.length - 1) return void (l[t] = n)
                l = l[t]
              }
            })(l, e.column.dataIndex, r),
            o('closeEditor')
      }
    let y = !1
    const g = () => {
      o('closeEditor')
    }
    return {
      modelValue: u,
      inputRef: c,
      handleInput: (e) => {
        p(e, e.target.value)
      },
      handleKeyDown: (e) => {
        const { which: t } = e
        t === ds.ENTER ? m() : t === ds.ESC && ((y = !0), o('closeEditor')), o('keydown', e)
      },
      handleBlur: () => {
        y || e.multiple || m()
      },
      tableSlots: i,
      save: m,
      closeEditor: g,
      getCustomEditorProps: () => ({
        modelValue: u,
        save: m,
        onInput: p,
        closeEditor: g,
        column: e.column.originColumn,
        editorRef: c,
        getPopupContainer: e.getPopupContainer,
        record: e.record,
        recordIndexs: e.recordIndexs
      })
    }
  }
})
const vs = ['data-cell-auto']
;(ps.render = function (e, t, n, o, l, r) {
  return (
    m(),
    y(
      'div',
      { class: g(`${e.prefixCls}-cell-edit-inner`), 'data-cell-auto': e.autoHeight },
      [
        e.customEditable
          ? (m(),
            y(
              a,
              { key: 0 },
              [
                e.tableSlots.cellEditor
                  ? (m(),
                    K(
                      I(e.tableSlots.cellEditor),
                      N(D({ key: 0 }, e.getCustomEditorProps())),
                      null,
                      16
                    ))
                  : C('v-if', !0)
              ],
              64
            ))
          : _(
              (m(),
              y(
                'input',
                {
                  key: 1,
                  ref: 'inputRef',
                  'onUpdate:modelValue': t[0] || (t[0] = (t) => (e.modelValue = t)),
                  class: g(`${e.prefixCls}-cell-edit-input`),
                  type: 'text',
                  onInput: t[1] || (t[1] = (t) => e.handleInput(t)),
                  onKeydown: t[2] || (t[2] = (...t) => e.handleKeyDown && e.handleKeyDown(...t)),
                  onBlur: t[3] || (t[3] = (...t) => e.handleBlur && e.handleBlur(...t))
                },
                null,
                34
              )),
              [[z, e.modelValue]]
            )
      ],
      10,
      vs
    )
  )
}),
  (ps.__file = 'src/components/Body/EditInput.vue')
const fs = {
    prefixCls: String,
    rowIndex: { type: Number, required: !0 },
    flattenRowIndex: { type: Number, required: !0 },
    rowKey: { type: [Number, String] },
    column: { type: Object, default: () => ({}) },
    item: { type: Object, default: () => ({}) },
    wrapText: { type: Boolean, default: !1 },
    type: { type: String },
    height: { tyoe: Number, default: void 0 },
    hasAppendNode: Boolean,
    resizeObserver: { type: Object },
    calMaxHeight: Function,
    tooltipOpen: Boolean,
    getPopupContainer: Function,
    onCellLeave: Function,
    onCellEnter: Function,
    editCellKeys: Array,
    onOpenEditor: Function,
    onCloseEditor: Function,
    onMousedown: Function,
    onMousemove: Function,
    onKeydown: Function,
    onClick: Function,
    cellClass: String
  },
  hs = (e, { slots: t, emit: n }) => {
    var o, l, r, a, i, s
    const u = qi(),
      c = me(),
      { onBodyCellContextmenu: d } = Yi(),
      p = Je(),
      { oldValuesMap: v } = Ui(),
      {
        prefixCls: f,
        column: h,
        wrapText: m,
        rowKey: y,
        item: g,
        rowIndex: w,
        hasAppendNode: x,
        tooltipOpen: b,
        editCellKeys: C
      } = e,
      S = h.columnKey,
      R =
        'function' == typeof h.rowDrag
          ? h.rowDrag({ record: g, column: h.originColumn })
          : !!h.rowDrag,
      E = h.rowDrag,
      k = c.sorterStates.value.find(({ key: e }) => e === S),
      K = k ? k.sortOrder : null,
      I = { columnKey: S, sorterState: k, sorterOrder: K },
      O = `${e.rowKey} ${S}`,
      $ = h.dataIndex ? Ie(g, h.dataIndex) : void 0,
      P = c.getIndexsByKey(y),
      T =
        'function' == typeof h.editable &&
        h.editable({ record: g, column: h.originColumn, recordIndexs: P, value: $ }),
      M = 'cellEditorSlot' === h.editable || 'cellEditorSlot' === T,
      j = (M && !!u.cellEditor) || !0 === h.editable || !!T,
      H = (null == C ? void 0 : C.includes(O)) && j
    let { editableTrigger: F = ['dblClick'] } = h
    F = Array.isArray(F) ? F : [F]
    const B = { [`${f}-cell-inner`]: !0 },
      N = {
        [`${f}-cell-content`]: !0,
        [`${f}-cell-wrap-text`]: void 0 === h.wrapText ? m : h.wrapText,
        [`${f}-cell-text-ellipsis`]: h.ellipsis
      },
      z = (null === (o = c.allCellProps.value[y]) || void 0 === o ? void 0 : o[h.columnKey]) || {},
      L = z.props || {},
      W = L.rowSpan,
      V = { rowIndex: e.flattenRowIndex, rowPinned: null, column: h },
      U = {
        [`${f}-cell`]: !0,
        [`${f}-body-cell`]: !0,
        [`${f}-cell-multi`]: W > 1,
        [`${f}-cell-hidden`]: 0 === W,
        [`${f}-column-sort`]: I.sorterOrder,
        [`${f}-with-append`]: x,
        [`${f}-cell-inline-edit`]: H,
        [e.cellClass]: !0
      },
      G = () => {
        var t, o, l, r, a, i, s, u
        if (!j || H) return
        const d =
            null !==
              (l =
                null === (o = null === (t = e.column) || void 0 === t ? void 0 : t.valueGetter) ||
                void 0 === o
                  ? void 0
                  : o.call(t, { value: $, record: g, column: h, recordIndexs: P })) && void 0 !== l
              ? l
              : $,
          p =
            null ===
              (i =
                null === (a = (r = c.props).onBeforeOpenEditor) || void 0 === a
                  ? void 0
                  : a.call(r, X)) ||
            void 0 === i ||
            i
        je(p)
          ? p.then((e) => {
              var t, o
              e &&
                (n('openEditor', O, { [O]: d }),
                null === (o = (t = c.props).onOpenEditor) || void 0 === o || o.call(t, X))
            })
          : !1 !== p &&
            (n('openEditor', O, { [O]: d }),
            null === (u = (s = c.props).onOpenEditor) || void 0 === u || u.call(s, X))
      },
      Y = () => {
        var e, t, o, l, r
        const a =
          null ===
            (o =
              null === (t = (e = c.props).onBeforeCloseEditor) || void 0 === t
                ? void 0
                : t.call(e, { ...X, oldValue: v.value[O] })) ||
          void 0 === o ||
          o
        je(a)
          ? a.then((e) => {
              var t, o
              e &&
                (n('closeEditor', O),
                null === (o = (t = c.props).onCloseEditor) ||
                  void 0 === o ||
                  o.call(t, { ...X, oldValue: v.value[O] }))
            })
          : !1 !== a &&
            (n('closeEditor', O),
            null === (r = (l = c.props).onCloseEditor) ||
              void 0 === r ||
              r.call(l, { ...X, oldValue: v.value[O] }))
      },
      X = {
        record: g,
        column: h.originColumn,
        text: $,
        value: $,
        index: w,
        recordIndexs: c.getIndexsByKey(y),
        key: O,
        openEditor: G,
        closeEditor: Y
      }
    let q = (P && (null === (l = u.bodyCell) || void 0 === l ? void 0 : l.call(u, X))) || []
    if (!Ae(q)) {
      const e = null !== (r = z.children) && void 0 !== r ? r : $
      q = [
        ('object' == typeof e &&
          ((Q = e),
          Array.isArray(Q) && 1 === Q.length && (Q = Q[0]),
          Q && Q.__v_isVNode && 'symbol' != typeof Q.type)) ||
        'object' != typeof e
          ? e
          : null
      ]
    }
    var Q
    const Z = { resizeObserver: e.resizeObserver, calMaxHeight: e.calMaxHeight },
      J = h.tooltip,
      ee = 1 === W && h.autoHeight,
      te = !h.showTitle || ('string' != typeof $ && 'number' != typeof $) ? void 0 : $,
      ne = J && b,
      oe = c.props.ignoreCellKey ? {} : { key: O },
      le = { ...h.tooltip }
    let re = A(
      'div',
      {
        class: B,
        style: (null === (a = L.style) || void 0 === a ? void 0 : a.height)
          ? ''
          : `height: ${e.height}px`
      },
      [
        A(
          'div',
          D(
            {
              'data-cell-content': !0,
              'data-cell-auto': ee,
              class: N,
              style: `text-align: ${h.align}`,
              title: te
            },
            oe
          ),
          [x ? (null === (i = t.appendNode) || void 0 === i ? void 0 : i.call(t)) : null, q]
        )
      ]
    )
    const ae = () => {
        n('cellLeave')
      },
      ie = () => {
        n('cellEnter', y, h.columnKey, c.draggingRowKey.value)
      }
    re = ee ? _(re, [[Wi, Z]]) : re
    let se = ne,
      ue = null
    ne &&
      (le.title && ((le.title = le.title(X)), (se = !(!le.title && 0 !== le.title))),
      (ue = A(
        cs,
        {
          getPopupContainer: e.getPopupContainer,
          align: { offset: [0, 13] },
          tooltipProps: le,
          open: se,
          prefixCls: f,
          allowEnter: null === (s = le.allowEnter) || void 0 === s || s,
          shouldOpen:
            !le.shouldOpen ||
            ((e) => {
              var t
              return null === (t = le.shouldOpen(e, X)) || void 0 === t || t
            }),
          onCellLeave: ae,
          onCellEnter: ie
        },
        {
          default: () => [
            A(
              'div',
              {
                style:
                  'position: absolute; top:0; bottom: 0; left: 0; right: 0; pointer-events: none; z-index: -999; opacity: 0;'
              },
              null
            )
          ],
          title: () => {
            var e
            return null === (e = u.tooltipTitle) || void 0 === e ? void 0 : e.call(u, X)
          }
        }
      )))
    const ce = () => {
        F.includes('dblClick') && G()
      },
      de = H
        ? A(
            ps,
            {
              prefixCls: f,
              recordIndexs: P,
              rowKey: y,
              cellKey: O,
              column: h,
              record: g,
              onCloseEditor: Y,
              value: $,
              customEditable: M,
              getPopupContainer: e.getPopupContainer,
              multiple: C.length > 1,
              autoHeight: ee
            },
            null
          )
        : null
    return A(
      'div',
      D(L, {
        onMouseleave: ae,
        onMouseenter: ie,
        tabindex: '-1',
        role: 'cell',
        'data-column-key': S,
        class: U,
        onContextmenu: (t) => {
          ;(c.props.hasContextmenuPopup || c.props.rangeSelection) && 0 === t.button && t.ctrlKey
            ? t.preventDefault()
            : (d(t, X, e.type), F.includes('contextmenu') && G())
        },
        onDblclick: ce,
        onClick: (e) => {
          var t, o
          if ((null === (o = (t = c.props).onCellClick) || void 0 === o || o.call(t, e, X), De()))
            return ce(), void e.preventDefault()
          n('click', e, V), F.includes('click') && G()
        },
        onMousedown: (e) => {
          n('mousedown', e, V)
        },
        onMousemove: (e) => {
          n('mousemove', e, V)
        },
        onKeydown: (e) => {
          n('keydown', e, { cellPosition: V, isEditing: H })
        },
        'data-level': p,
        'aria-selected': 'true'
      }),
      [
        E
          ? A(ss, { disabled: !R, columnKey: S, column: h.originColumn }, { label: () => q })
          : null,
        re,
        ue,
        ee && de
          ? A(
              'label',
              { class: `${f}-cell-edit-wrapper`, onMousedown: (e) => e.stopPropagation() },
              [_(de, [[Wi, Z]])]
            )
          : de
            ? A(
                'label',
                { class: `${f}-cell-edit-wrapper`, onMousedown: (e) => e.stopPropagation() },
                [de]
              )
            : null
      ]
    )
  }
hs.props = fs
var ms = hs
const ys = (e, { slots: t = {} }) => {
  var n
  return null === (n = t.default) || void 0 === n ? void 0 : n.call(t)
}
;(ys.displayName = 'RenderSlot'), (ys.inheritAttrs = !1)
const gs = (e, { slots: t = {} }) => {
  var n, o, l
  return 'function' == typeof e.vnode
    ? (null === (n = e.vnode) || void 0 === n ? void 0 : n.call(e, e.props || {})) ||
        (null === (o = t.default) || void 0 === o ? void 0 : o.call(t))
    : e.vnode || (null === (l = t.default) || void 0 === l ? void 0 : l.call(t))
}
;(gs.props = ['vnode']), (gs.displayName = 'RenderVNode')
var ws = e({
  name: 'STableExpandedRow',
  directives: { cellResize: Wi },
  components: { RenderVNode: gs },
  props: {
    prefixCls: String,
    rowKey: { type: [Number, String] },
    item: { type: Object, default: () => ({}) },
    rowIndex: Number,
    resizeObserver: { type: Object },
    calMaxHeight: Function
  },
  setup(e) {
    const t = h(),
      n = qi(),
      o = me(),
      l = v(() => void 0 === o.rowHeights.value[e.rowKey]),
      r = Ve(() => {
        var t
        return (
          (null === (t = o.allCellProps.value[e.rowKey]) || void 0 === t ? void 0 : t[yi]) || {}
        )
      }),
      { onBodyCellContextmenu: a } = Yi(),
      i = v(() => {
        const { prefixCls: t } = e
        return { [`${t}-cell`]: !0 }
      }),
      s = v(() => {
        const { prefixCls: t } = e
        return { [`${t}-cell-inner`]: !0 }
      }),
      u = v(() => {
        var e, t
        return {
          ...r.value.props,
          style: {
            ...(null === (t = null === (e = r.value) || void 0 === e ? void 0 : e.props) ||
            void 0 === t
              ? void 0
              : t.style),
            minWidth: '100%'
          }
        }
      }),
      c = v(() => {
        var t, n
        return null === (n = (t = o.props).expandedRowRender) || void 0 === n
          ? void 0
          : n.call(t, { record: e.item, index: e.rowIndex, indent: 1, expanded: !0 })
      }),
      d = v(() =>
        l.value ? { resizeObserver: e.resizeObserver, calMaxHeight: e.calMaxHeight } : {}
      ),
      p = v(() => ({
        record: e.item,
        index: e.rowIndex,
        recordIndexs: o.getIndexsByKey(e.rowKey),
        key: e.rowKey,
        isExpand: !0
      }))
    return {
      cellClass: i,
      tableSlotsContext: n,
      mergedCellProps: u,
      cellInnerClass: s,
      cellInnerRef: t,
      expandContent: c,
      autoHeight: l,
      cellResizeBind: d,
      onBodyCellContextmenu: a,
      contextmenuProps: p
    }
  }
})
const xs = ['data-cell-auto']
;(ws.render = function (e, t, n, o, l, r) {
  const a = L('RenderVNode'),
    i = k('cellResize')
  return (
    m(),
    y(
      'div',
      D(e.mergedCellProps, {
        tabindex: '-1',
        role: 'cell',
        class: e.cellClass,
        onContextmenu:
          t[0] || (t[0] = (t) => e.onBodyCellContextmenu(t, e.contextmenuProps, 'left'))
      }),
      [
        _(
          (m(),
          y(
            'div',
            { ref: 'cellInnerRef', 'data-cell-auto': e.autoHeight, class: g(e.cellInnerClass) },
            [
              x(
                'div',
                { class: g(`${e.prefixCls}-cell-content`) },
                [(m(), K(a, { key: e.rowKey, vnode: e.expandContent }, null, 8, ['vnode']))],
                2
              )
            ],
            10,
            xs
          )),
          [[i, e.cellResizeBind]]
        )
      ],
      16
    )
  )
}),
  (ws.__file = 'src/components/Body/ExpandedRow.vue')
const bs = (e, { emit: t }) => {
  const {
      prefixCls: n,
      disabled: o,
      tabindex: l,
      id: r,
      style: a,
      class: i,
      checked: s,
      indeterminate: u,
      name: c,
      ariaLabel: d
    } = e,
    p =
      void 0 === d
        ? o
          ? 'This row is disabled selection'
          : `Press Space to toggle row selection (${s ? 'checked' : 'unchecked'})`
        : d
  return A(
    'label',
    {
      class: {
        [i]: !!i,
        [`${n}-checkbox`]: !0,
        [`${n}-checkbox-checked`]: s,
        [`${n}-checkbox-disabled`]: o,
        [`${n}-checkbox-indeterminate`]: u
      },
      style: a,
      tabindex: l,
      id: r
    },
    [
      A(
        'input',
        {
          class: `${n}-checkbox-input`,
          checked: s,
          disabled: o,
          type: 'checkbox',
          onClick: (e) => {
            ;(e.target.checked = s), t('change', e)
          },
          name: c,
          'aria-label': p
        },
        null
      ),
      A('span', { class: `${n}-checkbox-inner` }, null)
    ]
  )
}
;(bs.displayName = 'Checkbox'), (bs.props = Qr()), (bs.emits = ['change'])
var Cs = bs
const Ss = (e, { emit: t }) => {
  const {
      prefixCls: n,
      disabled: o,
      tabindex: l,
      id: r,
      style: a,
      class: i,
      checked: s,
      indeterminate: u,
      name: c,
      ariaLabel: d
    } = e,
    p =
      void 0 === d
        ? o
          ? 'This row is disabled selection'
          : `Press Space to toggle row selection (${s ? 'checked' : 'unchecked'})`
        : d
  return A(
    'span',
    {
      class: {
        [i]: !!i,
        [`${n}-radio`]: !0,
        [`${n}-radio-checked`]: s,
        [`${n}-radio-disabled`]: o,
        [`${n}-radio-indeterminate`]: u
      },
      style: a,
      tabindex: l,
      id: r
    },
    [
      A(
        'input',
        {
          class: `${n}-radio-input`,
          checked: s,
          disabled: o,
          type: 'radio',
          onClick: (e) => {
            ;(e.target.checked = s), t('change', e)
          },
          name: c,
          'aria-label': p
        },
        null
      ),
      A('span', { class: `${n}-radio-inner` }, null)
    ]
  )
}
;(Ss.displayName = 'Radio'), (Ss.props = Qr()), (Ss.emits = ['change'])
var Rs = Ss,
  Es = {
    icon: {
      tag: 'svg',
      attrs: { viewBox: '64 64 896 896', focusable: 'false' },
      children: [
        {
          tag: 'path',
          attrs: {
            d: 'M904 160H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8zm0 624H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8zm0-312H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8z'
          }
        }
      ]
    },
    name: 'menu',
    theme: 'outlined'
  },
  ks = 2,
  _s = 0.16,
  Ks = 0.05,
  Is = 0.05,
  Os = 0.15,
  $s = 5,
  Ps = 4,
  Ts = [
    { index: 7, opacity: 0.15 },
    { index: 6, opacity: 0.25 },
    { index: 5, opacity: 0.3 },
    { index: 5, opacity: 0.45 },
    { index: 5, opacity: 0.65 },
    { index: 5, opacity: 0.85 },
    { index: 4, opacity: 0.9 },
    { index: 3, opacity: 0.95 },
    { index: 2, opacity: 0.97 },
    { index: 1, opacity: 0.98 }
  ]
function Ms(e) {
  var t = rt(e.r, e.g, e.b)
  return { h: 360 * t.h, s: t.s, v: t.v }
}
function js(e) {
  var t = e.r,
    n = e.g,
    o = e.b
  return '#'.concat(at(t, n, o, !1))
}
function As(e, t, n) {
  var o
  return (
    (o =
      Math.round(e.h) >= 60 && Math.round(e.h) <= 240
        ? n
          ? Math.round(e.h) - ks * t
          : Math.round(e.h) + ks * t
        : n
          ? Math.round(e.h) + ks * t
          : Math.round(e.h) - ks * t) < 0
      ? (o += 360)
      : o >= 360 && (o -= 360),
    o
  )
}
function Hs(e, t, n) {
  return 0 === e.h && 0 === e.s
    ? e.s
    : ((o = n ? e.s - _s * t : t === Ps ? e.s + _s : e.s + Ks * t) > 1 && (o = 1),
      n && t === $s && o > 0.1 && (o = 0.1),
      o < 0.06 && (o = 0.06),
      Number(o.toFixed(2)))
  var o
}
function Ds(e, t, n) {
  var o
  return (o = n ? e.v + Is * t : e.v - Os * t) > 1 && (o = 1), Number(o.toFixed(2))
}
function Fs(e) {
  for (
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
      n = [],
      o = ct(e),
      l = $s;
    l > 0;
    l -= 1
  ) {
    var r = Ms(o),
      a = js(ct({ h: As(r, l, !0), s: Hs(r, l, !0), v: Ds(r, l, !0) }))
    n.push(a)
  }
  n.push(js(o))
  for (var i = 1; i <= Ps; i += 1) {
    var s = Ms(o),
      u = js(ct({ h: As(s, i), s: Hs(s, i), v: Ds(s, i) }))
    n.push(u)
  }
  return 'dark' === t.theme
    ? Ts.map(function (e) {
        var o,
          l,
          r,
          a = e.index,
          i = e.opacity
        return js(
          ((o = ct(t.backgroundColor || '#141414')),
          (l = ct(n[a])),
          (r = (100 * i) / 100),
          { r: (l.r - o.r) * r + o.r, g: (l.g - o.g) * r + o.g, b: (l.b - o.b) * r + o.b })
        )
      })
    : n
}
var Bs = {
    red: '#F5222D',
    volcano: '#FA541C',
    orange: '#FA8C16',
    gold: '#FAAD14',
    yellow: '#FADB14',
    lime: '#A0D911',
    green: '#52C41A',
    cyan: '#13C2C2',
    blue: '#1890FF',
    geekblue: '#2F54EB',
    purple: '#722ED1',
    magenta: '#EB2F96',
    grey: '#666666'
  },
  Ns = {},
  zs = {}
Object.keys(Bs).forEach(function (e) {
  ;(Ns[e] = Fs(Bs[e])),
    (Ns[e].primary = Ns[e][5]),
    (zs[e] = Fs(Bs[e], { theme: 'dark', backgroundColor: '#141414' })),
    (zs[e].primary = zs[e][5])
})
var Ls = [],
  Ws = []
function Vs(e, t) {
  if (((t = t || {}), void 0 === e))
    throw new Error(
      'insert-css: You need to provide a CSS string. Usage: insertCss(cssString[, options]).'
    )
  var n,
    o = !0 === t.prepend ? 'prepend' : 'append',
    l = void 0 !== t.container ? t.container : document.querySelector('head'),
    r = Ls.indexOf(l)
  return (
    -1 === r && ((r = Ls.push(l) - 1), (Ws[r] = {})),
    void 0 !== Ws[r] && void 0 !== Ws[r][o]
      ? (n = Ws[r][o])
      : ((n = Ws[r][o] =
          (function () {
            var e = document.createElement('style')
            return e.setAttribute('type', 'text/css'), e
          })()),
        'prepend' === o ? l.insertBefore(n, l.childNodes[0]) : l.appendChild(n)),
    65279 === e.charCodeAt(0) && (e = e.substr(1, e.length)),
    n.styleSheet ? (n.styleSheet.cssText += e) : (n.textContent += e),
    n
  )
}
function Us(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? Object(arguments[t]) : {},
      o = Object.keys(n)
    'function' == typeof Object.getOwnPropertySymbols &&
      (o = o.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable
        })
      )),
      o.forEach(function (t) {
        Gs(e, t, n[t])
      })
  }
  return e
}
function Gs(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  )
}
function Ys(e, t) {
  !(function (e, t) {
    'production' === process.env.NODE_ENV ||
      e ||
      void 0 === console ||
      console.error('Warning: '.concat(t))
  })(e, '[@ant-design/icons-vue] '.concat(t))
}
function Xs(e) {
  return (
    'object' == typeof e &&
    'string' == typeof e.name &&
    'string' == typeof e.theme &&
    ('object' == typeof e.icon || 'function' == typeof e.icon)
  )
}
function qs(e, t, n) {
  return W(
    e.tag,
    n ? Us({ key: t }, n, e.attrs) : Us({ key: t }, e.attrs),
    (e.children || []).map(function (n, o) {
      return qs(n, ''.concat(t, '-').concat(e.tag, '-').concat(o))
    })
  )
}
function Qs(e) {
  return Fs(e)[0]
}
function Zs(e) {
  return e ? (Array.isArray(e) ? e : [e]) : []
}
var Js = !1,
  eu = ['icon', 'primaryColor', 'secondaryColor']
function tu(e, t) {
  if (null == e) return {}
  var n,
    o,
    l = (function (e, t) {
      if (null == e) return {}
      var n,
        o,
        l = {},
        r = Object.keys(e)
      for (o = 0; o < r.length; o++) (n = r[o]), t.indexOf(n) >= 0 || (l[n] = e[n])
      return l
    })(e, t)
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e)
    for (o = 0; o < r.length; o++)
      (n = r[o]),
        t.indexOf(n) >= 0 || (Object.prototype.propertyIsEnumerable.call(e, n) && (l[n] = e[n]))
  }
  return l
}
function nu(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? Object(arguments[t]) : {},
      o = Object.keys(n)
    'function' == typeof Object.getOwnPropertySymbols &&
      (o = o.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable
        })
      )),
      o.forEach(function (t) {
        ou(e, t, n[t])
      })
  }
  return e
}
function ou(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  )
}
var lu = { primaryColor: '#333', secondaryColor: '#E6E6E6', calculated: !1 }
var ru = function (e, t) {
  var n = nu({}, e, t.attrs),
    o = n.icon,
    l = n.primaryColor,
    r = n.secondaryColor,
    a = tu(n, eu),
    i = lu
  if (
    (l && (i = { primaryColor: l, secondaryColor: r || Qs(l) }),
    (function () {
      var e =
        arguments.length > 0 && void 0 !== arguments[0]
          ? arguments[0]
          : '\n.anticon {\n  display: inline-block;\n  color: inherit;\n  font-style: normal;\n  line-height: 0;\n  text-align: center;\n  text-transform: none;\n  vertical-align: -0.125em;\n  text-rendering: optimizeLegibility;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n}\n\n.anticon > * {\n  line-height: 1;\n}\n\n.anticon svg {\n  display: inline-block;\n}\n\n.anticon::before {\n  display: none;\n}\n\n.anticon .anticon-icon {\n  display: block;\n}\n\n.anticon[tabindex] {\n  cursor: pointer;\n}\n\n.anticon-spin::before,\n.anticon-spin {\n  display: inline-block;\n  -webkit-animation: loadingCircle 1s infinite linear;\n  animation: loadingCircle 1s infinite linear;\n}\n\n@-webkit-keyframes loadingCircle {\n  100% {\n    -webkit-transform: rotate(360deg);\n    transform: rotate(360deg);\n  }\n}\n\n@keyframes loadingCircle {\n  100% {\n    -webkit-transform: rotate(360deg);\n    transform: rotate(360deg);\n  }\n}\n'
      T(function () {
        Js ||
          ('undefined' != typeof window &&
            window.document &&
            window.document.documentElement &&
            Vs(e, { prepend: !0 }),
          (Js = !0))
      })
    })(),
    Ys(Xs(o), 'icon should be icon definiton, but got '.concat(o)),
    !Xs(o))
  )
    return null
  var s = o
  return (
    s &&
      'function' == typeof s.icon &&
      (s = nu({}, s, { icon: s.icon(i.primaryColor, i.secondaryColor) })),
    qs(
      s.icon,
      'svg-'.concat(s.name),
      nu({}, a, {
        'data-icon': s.name,
        width: '1em',
        height: '1em',
        fill: 'currentColor',
        'aria-hidden': 'true'
      })
    )
  )
}
;(ru.props = { icon: Object, primaryColor: String, secondaryColor: String, focusable: String }),
  (ru.inheritAttrs = !1),
  (ru.displayName = 'IconBase'),
  (ru.getTwoToneColors = function () {
    return nu({}, lu)
  }),
  (ru.setTwoToneColors = function (e) {
    var t = e.primaryColor,
      n = e.secondaryColor
    ;(lu.primaryColor = t), (lu.secondaryColor = n || Qs(t)), (lu.calculated = !!n)
  })
var au = ru
function iu(e, t) {
  return (
    (function (e) {
      if (Array.isArray(e)) return e
    })(e) ||
    (function (e, t) {
      var n =
        null == e ? null : ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator']
      if (null == n) return
      var o,
        l,
        r = [],
        a = !0,
        i = !1
      try {
        for (
          n = n.call(e);
          !(a = (o = n.next()).done) && (r.push(o.value), !t || r.length !== t);
          a = !0
        );
      } catch (e) {
        ;(i = !0), (l = e)
      } finally {
        try {
          a || null == n.return || n.return()
        } finally {
          if (i) throw l
        }
      }
      return r
    })(e, t) ||
    (function (e, t) {
      if (!e) return
      if ('string' == typeof e) return su(e, t)
      var n = Object.prototype.toString.call(e).slice(8, -1)
      'Object' === n && e.constructor && (n = e.constructor.name)
      if ('Map' === n || 'Set' === n) return Array.from(e)
      if ('Arguments' === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return su(e, t)
    })(e, t) ||
    (function () {
      throw new TypeError(
        'Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
      )
    })()
  )
}
function su(e, t) {
  ;(null == t || t > e.length) && (t = e.length)
  for (var n = 0, o = new Array(t); n < t; n++) o[n] = e[n]
  return o
}
function uu(e) {
  var t = iu(Zs(e), 2),
    n = t[0],
    o = t[1]
  return au.setTwoToneColors({ primaryColor: n, secondaryColor: o })
}
var cu = ['class', 'icon', 'spin', 'rotate', 'tabindex', 'twoToneColor', 'onClick']
function du(e, t) {
  return (
    (function (e) {
      if (Array.isArray(e)) return e
    })(e) ||
    (function (e, t) {
      var n =
        null == e ? null : ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator']
      if (null == n) return
      var o,
        l,
        r = [],
        a = !0,
        i = !1
      try {
        for (
          n = n.call(e);
          !(a = (o = n.next()).done) && (r.push(o.value), !t || r.length !== t);
          a = !0
        );
      } catch (e) {
        ;(i = !0), (l = e)
      } finally {
        try {
          a || null == n.return || n.return()
        } finally {
          if (i) throw l
        }
      }
      return r
    })(e, t) ||
    (function (e, t) {
      if (!e) return
      if ('string' == typeof e) return pu(e, t)
      var n = Object.prototype.toString.call(e).slice(8, -1)
      'Object' === n && e.constructor && (n = e.constructor.name)
      if ('Map' === n || 'Set' === n) return Array.from(e)
      if ('Arguments' === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return pu(e, t)
    })(e, t) ||
    (function () {
      throw new TypeError(
        'Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.'
      )
    })()
  )
}
function pu(e, t) {
  ;(null == t || t > e.length) && (t = e.length)
  for (var n = 0, o = new Array(t); n < t; n++) o[n] = e[n]
  return o
}
function vu(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? Object(arguments[t]) : {},
      o = Object.keys(n)
    'function' == typeof Object.getOwnPropertySymbols &&
      (o = o.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable
        })
      )),
      o.forEach(function (t) {
        fu(e, t, n[t])
      })
  }
  return e
}
function fu(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  )
}
function hu(e, t) {
  if (null == e) return {}
  var n,
    o,
    l = (function (e, t) {
      if (null == e) return {}
      var n,
        o,
        l = {},
        r = Object.keys(e)
      for (o = 0; o < r.length; o++) (n = r[o]), t.indexOf(n) >= 0 || (l[n] = e[n])
      return l
    })(e, t)
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e)
    for (o = 0; o < r.length; o++)
      (n = r[o]),
        t.indexOf(n) >= 0 || (Object.prototype.propertyIsEnumerable.call(e, n) && (l[n] = e[n]))
  }
  return l
}
uu('#1890ff')
var mu = function (e, t) {
  var n,
    o = vu({}, e, t.attrs),
    l = o.class,
    r = o.icon,
    a = o.spin,
    i = o.rotate,
    s = o.tabindex,
    u = o.twoToneColor,
    c = o.onClick,
    d = hu(o, cu),
    p = (fu((n = { anticon: !0 }), 'anticon-'.concat(r.name), Boolean(r.name)), fu(n, l, l), n),
    v = '' === a || a || 'loading' === r.name ? 'anticon-spin' : '',
    f = s
  void 0 === f && c && ((f = -1), (d.tabindex = f))
  var h = i
      ? { msTransform: 'rotate('.concat(i, 'deg)'), transform: 'rotate('.concat(i, 'deg)') }
      : void 0,
    m = du(Zs(u), 2),
    y = m[0],
    g = m[1]
  return A('span', vu({ role: 'img', 'aria-label': r.name }, d, { onClick: c, class: p }), [
    A(au, { class: v, icon: r, primaryColor: y, secondaryColor: g, style: h }, null)
  ])
}
;(mu.props = { spin: Boolean, rotate: Number, icon: Object, twoToneColor: String }),
  (mu.displayName = 'AntdIcon'),
  (mu.inheritAttrs = !1),
  (mu.getTwoToneColor = function () {
    var e = au.getTwoToneColors()
    return e.calculated ? [e.primaryColor, e.secondaryColor] : e.primaryColor
  }),
  (mu.setTwoToneColor = uu)
var yu = mu
function gu(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? Object(arguments[t]) : {},
      o = Object.keys(n)
    'function' == typeof Object.getOwnPropertySymbols &&
      (o = o.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable
        })
      )),
      o.forEach(function (t) {
        wu(e, t, n[t])
      })
  }
  return e
}
function wu(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  )
}
var xu = function (e, t) {
  var n = gu({}, e, t.attrs)
  return A(yu, gu({}, n, { icon: Es }), null)
}
;(xu.displayName = 'MenuOutlined'), (xu.inheritAttrs = !1)
var bu = xu,
  Cu = e({
    name: 'BodyExtraCell',
    components: { Checkbox: Cs, Radio: Rs, ExpandIcon: zi, MenuOutlined: bu },
    props: {
      prefixCls: String,
      rowIndex: { type: Number, required: !0 },
      type: { type: String },
      record: { type: Object },
      rowKey: { type: [Number, String] },
      flattenRowIndex: { type: Number, required: !0 },
      column: { type: Object, default: () => ({}) },
      cellClass: String,
      expanded: Boolean,
      supportExpand: Boolean,
      onMousedown: Function,
      onMousemove: Function,
      onKeydown: Function,
      onClick: Function
    },
    setup(e, { emit: t }) {
      const n = me(),
        o = Je(),
        l = v(() => n.mergedRowSelection.value.type),
        r = v(() => n.selection.derivedSelectedKeySet.value),
        a = h(!1),
        i = h(!1),
        s = v(() => n.checkboxPropsMap.value.get(e.rowKey)),
        { onBodyCellContextmenu: u } = Yi(),
        c = v(() => {
          var t
          return (
            (null === (t = n.allCellProps.value[e.rowKey]) || void 0 === t
              ? void 0
              : t[e.column.columnKey]) || {}
          )
        })
      p(() => {
        var t, o, l
        const {
          selection: { derivedHalfSelectedKeySet: u },
          expandType: c
        } = n
        a.value = r.value.has(e.rowKey)
        const d = u.value.has(e.rowKey)
        'nest' === c.value
          ? ((i.value = d),
            We(
              'boolean' !=
                typeof (null === (t = s.value) || void 0 === t ? void 0 : t.indeterminate),
              'Table',
              'set `indeterminate` using `rowSelection.getCheckboxProps` is not allowed with tree structured dataSource.'
            ))
          : (i.value =
              null !== (l = null === (o = s.value) || void 0 === o ? void 0 : o.indeterminate) &&
              void 0 !== l
                ? l
                : d)
      })
      const d = v(() => {
          var t
          const { column: n } = e
          return Object.assign({}, c.value.props, {
            style: Object.assign(
              {},
              null === (t = c.value.props) || void 0 === t ? void 0 : t.style,
              { width: `${n.finallyWidth || 0}px` }
            )
          })
        }),
        f = v(() => ({
          record: e.record,
          column: e.column.originColumn,
          index: e.rowIndex,
          recordIndexs: n.getIndexsByKey(e.rowKey),
          key: e.rowKey
        })),
        m = v(() => ({ rowIndex: e.flattenRowIndex, rowPinned: null, column: e.column }))
      return {
        handleRadioChange: (t) => {
          ;(a.value && !n.mergedRowSelection.value.allowCancelRadio) ||
            n.selection.triggerSingleSelection(e.rowKey, !a.value, a.value ? [] : [e.rowKey], t)
        },
        handleCheckboxChange: (t) => {
          const { shiftKey: o } = t,
            {
              selection: {
                lastSelectedKey: l,
                setLastSelectedKey: i,
                setSelectedKeys: s,
                triggerSingleSelection: u,
                mergedRowSelection: c,
                derivedSelectedKeys: d,
                isCheckboxDisabled: p,
                levelEntities: v,
                maxLevel: f
              },
              getRecordByKey: h,
              pageDataEnableRowKeys: m,
              keyEntities: y
            } = n,
            { checkStrictly: g, onSelectMultiple: w } = c.value,
            x = e.rowKey
          let b = -1,
            C = -1
          const S = m.value
          if (o && g) {
            const e = new Set([l.value, x])
            S.some((t, n) => {
              if (e.has(t)) {
                if (-1 !== b) return (C = n), !0
                b = n
              }
              return !1
            })
          }
          if (-1 !== C && b !== C && g) {
            const e = S.slice(b, C + 1),
              t = []
            a.value
              ? e.forEach((e) => {
                  r.value.has(e) && (t.push(e), r.value.delete(e))
                })
              : e.forEach((e) => {
                  r.value.has(e) || (t.push(e), r.value.add(e))
                })
            const n = Array.from(r.value)
            null == w ||
              w(
                !a.value,
                n.map((e) => h(e)),
                t.map((e) => h(e))
              ),
              s(n)
          } else {
            const e = d.value
            if (g) {
              const n = a.value
                ? (function (e, t) {
                    const n = e.slice(),
                      o = n.indexOf(t)
                    return o >= 0 && n.splice(o, 1), n
                  })(e, x)
                : (function (e, t) {
                    const n = e.slice()
                    return -1 === n.indexOf(t) && n.push(t), n
                  })(e, x)
              u(x, !a.value, n, t)
            } else {
              const n = Ai([...e, x], !0, y.value, v.value, f.value, p),
                { checkedKeys: o, halfCheckedKeys: l } = n
              let r = o
              if (a.value) {
                const e = new Set(o)
                e.delete(x),
                  (r = Ai(
                    Array.from(e),
                    { checked: !1, halfCheckedKeys: l },
                    y.value,
                    v.value,
                    f.value,
                    p
                  ).checkedKeys)
              }
              u(x, !a.value, r, t)
            }
          }
          i(x)
        },
        onInternalTriggerExpand: (t, o) => {
          n.onTriggerExpand(t, e.rowKey, o)
        },
        rowSelectionType: l,
        keySet: r,
        checked: a,
        mergedIndeterminate: i,
        checkboxProps: s,
        mergedCellProps: d,
        onBodyCellContextmenu: u,
        contextmenuProps: f,
        level: o,
        handleMousedown: (e) => {
          t('mousedown', e, m.value)
        },
        handleMousemove: (e) => {
          t('mousemove', e, m.value)
        },
        handleKeydown: (e) => {
          t('keydown', e, { cellPosition: m.value, isEditing: !1 })
        },
        handleClick: (e) => {
          De() ? e.preventDefault() : t('click', e, m.value)
        }
      }
    }
  })
const Su = ['data-level'],
  Ru = { key: 2, draggable: 'true' }
function Eu(e, t) {
  if ((null == e ? void 0 : e.classList) && t) {
    const n = Array.isArray(t) ? t : t.split(' ')
    e.classList.add(...n)
  }
}
function ku(e, t) {
  if ((null == e ? void 0 : e.classList) && t) {
    const n = Array.isArray(t) ? t : t.split(' ')
    e.classList.remove(...n)
  }
}
;(Cu.render = function (e, t, n, o, l, r) {
  const i = L('Radio'),
    s = L('Checkbox'),
    u = L('ExpandIcon'),
    c = L('MenuOutlined')
  return (
    m(),
    y(
      'div',
      D(e.mergedCellProps, {
        key: `${e.rowKey} ${e.column.columnKey}`,
        tabindex: '-1',
        role: 'cell',
        'data-level': e.level,
        class: {
          [`${e.prefixCls}-cell`]: !0,
          [`${e.prefixCls}-body-cell`]: !0,
          [`${e.prefixCls}-extra-cell`]: !0,
          [`${e.prefixCls}-row-expand-icon-cell`]: !0,
          [e.cellClass]: !0
        },
        onContextmenu:
          t[2] || (t[2] = (t) => e.onBodyCellContextmenu(t, e.contextmenuProps, e.type)),
        onMousedown: t[3] || (t[3] = (...t) => e.handleMousedown && e.handleMousedown(...t)),
        onMousemove: t[4] || (t[4] = (...t) => e.handleMousemove && e.handleMousemove(...t)),
        onKeydown: t[5] || (t[5] = (...t) => e.handleKeydown && e.handleKeydown(...t)),
        onClick: t[6] || (t[6] = P((...t) => e.handleClick && e.handleClick(...t), ['stop']))
      }),
      [
        'checkbox' === e.column.type
          ? (m(),
            y(
              a,
              { key: 0 },
              [
                'radio' === e.rowSelectionType
                  ? (m(),
                    K(
                      i,
                      D({ key: 0, 'prefix-cls': e.prefixCls }, e.checkboxProps, {
                        checked: e.checked,
                        onClick: t[0] || (t[0] = P(() => {}, ['stop'])),
                        onChange: e.handleRadioChange
                      }),
                      null,
                      16,
                      ['prefix-cls', 'checked', 'onChange']
                    ))
                  : (m(),
                    K(
                      s,
                      D({ key: 1, 'prefix-cls': e.prefixCls }, e.checkboxProps, {
                        indeterminate: e.mergedIndeterminate,
                        checked: e.checked,
                        onClick: t[1] || (t[1] = P(() => {}, ['stop'])),
                        onChange: e.handleCheckboxChange
                      }),
                      null,
                      16,
                      ['prefix-cls', 'indeterminate', 'checked', 'onChange']
                    ))
              ],
              64
            ))
          : 'expand' === e.column.type
            ? (m(),
              K(
                u,
                {
                  key: 1,
                  'prefix-cls': e.prefixCls,
                  expandable: '',
                  expanded: e.expanded,
                  record: e.record,
                  disabled: !e.supportExpand,
                  onExpand: e.onInternalTriggerExpand
                },
                null,
                8,
                ['prefix-cls', 'expanded', 'record', 'disabled', 'onExpand']
              ))
            : 'draggable' === e.column.type
              ? (m(), y('div', Ru, [b(e.$slots, 'draggable-handle', {}, () => [A(c)])]))
              : C('v-if', !0),
        x('div', { class: g(`${e.prefixCls}-cell-selection-overlay`) }, null, 2)
      ],
      16,
      Su
    )
  )
}),
  (Cu.__file = 'src/components/Body/BodyExtraCell.vue')
const _u = (e) => {
    const {
        getDisplayedColBefore: t,
        getDisplayedColAfter: n,
        allDisplayedColumns: o,
        setRangeToCell: l,
        focusCell: r,
        flattenData: a,
        getRowByFlattenIndex: i,
        allCellProps: s,
        getTabGuardTop: u,
        getTabGuardBottom: c
      } = e,
      d = v(() => a.value[a.value.length - 1].flattenIndex),
      p = v(() => a.value[0].flattenIndex),
      f = (e, t, n = !1) => (n ? h(e, t) : m(e, t)),
      h = (e, t) => {
        const n = e === ds.UP,
          l = e === ds.DOWN,
          r = e === ds.LEFT
        let a, i
        if (n || l) (i = n ? p.value : d.value), (a = t.column)
        else {
          const e = !1
          ;(i = t.rowIndex), (a = r !== e ? o.value[0] : o.value[o.value.length - 1])
        }
        return { rowIndex: i, rowPinned: null, column: a }
      },
      m = (e, t) => {
        let n = t,
          o = !1
        for (; !o; ) {
          switch (e) {
            case ds.UP:
              n = R(n)
              break
            case ds.DOWN:
            case ds.ENTER:
              n = x(n)
              break
            case ds.RIGHT:
              n = w(n)
              break
            case ds.LEFT:
              n = g(n)
              break
            default:
              ;(n = null), console.warn('Surely Vue: unknown key for navigation ' + e)
          }
          o = !n || y(n)
        }
        return n
      },
      y = (e) => {
        let t
        switch (e.rowPinned) {
          case 'top':
          case 'bottom':
            break
          default:
            t = i(e.rowIndex)
        }
        return !!t
      },
      g = (e) => {
        if (!e) return null
        const n = t(e.column)
        return n ? { rowIndex: e.rowIndex, column: n, rowPinned: e.rowPinned } : null
      },
      w = (e) => {
        if (!e) return null
        const t = n(e.column)
        return t ? { rowIndex: e.rowIndex, column: t, rowPinned: e.rowPinned } : null
      },
      x = (e) => {
        if (!e) return null
        const t = b(e)
        return t ? { rowIndex: t.rowIndex, column: e.column, rowPinned: t.rowPinned } : null
      },
      b = (e) => {
        const t = e.rowIndex,
          n = e.rowPinned
        return C(e) ? null : { rowIndex: t + 1, rowPinned: n }
      },
      C = (e) => {
        const t = e.rowIndex
        return d.value <= t
      },
      S = (e) => {
        const t = e.rowIndex,
          n = e.rowPinned
        return (n ? 0 === t : t === p.value) ? null : { rowIndex: t - 1, rowPinned: n }
      },
      R = (e) => {
        if (!e) return null
        const t = S({ rowIndex: e.rowIndex, rowPinned: e.rowPinned })
        return t ? { rowIndex: t.rowIndex, column: e.column, rowPinned: t.rowPinned } : null
      },
      E = (e) => e.rowIndex >= p.value && e.rowIndex <= d.value,
      k = (e, t) => (t ? K(e) : _(e)),
      _ = (e) => {
        const t = o.value
        let l = e.rowIndex,
          r = e.rowPinned,
          a = n(e.column)
        if (!a) {
          a = t[0]
          const n = b(e)
          if (!n) return null
          if (!n.rowPinned && !E(n)) return null
          ;(l = n ? n.rowIndex : null), (r = n ? n.rowPinned : null)
        }
        return { rowIndex: l, column: a, rowPinned: r }
      },
      K = (e) => {
        const n = o.value
        let l = e.rowIndex,
          r = e.rowPinned,
          a = t(e.column)
        if (!a) {
          a = n[n.length - 1]
          const t = S({ rowIndex: e.rowIndex, rowPinned: e.rowPinned })
          if (!t) return null
          if (!t.rowPinned && !E(t)) return null
          ;(l = t ? t.rowIndex : null), (r = t ? t.rowPinned : null)
        }
        return { rowIndex: l, column: a, rowPinned: r }
      },
      I = (e) => {
        const t = ((e) => {
          var t, n
          const l = null === (t = i(e.rowIndex)) || void 0 === t ? void 0 : t.rowKey,
            r = (
              ((null === (n = s.value[l]) || void 0 === n ? void 0 : n[e.column.columnKey]) || {})
                .props || {}
            ).colSpan,
            a = []
          if (r > 1) {
            const t = o.value.findIndex((t) => t.columnKey === e.column.columnKey)
            for (let e = 0; e < r; e++) a.push(o.value[t + e])
          } else a.push(e.column)
          return a.filter((e) => !!e)
        })(e)
        return 1 === t.length
          ? e
          : { rowIndex: e.rowIndex, column: t[t.length - 1], rowPinned: e.rowPinned }
      },
      O = (e) => {
        var t
        const n = i(e.rowIndex),
          o = null == n ? void 0 : n.rowKey,
          l = (
            ((null === (t = s.value[o]) || void 0 === t ? void 0 : t[e.column.columnKey]) || {})
              .props || {}
          ).rowSpan
        return !!n && 0 !== l && !n.isExpandRow
      },
      $ = (e, t) => P(e, t),
      P = (e, t) => {
        const n = T(e, t)
        return n && r(n), !!n
      },
      T = (t, n) => {
        let o = t
        for (; o && (o === t || !O(o)); ) n || (o = I(o)), (o = k(o, n))
        return o ? (o.rowIndex < 0 ? null : (e.ensureCellVisible(o), l(o), o)) : null
      }
    return {
      getNextCellToFocus: f,
      getNextTabbedCell: k,
      getLastBodyCell: () => ({ rowIndex: d.value, rowPinned: null }),
      navigateToNextCell: (t, n) => {
        const o = t.keyCode
        let r = n,
          a = !1
        for (; r && (r === n || !O(r)); ) o === ds.RIGHT && (r = I(r)), (r = f(o, r)), (a = !r)
        a && t && o === ds.UP && (r = { rowIndex: -1, rowPinned: null, column: n.column }),
          r && (r.rowIndex < 0 || (e.ensureCellVisible(r), l(r)))
      },
      onTabKeyDown: (e, t) => {
        var n, o
        const l = t.shiftKey
        $(e, l) ||
          (l
            ? null === (n = u()) || void 0 === n || n.focus()
            : null === (o = c()) || void 0 === o || o.focus()),
          t.preventDefault()
      },
      tabToNextCellCommon: $,
      getFirstCellToFocus: (t) => {
        const n = (() => {
          const e = i(p.value),
            t = o.value[0]
          return e && t ? { rowIndex: e.rowIndex, rowPinned: null, column: t } : null
        })()
        O(n) ? (e.ensureCellVisible(n), l(n)) : n && $(n, t)
      },
      getLastCellToFocus: (t) => {
        const n = (() => {
          const e = i(d.value),
            t = o.value[o.value.length - 1]
          return e && t ? { rowIndex: e.rowIndex, rowPinned: null, column: t } : null
        })()
        O(n) ? (e.ensureCellVisible(n), l(n)) : n && $(n, t)
      },
      getRowAbove: S,
      getCellAbove: R,
      getRowBelow: b
    }
  },
  Ku = (e) => {
    const t = e.target,
      n = null == t ? void 0 : t.tagName.toLocaleLowerCase()
    return !!(null == n ? void 0 : n.match('^a$|textarea|input|select|button'))
  },
  Iu = (e) => {
    let t = !1,
      n = null,
      o = null,
      l = null
    const r = [],
      a = (e) => {
        e.forEach((e) => {
          const { target: t, type: n, listener: o, options: l } = e
          t.addEventListener(n, o, l)
        }),
          r.push(() => {
            e.forEach((e) => {
              const { target: t, type: n, listener: o, options: l } = e
              t.removeEventListener(n, o, l)
            })
          })
      },
      i = (e) => {
        for (let t = 0; t < e.length; t++) if (e[t].identifier === l.identifier) return e[t]
        return null
      },
      s = (n, o, l) => {
        if (!t) {
          if (
            !t &&
            ((e, t) => {
              const n = Math.abs(e.clientX - t.clientX),
                o = Math.abs(e.clientY - t.clientY)
              return Math.max(n, o) <= 4
            })(n, o)
          )
            return
          ;(t = !0), e.onDragStart(o), e.onDragging(o)
        }
        e.onDragging(n)
      },
      u = (a, i) => {
        t && ((t = !1), e.onDragStop()),
          (n = null),
          (o = null),
          (l = null),
          r.forEach((e) => e()),
          (r.length = 0)
      },
      c = (e) => !Ku(e),
      p = (e, t) => {
        c(e) && e.preventDefault(), s(e, n)
      },
      v = (e, t) => {
        i(e.touches) && s(e, n)
      },
      f = (e, t) => {
        i(e.changedTouches), u()
      },
      h = (l) => {
        var r, i
        if (e.level !== (null === (r = l.cellInfo) || void 0 === r ? void 0 : r.level)) return
        c(l) && l.preventDefault(),
          (t = !1),
          (n = l),
          (o = null === (i = l.cellInfo) || void 0 === i ? void 0 : i.cellTarget),
          e.getScrollContainer()
        const s = document
        a([
          { target: s, type: 'mousemove', listener: (e) => p(e) },
          {
            target: s,
            type: 'mouseup',
            listener: (e) => {
              u()
            }
          },
          { target: s, type: 'contextmenu', listener: (e) => e.preventDefault() }
        ]),
          p(l)
      }
    let m
    d([() => e.getScrollContainer(), e.enableRangeSelection], ([t], [n]) => {
      n &&
        ((e) => {
          e.removeEventListener('mousedown', h),
            m && (e.removeEventListener('touchstart', m), (m = null)),
            r.forEach((e) => e()),
            (r.length = 0)
        })(n),
        t &&
          e.enableRangeSelection.value &&
          (t.addEventListener('mousedown', h),
          (m = (e) => {
            e.cancelable && (e.preventDefault(), e.stopPropagation())
          }))
    })
    return {
      onBodyMousedown: h,
      onBodyTouchstart: (n) => {
        t = !1
        const o = n.touches[0]
        ;(l = o), e.getScrollContainer()
        const r = (e) => f(e),
          i = n.target,
          s = document.body
        a([
          {
            target: s,
            type: 'touchmove',
            listener: (e) => {
              e.cancelable && e.preventDefault()
            },
            options: { passive: !1 }
          },
          { target: i, type: 'touchmove', listener: (e) => v(e), options: { passive: !0 } },
          { target: i, type: 'touchend', listener: r, options: { passive: !0 } },
          { target: i, type: 'touchcancel', listener: r, options: { passive: !0 } }
        ])
      },
      getStartTarget: () => o
    }
  },
  Ou = Symbol('rangeSymbolKey')
const $u = (e) => {
    const {
        allColumns: t,
        flattenData: l,
        prefixCls: r,
        rangeSelection: a,
        getRowByFlattenIndex: i,
        latestRangeStartCell: s,
        scrollLeft: u,
        scrollTop: c,
        scrollTo: p,
        showVerticalScrollbar: f,
        showHorizontalScrollbar: m,
        getIndexsByKey: y,
        formatRangeCellText: g,
        copyDelimiter: w,
        getScrollContainer: x,
        getRootElement: b
      } = e,
      C = Je(),
      { check: S, ensureCleared: R } = is({
        getScrollContainer: x,
        scrollAxis: 'xy',
        getVerticalPosition: () => c.value,
        setVerticalPosition: (e) => {
          p(e)
        },
        getHorizontalPosition: () => u.value,
        setHorizontalPosition: (e) => p({ left: e }),
        showVerticalScrollbar: f,
        showHorizontalScrollbar: m
      }),
      E = v(() => !!a.value),
      k = v(() => 'single' === a.value),
      _ = v(() => `${r.value}-body-cell-range-selected`),
      K = v(() => `${r.value}-body-cell-range-single-cell`),
      I = v(() => `${r.value}-body-cell-range-top`),
      O = v(() => `${r.value}-body-cell-range-right`),
      $ = v(() => `${r.value}-body-cell-range-bottom`),
      P = v(() => `${r.value}-body-cell-range-left`),
      T = n([]),
      M = v(() => t.value.filter((e) => !1 !== e.allowSelection))
    d(M, (e) => {
      T.value.forEach((t) => {
        t.columns = t.columns.filter((t) => e.find((e) => e.columnKey === t.columnKey))
      }),
        (T.value = T.value.filter((e) => e.columns.length > 0))
    }),
      d(l, () => {
        const e = l.value.length - 1
        T.value.forEach((t) => {
          const { startRow: n, endRow: o } = t
          n.rowIndex > e && (t.startRow = null), o.rowIndex > e && (t.endRow = null)
        }),
          (T.value = T.value.filter((e) => e.startRow && e.endRow))
      })
    let j = null,
      A = !1
    const H = h(!1)
    let D = null,
      F = !1,
      B = null,
      N = null
    const z = (e) => {
        var t, n
        if (((N = null === (t = e.cellInfo) || void 0 === t ? void 0 : t.level), !E.value)) return
        const { ctrlKey: o, metaKey: l, shiftKey: r } = e,
          a = o || l,
          i = !!!k.value && a,
          u = T.value.length,
          c = r && u > 0
        i || c || he()
        const d = null === (n = e.cellInfo) || void 0 === n ? void 0 : n.cellPosition
        if ((d && L(d), !j)) return
        ;(H.value = !0), (D = e), (F = i && se(j) > 1), c || (s.value = j)
        const p = T.value.length
        if (p > 0) B = T.value[p - 1]
        else {
          const e = { rowIndex: j.rowIndex, rowPinned: j.rowPinned }
          ;(B = { startRow: e, endRow: e, columns: [j.column], startColumn: s.value.column }),
            T.value.push(B),
            V(T)
        }
        x().addEventListener('scroll', G)
      },
      L = (e) => {
        const t = e
        var n, o
        ;((A = !1),
        !t ||
          (j &&
            ((o = j),
            (n = t).rowIndex === o.rowIndex &&
              n.rowPinned === o.rowPinned &&
              n.column.columnKey === o.column.columnKey))) || (j && (A = !0), (j = t))
      },
      W = (e) => {
        var t, n
        if (!H.value || !e) return
        if ((null === (t = e.cellInfo) || void 0 === t ? void 0 : t.level) !== N)
          return void e.preventDefault()
        const o = null === (n = e.cellInfo) || void 0 === n ? void 0 : n.cellPosition
        o && L(o), (D = e)
        const l = j,
          r = (e) => l && l.rowPinned === e && s.value.rowPinned === e,
          a = r('top') || r('bottom')
        if ((S(e, a), !A)) return
        const i = ee(s.value.column, l.column)
        i && ((B.endRow = { rowIndex: l.rowIndex, rowPinned: l.rowPinned }), (B.columns = i), V(T))
      },
      U = () => {
        ;(N = null),
          H.value &&
            (R(),
            x().removeEventListener('scroll', G),
            (D = null),
            (H.value = !1),
            (B = void 0),
            (j = void 0),
            F && ((F = !1), we()))
      },
      G = () => {
        H.value && D && W(D)
      },
      Y = v(() => 0 === T.value.length),
      X = v(() => {
        const e = T.value.length
        if (0 === e) return !1
        if (e > 1) return !0
        const t = T.value[0],
          n = re(t),
          o = ae(t)
        return n.rowPinned !== o.rowPinned || n.rowIndex !== o.rowIndex || 1 !== t.columns.length
      })
    Iu({
      onDragStart: z,
      onDragging: W,
      onDragStop: U,
      getRootElement: b,
      getScrollContainer: x,
      level: C,
      enableRangeSelection: E
    })
    const q = (e, t) => {
        switch (e.rowPinned) {
          case 'top':
            if ('top' !== t.rowPinned) return !0
            break
          case 'bottom':
            if ('bottom' !== t.rowPinned) return !1
            break
          default:
            if (
              (function (e, t = !1) {
                return null != e && ('' !== e || t)
              })(t.rowPinned)
            )
              return 'top' !== t.rowPinned
        }
        return e.rowIndex < t.rowIndex
      },
      Q = (e) => {
        let t
        return (
          e.forEach((e) => {
            ;(void 0 === t || q(t, e)) && (t = e)
          }),
          t
        )
      },
      Z = (e) => {
        let t
        return (
          e.forEach((e) => {
            ;(void 0 === t || q(e, t)) && (t = e)
          }),
          t
        )
      },
      J = (e, t) =>
        (!e && !t) ||
        (!((e && !t) || (!e && t)) && e.rowIndex === t.rowIndex && e.rowPinned == t.rowPinned),
      ee = (e, t) => {
        var n, o
        const l = e === t || e.columnKey === t.columnKey,
          r = M.value.findIndex((t) => t.columnKey === e.columnKey)
        if (r < 0)
          return void console.warn(
            `Surely Vue: column ${null !== (n = e.originColumn.key) && void 0 !== n ? n : e.originColumn.dataIndex} is not valid`
          )
        const a = l ? r : M.value.findIndex((e) => e.columnKey === t.columnKey)
        if (a < 0)
          return void console.warn(
            `Surely Vue: column ${null !== (o = t.originColumn.key) && void 0 !== o ? o : t.originColumn.dataIndex} is not valid`
          )
        if (l) return [e]
        const i = Math.min(r, a),
          s = i === r ? a : r,
          u = []
        for (let e = i; e <= s; e++) u.push(M.value[e])
        return u
      },
      te = (e, t = !1) => {
        if (!E.value) return
        const n = ee(e.column, e.column)
        if (!n) return
        ;(!k.value && t) || (T.value = [])
        const o = { rowIndex: e.rowIndex, rowPinned: e.rowPinned },
          l = { startRow: o, endRow: o, columns: n, startColumn: e.column }
        T.value.push(l), (s.value = e), U(), V(T)
      },
      ne = (e, t) => {
        const n = t.column,
          o = ee(e.startColumn, n)
        o &&
          !oe(e, t) &&
          ((e.columns = o), (e.endRow = { rowIndex: t.rowIndex, rowPinned: t.rowPinned }), V(T))
      },
      oe = (e, t) => {
        const { startRow: n, endRow: o } = e,
          l = q(n, o) ? o : n,
          r = t.rowIndex === l.rowIndex && t.rowPinned === l.rowPinned,
          a = e.columns[0],
          i = e.columns[e.columns.length - 1],
          s = e.startColumn === a ? i : a
        return t.column === s && r
      },
      le = (e, t) => {
        const n = null !== t.columns && t.columns.find((t) => t.columnKey === e.column.columnKey),
          o = ie(e.rowIndex, e.rowPinned, t)
        return n && o
      },
      re = (e) => {
        if (e.startRow && e.endRow) return q(e.startRow, e.endRow) ? e.startRow : e.endRow
        return { rowIndex: l.value[0].rowIndex, rowPinned: null }
      },
      ae = (e) =>
        e.startRow && e.endRow
          ? q(e.startRow, e.endRow)
            ? e.endRow
            : e.startRow
          : { rowIndex: l.value[l.value.length - 1].rowIndex, rowPinned: null },
      ie = (e, t, n) => {
        const o = re(n),
          l = ae(n),
          r = { rowIndex: e, rowPinned: t },
          a = r.rowIndex === o.rowIndex && r.rowPinned == o.rowPinned,
          i = r.rowIndex === l.rowIndex && r.rowPinned == l.rowPinned
        if (a || i) return !0
        const s = !q(r, o),
          u = q(r, l)
        return s && u
      },
      se = (e) => (Y.value ? 0 : T.value.filter((t) => le(e, t)).length),
      ue = (e) => {
        const t = M.value,
          n = t.findIndex((t) => t.columnKey === e.columnKey)
        return n > 0 ? t[n - 1] : null
      },
      ce = (e) => {
        const t = M.value,
          n = t.findIndex((t) => t.columnKey === e.columnKey)
        return n < t.length - 1 ? t[n + 1] : null
      },
      de = (e) => {
        const t = se(e),
          n = ((e) => {
            let t = !1,
              n = !1,
              o = !1,
              l = !1
            const r = e.column
            let a, i
            ;(a = ue(r)), (i = ce(r))
            const s = T.value.filter((t) => le(e, t))
            a || (l = !0), i || (n = !0)
            for (let r = 0; r < s.length && !(t && n && o && l); r++) {
              const u = s[r],
                c = re(u),
                d = ae(u)
              !t && J(c, e) && (t = !0),
                !o && J(d, e) && (o = !0),
                !l && a && u.columns.findIndex((e) => e.columnKey === a.columnKey) < 0 && (l = !0),
                !n && i && u.columns.findIndex((e) => e.columnKey === i.columnKey) < 0 && (n = !0)
            }
            return { top: t, right: n, bottom: o, left: l }
          })(e),
          o = 1 === t && !X.value,
          l = !o && n.top,
          r = !o && n.right,
          a = !o && n.bottom,
          i = !o && n.left
        return Ni({
          [_.value]: 0 !== t,
          [`${_.value}-1`]: 1 === t,
          [`${_.value}-2`]: 2 === t,
          [`${_.value}-3`]: 3 === t,
          [`${_.value}-4`]: t >= 4,
          [K.value]: o,
          [I.value]: l,
          [O.value]: r,
          [$.value]: a,
          [P.value]: i
        })
      },
      pe = n(new Map())
    d(T, () => {
      const e = new Map()
      T.value.forEach((t) => {
        t.columns.forEach((n) => {
          const { startRow: o, endRow: l } = t,
            r = Math.min(o.rowIndex, l.rowIndex),
            a = Math.max(o.rowIndex, l.rowIndex)
          for (let t = r; t <= a; t++)
            e.set(t, e.get(t) || {}),
              (e.get(t)[n.columnKey] = de({ column: n, rowIndex: t, rowPinned: null }))
        })
      }),
        (pe.value = e)
    })
    const ve = (e) => {
        if (null == e) return null
        const t = M.value.find((t) => t.columnKey === e || t.dataIndex === e)
        return t || console.warn('Surely Vue: could not find column ' + e), t
      },
      fe = () => T.value,
      he = () => {
        T.value = []
      },
      me = (e) => {
        if (!E.value) return
        const t = ((e) => {
          let t,
            n = !1
          if (e.columnsKey) t = e.columnsKey.map((e) => ve(e)).filter((e) => e)
          else {
            const o = ve(e.columnStartKey),
              l = ve(e.columnEndKey)
            if (!o || !l) return
            ;(t = ee(o, l)), t && t.length && (n = t[0] !== o)
          }
          if (!t) return
          return {
            startRow:
              null != e.rowStartIndex ? { rowIndex: e.rowStartIndex, rowPinned: null } : void 0,
            endRow: null != e.rowEndIndex ? { rowIndex: e.rowEndIndex, rowPinned: null } : void 0,
            columns: t,
            startColumn: n ? t[t.length - 1] : t[0]
          }
        })(e)
        t &&
          (t.startRow &&
            (s.value = {
              rowIndex: t.startRow.rowIndex,
              rowPinned: t.startRow.rowPinned,
              column: t.startColumn
            }),
          T.value.push(t))
      },
      ye = (e) => {
        E.value && (he(), me(e))
      },
      ge = (e) => {
        var t, n
        const o = null === (t = i(e.rowIndex)) || void 0 === t ? void 0 : t.rowKey,
          l = null === (n = e.column) || void 0 === n ? void 0 : n.columnKey
        if (void 0 !== o && void 0 !== l && b()) {
          const e = b().querySelector(
            `[data-row-key="${o}"] [data-column-key="${l}"][data-level="${C}"]`
          )
          if (e) {
            const t = e.getElementsByTagName('input')[0]
            e.focus(), t && t.focus()
          }
        }
      },
      we = (e = !1) => {
        if (e && H.value) return
        if (k.value) return
        if (Y.value) return
        const t = T.value[T.value.length - 1],
          n = re(t),
          o = ae(t),
          l = []
        T.value.slice(0, -1).forEach((e) => {
          const r = re(e),
            a = ae(e),
            i = e.columns,
            s = i.filter((e) => -1 === t.columns.indexOf(e))
          if (s.length !== i.length)
            if (q(o, r) || q(a, n)) l.push(e)
            else {
              if (q(r, n)) {
                const e = {
                  columns: [...i],
                  startColumn: t.startColumn,
                  startRow: Object.assign({}, r),
                  endRow: be.getRowAbove(n)
                }
                l.push(e)
              }
              if (s.length > 0) {
                const e = {
                  columns: s,
                  startColumn: s.find((e) => e.columnKey === t.startColumn.columnKey)
                    ? t.startColumn
                    : s[0],
                  startRow: Q([Object.assign({}, n), Object.assign({}, r)]),
                  endRow: Z([Object.assign({}, o), Object.assign({}, a)])
                }
                l.push(e)
              }
              q(o, a) &&
                l.push({
                  columns: [...i],
                  startColumn: t.startColumn,
                  startRow: be.getRowBelow(o),
                  endRow: Object.assign({}, a)
                })
            }
          else l.push(e)
        }),
          (T.value = l)
      }
    d(s, () => {
      s.value && ge(s.value)
    })
    const xe = (t) => {
        e.ensureCellRowVisible(t), e.ensureCellColumnVisible(t)
      },
      be = _u({
        getDisplayedColBefore: ue,
        getDisplayedColAfter: ce,
        allDisplayedColumns: M,
        setRangeToCell: te,
        focusCell: ge,
        ensureCellVisible: xe,
        getRootElement: b,
        ...e
      })
    o(Ou, {
      cellRanges: T,
      extendLatestRangeToCell: (e) => {
        if (Y.value || !s.value) return
        const t = T.value[T.value.length - 1]
        ne(t, e)
      },
      setRangeToCell: te,
      onDragStart: z,
      onDragging: W,
      isCellInAnyRange: (e) => se(e) > 0,
      getRangeCellClass: de,
      enableRangeSelection: E,
      singleRangeSelection: k,
      getDisplayedColBefore: ue,
      getDisplayedColAfter: ce,
      navigationService: be,
      extendLatestRangeInDirection: (e) => {
        if (Y.value || !s.value) return
        const t = e.keyCode,
          n = e.ctrlKey || e.metaKey,
          o = T.value[T.value.length - 1],
          l = s.value,
          r = o.columns[0],
          a = o.columns[o.columns.length - 1],
          i = o.endRow.rowIndex,
          u = o.endRow.rowPinned,
          c = { column: l.column === r ? a : r, rowIndex: i, rowPinned: u },
          d = be.getNextCellToFocus(t, c, n)
        return d
          ? (ye({
              rowStartIndex: l.rowIndex,
              rowEndIndex: d.rowIndex,
              columnStartKey: l.column.columnKey,
              columnEndKey: d.column.columnKey
            }),
            d)
          : void 0
      },
      allDisplayedColumns: M,
      focusCell: ge,
      ensureCellVisible: xe,
      getCellRangeCount: se,
      intersectLastRange: we,
      level: C,
      cellInRangeCount: (e) => se(e),
      rangeCellClassMap: pe,
      dragging: H
    })
    const Ce = () => {
      const e = fe(),
        t = []
      let n = ''
      e.forEach((e) => {
        const { startRow: n, endRow: o, columns: r } = e,
          [a, i] = [n.rowIndex, o.rowIndex].sort((e, t) => e - t)
        let s = M.value.findIndex((e) => e.columnKey === r[0].columnKey),
          u = M.value.findIndex((e) => e.columnKey === r[r.length - 1].columnKey)
        ;[s, u] = [s, u].sort((e, t) => e - t)
        const c = []
        for (let e = a; e <= i; e++) {
          const t = l.value[e]
          if (t && !t.isExpandRow) {
            const n = t.rowKey,
              o = [],
              l = y(n)
            for (let r = s; r <= u; r++) {
              const a = M.value[r].originColumn,
                i = a.dataIndex ? Ie(t.record, a.dataIndex) : void 0
              if (a) {
                const r = {
                  record: t.record,
                  column: a,
                  index: e,
                  recordIndexs: l,
                  key: n,
                  value: i
                }
                o.push(g(r))
              }
            }
            c.push(o.join(w.value))
          }
        }
        t.push(c)
      }),
        (n = t.map((e) => e.join('\r\n')).join('\r\n')),
        ((e) => {
          var t, n
          const o = document.activeElement,
            l = document.createElement('textarea')
          ;(l.style.position = 'absolute'),
            (l.style.opacity = '0'),
            (l.style.width = '1px'),
            (l.style.height = '1px'),
            (l.value = e || ' '),
            document.body.appendChild(l),
            l.select(),
            l.focus({ preventScroll: !0 }),
            document.execCommand('copy') ||
              console.warn(
                "Surely Vue: copy failed, Browser did not allow document.execCommand('copy')"
              ),
            document.body.removeChild(l),
            null !== o &&
              (null === (n = (t = o).focus) || void 0 === n || n.call(t, { preventScroll: !0 }))
        })(n)
    }
    return {
      getSelectedRange: () => {
        const e = fe(),
          t = []
        return (
          e.forEach((e) => {
            const { startColumn: n, startRow: o, endRow: r, columns: a } = e,
              i = l.value[o.rowIndex],
              s = l.value[r.rowIndex],
              u = {
                startColumn: n.originColumn,
                startRow: { rowIndex: i.rowIndex, recordIndexs: y(i.rowKey) },
                endRow: { rowIndex: s.rowIndex, recordIndexs: y(s.rowKey) },
                columns: a.map((e) => e.originColumn),
                flattenData: l.value
              }
            t.push(u)
          }),
          t
        )
      },
      appendCellToSelectedRange: me,
      clearAllSelectedRange: he,
      setCellRanges: (e) => {
        E.value && (T.value = e)
      },
      getCellRangeCount: se,
      navigationService: be,
      copySelectedRange: Ce,
      onBodyKeydown: (e) => {
        if ((!e.ctrlKey && !e.metaKey) || !E.value) return
        if (Ku(e)) return
        switch (e.keyCode) {
          case ds.C:
            Ce()
            break
          case ds.A:
            ;(() => {
              if (!E.value) return
              const e = M.value
              0 !== e.length &&
                ye({
                  rowStartIndex: 0,
                  rowEndIndex: l.value.length - 1,
                  columnStartKey: e[0].columnKey,
                  columnEndKey: e[e.length - 1].columnKey
                })
            })()
        }
        e.preventDefault()
      },
      dragging: H
    }
  },
  Pu = () => l(Ou),
  Tu = () => {
    const {
      isCellInAnyRange: e,
      cellRanges: t,
      extendLatestRangeToCell: n,
      setRangeToCell: o,
      enableRangeSelection: l,
      getCellRangeCount: r,
      intersectLastRange: a,
      level: i
    } = Pu()
    return {
      onCellMousedown: (l, r) => {
        const { ctrlKey: a, metaKey: s, shiftKey: u } = l
        if (((t, n) => !(!e(n) || 2 !== t.button))(l, r)) return
        const c = 0 != t.value.length
        if ((u && c && l.preventDefault(), u)) n(r)
        else {
          o(r, a || s)
        }
        l.cellInfo = { cellPosition: r, cellTarget: l.currentTarget, level: i }
      },
      onCellMousemove: (e, t) => {
        e.cellInfo = { cellPosition: t, cellTarget: e.currentTarget, level: i }
      },
      onCellClick: (e, t) => {
        const n = e.ctrlKey || e.metaKey
        l.value && n && r(t) > 1 && a(!0)
      }
    }
  }
let Mu = 0
var ju = e({
  name: 'STableBodyRows',
  components: { ExpandIcon: zi, BodyCell: ms, ExpandedRow: ws, BodyExtraCell: Cu, RenderSlot: ys },
  inheritAttrs: !1,
  props: {
    prefixCls: String,
    isExpandRow: Boolean,
    record: { type: Object },
    type: { type: String },
    rowKey: { type: [Number, String] },
    supportExpand: Boolean,
    pos: Number,
    rowIndex: Number,
    flattenRowIndex: Number,
    indent: Number,
    wrapText: { type: Boolean, default: !1 },
    getRowClassName: { type: Function },
    cellClassMap: { type: Object, default: () => ({}) }
  },
  setup(e) {
    const t = 'row_uni_id_' + Mu++,
      n = me(),
      r = H(),
      { editCellKeys: a, closeEditor: i, openEditor: s } = Ui()
    let u = !1
    const c = h(),
      { onCellMousedown: f, onCellMousemove: m, onCellClick: y } = Tu(),
      { onCellKeydown: g } = (() => {
        const {
            enableRangeSelection: e,
            navigationService: t,
            extendLatestRangeInDirection: n,
            focusCell: o,
            ensureCellVisible: l
          } = Pu(),
          r = (n, o) => {
            o.isEditing ||
              (n.shiftKey && e.value ? i(n) : t.navigateToNextCell(n, o.cellPosition),
              n.preventDefault())
          },
          { props: a } = me(),
          i = (e) => {
            const t = n(e)
            t && l(t)
          },
          s = (e, t) => {
            t.isEditing && o(t.cellPosition)
          },
          u = (e, n) => {
            t.onTabKeyDown(n.cellPosition, e)
          }
        return {
          onCellKeydown: (e, t) => {
            if (
              a.onCellKeydown &&
              !1 ===
                a.onCellKeydown(e, {
                  isEditing: t.isEditing,
                  cellPosition: {
                    column: t.cellPosition.column.originColumn,
                    rowIndex: t.cellPosition.rowIndex
                  }
                })
            )
              return
            const { keyCode: n } = e
            switch (n) {
              case ds.RIGHT:
              case ds.LEFT:
                'INPUT' === (o = e.target).tagName ||
                  'TEXTAREA' === o.tagName ||
                  o.isContentEditable ||
                  r(e, t)
                break
              case ds.DOWN:
              case ds.UP:
              case ds.ENTER:
                ;((e) => 'TEXTAREA' === e.tagName || e.isContentEditable)(e.target) || r(e, t)
                break
              case ds.ESC:
                s(e, t)
                break
              case ds.TAB:
                u(e, t)
            }
            var o
          }
        }
      })(),
      w = () => {
        if (u) return
        let o = 0,
          l = []
        c.value &&
          ((l = c.value.querySelectorAll('div[data-cell-auto=true]')),
          l.forEach((e) => {
            const { offsetWidth: t, offsetHeight: n } = e
            let l = t ? n : 0
            const r = getComputedStyle(e.parentNode.parentNode)
            ;(l +=
              parseFloat(r.getPropertyValue('border-top-width')) +
              parseFloat(r.getPropertyValue('border-bottom-width'))),
              (o = o > l ? o : l)
          })),
          l.length ? n.addRowHeight(t, e.rowKey, o) : n.removeRowHeight(t)
      }
    d(
      () => e.rowKey,
      () => {
        w()
      },
      { flush: 'post' }
    )
    const x = new Lr(() => {
        w()
      }),
      { columns: b, columnStartIndex: C } = l(Zi, { columns: h([]), columnStartIndex: h(0) }),
      S = v(() =>
        ('center' === e.type ? n.centerRowColumnsMap.value.get(e.rowKey) : b.value).filter((e) => e)
      ),
      { tooltipOpen: E } = Yi(),
      { handleCellBlur: k, handleCellHover: _, hoverRowKey: K, hoverColumnKey: I } = Qe(),
      { getPopupContainer: O } = Xr(),
      $ = Ve(() => n.draggingRowKey.value === e.rowKey),
      P = Ve(() => K.value === e.rowKey)
    d(
      [P, c],
      () => {
        c.value &&
          (P.value
            ? Eu(c.value, `${e.prefixCls}-row-hover`)
            : ku(c.value, `${e.prefixCls}-row-hover`))
      },
      { immediate: !0, flush: 'post' }
    )
    const M = Ve(() => E.value && P.value)
    let j
    R(() => {
      ;(u = !0), x.disconnect(), clearTimeout(j), n.removeRowHeight(t)
    })
    const A = Ve(() => !n.hasMultiRowSpanInfo.value[e.rowKey]),
      D = v(() => {
        var t
        return null === (t = n.props) || void 0 === t ? void 0 : t.customRow(e.record, e.rowIndex)
      }),
      F = v(() => {
        var e
        return null === (e = n.props.rowSelection) || void 0 === e ? void 0 : e.type
      }),
      B = h(!1),
      N = v(() => n.expandedRowKeys.value),
      z = Ve(() => {
        var t
        return null === (t = N.value) || void 0 === t ? void 0 : t.has(e.rowKey)
      }),
      L = v(() => n.expandIconColumnIndex.value || 0),
      W = v(() => n.indentSize.value)
    p(() => {
      z.value && (B.value = !0)
    })
    const V = v(
        () =>
          'row' === n.expandType.value &&
          (!n.props.rowExpandable || n.props.rowExpandable(e.record))
      ),
      U = v(() => 'nest' === n.expandType.value),
      G = v(
        () => !!(n.childrenColumnName.value && e.record && e.record[n.childrenColumnName.value])
      ),
      Y = v(() => V.value || U.value),
      X = (t, o) => {
        n.onTriggerExpand(t, e.rowKey, o)
      },
      q = v(() => n.mergedRowHeights.value),
      Q = Ve(() => q.value[e.rowKey]),
      Z = Ve(() => n.rowHeights.value[e.rowKey]),
      J = v(() => n.selection.derivedSelectedKeySet.value.has(e.rowKey)),
      ee = v(() => {
        const { prefixCls: t, record: o, rowIndex: l, indent: r } = e,
          a = l % 2 == 0
        return Ni(
          {
            [`${t}-row`]: !0,
            [`${t}-row-level-${r}`]: !0,
            [`${t}-row-dragging`]: $.value,
            [`${t}-row-dragging-insert-target`]: n.insertToRowKey.value === e.rowKey,
            [`${t}-row-odd`]: !a,
            [`${t}-row-even`]: a,
            [`${t}-no-height`]: !Q.value,
            [`${t}-row-selected`]: J.value
          },
          e.getRowClassName(o, l, r)
        )
      }),
      te = v(() => {
        const { prefixCls: t, record: n, rowIndex: o, indent: l } = e
        return Ni(
          {
            [`${t}-row`]: !0,
            [`${t}-expanded-row`]: !0,
            [`${t}-expanded-row-level-${l + 1}`]: !0,
            [`${t}-no-height`]: !Q.value
          },
          e.getRowClassName(n, o, l)
        )
      }),
      ne = Ve(() => {
        var t, o, l, r
        return null ===
          (r =
            null ===
              (l =
                null ===
                  (o =
                    null === (t = n.allCellProps.value[e.rowKey]) || void 0 === t
                      ? void 0
                      : t[yi]) || void 0 === o
                  ? void 0
                  : o.props) || void 0 === l
              ? void 0
              : l.style) || void 0 === r
          ? void 0
          : r.width
      }),
      oe = v(() => {
        const t = {
          opacity: 1,
          [`--${e.prefixCls}-row-bg`]: `var(--${e.prefixCls}-row-bg-${e.rowKey}, var(--${e.prefixCls}-bg))`
        }
        return (
          A.value ? (t.transform = `translateY(${e.pos}px)`) : (t.top = `${e.pos}px`),
          void 0 !== Q.value ? (t.height = `${Q.value}px`) : (t.height = `${n.baseHeight.value}px`),
          e.isExpandRow && 0 === C.value && ((t.width = ne.value), (t.minWidth = '100%')),
          t
        )
      })
    d(
      () => ({ ...oe.value }),
      (e, t = {}) => {
        n.animateRows.value &&
          !n.useAnimate.value &&
          ((e.top === t.top && e.height === t.height && e.transform === t.transform) ||
            T(() => {
              ;(() => {
                clearTimeout(j)
                const e = r.vnode.el
                e &&
                  e.style &&
                  ((e.style.transition = 'none'),
                  (j = setTimeout(() => {
                    e.style && (e.style.transition = null)
                  }, 100)))
              })()
            }))
      },
      { immediate: !0 }
    ),
      ((e) => {
        o(Ji, e)
      })({
        top: v(() => e.pos),
        height: v(() => (void 0 !== Q.value ? Q.value : n.baseHeight.value)),
        rowKey: v(() => e.rowKey)
      })
    const le = v(() => ({ [`${e.prefixCls}-cell`]: !0, [`${e.prefixCls}-position-absolute`]: !0 }))
    return {
      rowClass: ee,
      rowStyle: oe,
      cellClass: le,
      tableContext: n,
      mergedRowHeights: q,
      handleCellBlur: k,
      handleCellHover: _,
      handleClick: () => {
        n.props.expandRowByClick && Y.value && X(e.record, event)
      },
      rowSelectionType: F,
      nestExpandable: U,
      hasNestChildren: G,
      mergedExpandable: Y,
      expandIconColumnIndex: L,
      indentSize: W,
      expanded: z,
      onInternalTriggerExpand: X,
      customRowProps: D,
      expandColumnKey: yi,
      expandRowClass: te,
      mergedColumns: S,
      height: Q,
      cellHeight: Z,
      columnStartIndex: C,
      resizeObserver: x,
      calMaxHeight: w,
      bodyRow: c,
      hoverRowKey: K,
      hoverColumnKey: I,
      xVirtual: Ve(() => n.xVirtual.value),
      getPopupContainer: O,
      editCellKeys: a,
      closeEditor: i,
      openEditor: s,
      mergedTooltipOpen: M,
      onCellMousedown: f,
      onCellKeydown: g,
      onCellMousemove: m,
      onCellClick: y
    }
  }
})
const Au = ['data-row-key'],
  Hu = ['data-row-key']
;(ju.render = function (e, t, n, o, l, r) {
  const i = L('BodyExtraCell'),
    s = L('ExpandIcon'),
    u = L('BodyCell'),
    c = L('RenderSlot'),
    d = L('ExpandedRow')
  return e.isExpandRow
    ? 0 === e.columnStartIndex
      ? (m(),
        y(
          'div',
          {
            key: 1,
            ref: 'bodyRow',
            'data-row-key': e.rowKey,
            class: g(e.expandRowClass),
            style: w(e.rowStyle),
            role: 'row'
          },
          [
            A(
              d,
              {
                'prefix-cls': e.prefixCls,
                item: e.record,
                'row-key': e.rowKey,
                'row-index': e.rowIndex,
                'resize-observer': e.resizeObserver,
                'cal-max-height': e.calMaxHeight
              },
              null,
              8,
              ['prefix-cls', 'item', 'row-key', 'row-index', 'resize-observer', 'cal-max-height']
            )
          ],
          14,
          Hu
        ))
      : C('v-if', !0)
    : (m(),
      y(
        'div',
        D({ key: 0 }, e.customRowProps, {
          ref: 'bodyRow',
          class: e.rowClass,
          style: e.rowStyle,
          role: 'row',
          'data-row-key': e.rowKey,
          onClick: t[0] || (t[0] = (...t) => e.handleClick && e.handleClick(...t))
        }),
        [
          A(c, null, {
            default: F(() => [
              (m(!0),
              y(
                a,
                null,
                S(
                  e.mergedColumns,
                  (t, n) => (
                    m(),
                    y(
                      a,
                      { key: t.columnKey },
                      [
                        t.__Internal__Column__
                          ? (m(),
                            K(
                              i,
                              {
                                key: 0,
                                'prefix-cls': e.prefixCls,
                                'row-key': e.rowKey,
                                'row-index': e.rowIndex,
                                type: e.type,
                                column: e.mergedColumns[n],
                                expanded: e.expanded,
                                'support-expand': e.mergedExpandable,
                                record: e.record,
                                'flatten-row-index': e.flattenRowIndex,
                                'cell-class': e.cellClassMap[t.columnKey],
                                onMouseenter: (n) =>
                                  e.handleCellHover(
                                    e.rowKey,
                                    t.columnKey,
                                    e.tableContext.draggingRowKey.value
                                  ),
                                onMouseleave: e.handleCellBlur,
                                onMousedown: e.onCellMousedown,
                                onMousemove: e.onCellMousemove,
                                onKeydown: e.onCellKeydown,
                                onClick: e.onCellClick
                              },
                              null,
                              8,
                              [
                                'prefix-cls',
                                'row-key',
                                'row-index',
                                'type',
                                'column',
                                'expanded',
                                'support-expand',
                                'record',
                                'flatten-row-index',
                                'cell-class',
                                'onMouseenter',
                                'onMouseleave',
                                'onMousedown',
                                'onMousemove',
                                'onKeydown',
                                'onClick'
                              ]
                            ))
                          : (m(),
                            K(
                              u,
                              {
                                key: 1,
                                'prefix-cls': e.prefixCls,
                                item: e.record,
                                'row-key': e.rowKey,
                                type: e.type,
                                'row-index': e.rowIndex,
                                'cell-class': e.cellClassMap[t.columnKey],
                                'flatten-row-index': e.flattenRowIndex,
                                'wrap-text': e.wrapText,
                                column: t,
                                'resize-observer': e.resizeObserver,
                                'cal-max-height': e.calMaxHeight,
                                'has-append-node':
                                  t.columnIndex === e.expandIconColumnIndex && e.nestExpandable,
                                height: e.cellHeight,
                                'get-popup-container': e.getPopupContainer,
                                'tooltip-open':
                                  e.mergedTooltipOpen && e.hoverColumnKey === t.columnKey,
                                'edit-cell-keys': e.editCellKeys,
                                onCloseEditor: e.closeEditor,
                                onOpenEditor: e.openEditor,
                                onCellEnter: e.handleCellHover,
                                onCellLeave: e.handleCellBlur,
                                onMousedown: e.onCellMousedown,
                                onMousemove: e.onCellMousemove,
                                onKeydown: e.onCellKeydown,
                                onClick: e.onCellClick
                              },
                              {
                                appendNode: F(() => [
                                  x(
                                    'div',
                                    { class: g(`${e.prefixCls}-append-node`) },
                                    [
                                      x(
                                        'span',
                                        {
                                          style: w(`padding-left: ${e.indent * e.indentSize}px`),
                                          class: g(
                                            `${e.prefixCls}-row-indent indent-level-${e.indent}`
                                          )
                                        },
                                        null,
                                        6
                                      ),
                                      A(
                                        s,
                                        {
                                          expanded: e.expanded,
                                          'prefix-cls': e.prefixCls,
                                          expandable: e.hasNestChildren,
                                          record: e.record,
                                          disabled: !e.mergedExpandable,
                                          onExpand: e.onInternalTriggerExpand
                                        },
                                        null,
                                        8,
                                        [
                                          'expanded',
                                          'prefix-cls',
                                          'expandable',
                                          'record',
                                          'disabled',
                                          'onExpand'
                                        ]
                                      )
                                    ],
                                    2
                                  )
                                ]),
                                _: 2
                              },
                              1032,
                              [
                                'prefix-cls',
                                'item',
                                'row-key',
                                'type',
                                'row-index',
                                'cell-class',
                                'flatten-row-index',
                                'wrap-text',
                                'column',
                                'resize-observer',
                                'cal-max-height',
                                'has-append-node',
                                'height',
                                'get-popup-container',
                                'tooltip-open',
                                'edit-cell-keys',
                                'onCloseEditor',
                                'onOpenEditor',
                                'onCellEnter',
                                'onCellLeave',
                                'onMousedown',
                                'onMousemove',
                                'onKeydown',
                                'onClick'
                              ]
                            ))
                      ],
                      64
                    )
                  )
                ),
                128
              ))
            ]),
            _: 1
          }),
          'center' !== e.type
            ? (m(), y('div', { key: 0, class: g(`${e.prefixCls}-cell-shadow-${e.type}`) }, null, 2))
            : C('v-if', !0)
        ],
        16,
        Au
      ))
}),
  (ju.__file = 'src/components/Body/BodyRow.vue')
const Du = n
var Fu = e({
  name: 'STableBodyRows',
  components: { Row: ju },
  inheritAttrs: !1,
  props: {
    prefixCls: String,
    type: { type: String },
    wrapText: { type: Boolean, default: !1 },
    getRowClassName: { type: Function }
  },
  setup(e) {
    const t = me(),
      n = v(() => t.data.value),
      l = v(() => t.dataRowPosition.value),
      r = Du([]),
      a = Du(0)
    p(() => {
      if ('left' === e.type) (r.value = t.leftColumns.value), (a.value = 0)
      else if ('right' === e.type)
        (r.value = t.rightColumns.value),
          (a.value = t.leftColumns.value.length + t.centerColumns.value.length)
      else {
        a.value = t.leftColumns.value.length
        const e = t.visibleCenterColumns.value
        r.value = e
      }
    }),
      ((e) => {
        o(Zi, e)
      })({ columns: r, columnStartIndex: a })
    const { rangeCellClassMap: i } = Pu()
    return {
      data: n,
      columns: r,
      rowPosition: l,
      transitionName: v(() => `${e.prefixCls}-row`),
      virtual: Ve(() => t.virtual.value),
      rangeCellClassMap: i
    }
  }
})
;(Fu.render = function (e, t, n, o, l, r) {
  const i = L('Row')
  return (
    m(!0),
    y(
      a,
      null,
      S(
        e.data,
        (t, n) => (
          m(),
          y(
            a,
            { key: n },
            [
              t
                ? (m(),
                  K(
                    i,
                    {
                      key: 0,
                      'prefix-cls': e.prefixCls,
                      record: t.record,
                      'row-key': t.rowKey,
                      pos: e.rowPosition[n],
                      indent: t.indent,
                      'row-index': t.rowIndex,
                      'flatten-row-index': t.flattenIndex,
                      'wrap-text': e.wrapText,
                      'get-row-class-name': e.getRowClassName,
                      'is-expand-row': t.isExpandRow,
                      type: e.type,
                      'cell-class-map': e.rangeCellClassMap.get(t.flattenIndex)
                    },
                    null,
                    8,
                    [
                      'prefix-cls',
                      'record',
                      'row-key',
                      'pos',
                      'indent',
                      'row-index',
                      'flatten-row-index',
                      'wrap-text',
                      'get-row-class-name',
                      'is-expand-row',
                      'type',
                      'cell-class-map'
                    ]
                  ))
                : C('v-if', !0)
            ],
            64
          )
        )
      ),
      128
    )
  )
}),
  (Fu.__file = 'src/components/Body/BodyRows.vue')
const Bu = Symbol('HScrollSymbolKey'),
  Nu = () => l(Bu, { addHScrollDom: () => {}, removeHScrollDom: () => {} })
var zu = e({
  __name: 'XScroll',
  props: { onlyAutoShow: { type: Boolean }, notShowAuto: { type: Boolean } },
  setup(e) {
    const t = e,
      n = me(),
      o = v(() => `${n.props.prefixCls}`),
      l = h(null),
      r = h(null),
      a = h(!1),
      i = v(() => {
        const e = `${n.scrollBarSize.value || 15}px`
        return { height: e, minHeight: e, maxHeight: e, width: '100%' }
      }),
      s = we() || xe(),
      u = v(() => 0 === n.scrollBarSize.value),
      c = v(() => ({
        [`${o.value}-horizontal-scroll`]: !0,
        [`${o.value}-horizontal-scroll-hidden`]: 0 === n.scrollBarSize.value,
        [`${o.value}-scrollbar-active`]: a.value,
        [`${o.value}-apple-scroll`]: s
      })),
      p = v(
        () =>
          n.showHorizontalScrollbar.value &&
          (!t.onlyAutoShow || u.value) &&
          (!t.notShowAuto || !u.value)
      ),
      f = v(() => n.showVerticalScrollbar.value),
      b = v(() => {
        const e = `${n.bodyMaxWidth.value}px`
        return { ...i.value, width: e, minWidth: e, maxWidth: e }
      }),
      S = v(() => ({ width: `${n.scrollBarSize.value}px`, height: '100%', overflowX: 'hidden' })),
      { addHScrollDom: E, removeHScrollDom: k } = Nu()
    let K = null
    const I = () => {
      u.value &&
        (clearTimeout(K),
        Eu(r.value, `${o.value}-scrolling`),
        (K = setTimeout(() => {
          ku(r.value, `${o.value}-scrolling`)
        }, 500)))
    }
    return (
      M(() => {
        d(
          l,
          () => {
            l.value &&
              (k(l.value),
              l.value.removeEventListener('scroll', I),
              E(l.value, !0),
              l.value.addEventListener('scroll', I, { passive: !0 }))
          },
          { immediate: !0 }
        )
      }),
      R(() => {
        clearTimeout(K), l.value && (k(l.value), l.value.removeEventListener('scroll', I))
      }),
      (e, t) =>
        _(
          (m(),
          y(
            'div',
            {
              ref_key: 'rootRef',
              ref: r,
              class: g(c.value),
              'aria-hidden': 'true',
              style: w(i.value),
              onMousedown: t[0] || (t[0] = (e) => (a.value = !0)),
              onMouseenter: t[1] || (t[1] = (e) => (a.value = !0)),
              onTouchstartPassive: t[2] || (t[2] = (e) => (a.value = !0)),
              onMouseleave: t[3] || (t[3] = (e) => (a.value = !1)),
              onTouchend: t[4] || (t[4] = (e) => (a.value = !1))
            },
            [
              x(
                'div',
                {
                  key: 'center',
                  ref_key: 'scrollViewportRef',
                  ref: l,
                  class: g(`${o.value}-horizontal-scroll-viewport`),
                  style: w(i.value)
                },
                [
                  x(
                    'div',
                    { class: g(`${o.value}-body-horizontal-scroll-container`), style: w(b.value) },
                    null,
                    6
                  )
                ],
                6
              ),
              f.value ? (m(), y('div', { key: 0, style: w(S.value) }, null, 4)) : C('v-if', !0)
            ],
            38
          )),
          [[O, p.value]]
        )
    )
  }
})
function Lu(e, t) {
  const n = (65535 & e) + (65535 & t)
  return (((e >> 16) + (t >> 16) + (n >> 16)) << 16) | (65535 & n)
}
function Wu(e, t, n, o, l, r) {
  return Lu(((a = Lu(Lu(t, e), Lu(o, r))) << (i = l)) | (a >>> (32 - i)), n)
  var a, i
}
function Vu(e, t, n, o, l, r, a) {
  return Wu((t & n) | (~t & o), e, t, l, r, a)
}
function Uu(e, t, n, o, l, r, a) {
  return Wu((t & o) | (n & ~o), e, t, l, r, a)
}
function Gu(e, t, n, o, l, r, a) {
  return Wu(t ^ n ^ o, e, t, l, r, a)
}
function Yu(e, t, n, o, l, r, a) {
  return Wu(n ^ (t | ~o), e, t, l, r, a)
}
function Xu(e) {
  return (function (e) {
    let t,
      n = ''
    const o = 32 * e.length
    for (t = 0; t < o; t += 8) n += String.fromCharCode((e[t >> 5] >>> t % 32) & 255)
    return n
  })(
    (function (e, t) {
      let n, o, l, r, a
      ;(e[t >> 5] |= 128 << t % 32), (e[14 + (((t + 64) >>> 9) << 4)] = t)
      let i = 1732584193,
        s = -271733879,
        u = -1732584194,
        c = 271733878
      for (n = 0; n < e.length; n += 16)
        (o = i),
          (l = s),
          (r = u),
          (a = c),
          (i = Vu(i, s, u, c, e[n], 7, -680876936)),
          (c = Vu(c, i, s, u, e[n + 1], 12, -389564586)),
          (u = Vu(u, c, i, s, e[n + 2], 17, 606105819)),
          (s = Vu(s, u, c, i, e[n + 3], 22, -1044525330)),
          (i = Vu(i, s, u, c, e[n + 4], 7, -176418897)),
          (c = Vu(c, i, s, u, e[n + 5], 12, 1200080426)),
          (u = Vu(u, c, i, s, e[n + 6], 17, -1473231341)),
          (s = Vu(s, u, c, i, e[n + 7], 22, -45705983)),
          (i = Vu(i, s, u, c, e[n + 8], 7, 1770035416)),
          (c = Vu(c, i, s, u, e[n + 9], 12, -1958414417)),
          (u = Vu(u, c, i, s, e[n + 10], 17, -42063)),
          (s = Vu(s, u, c, i, e[n + 11], 22, -1990404162)),
          (i = Vu(i, s, u, c, e[n + 12], 7, 1804603682)),
          (c = Vu(c, i, s, u, e[n + 13], 12, -40341101)),
          (u = Vu(u, c, i, s, e[n + 14], 17, -1502002290)),
          (s = Vu(s, u, c, i, e[n + 15], 22, 1236535329)),
          (i = Uu(i, s, u, c, e[n + 1], 5, -165796510)),
          (c = Uu(c, i, s, u, e[n + 6], 9, -1069501632)),
          (u = Uu(u, c, i, s, e[n + 11], 14, 643717713)),
          (s = Uu(s, u, c, i, e[n], 20, -373897302)),
          (i = Uu(i, s, u, c, e[n + 5], 5, -701558691)),
          (c = Uu(c, i, s, u, e[n + 10], 9, 38016083)),
          (u = Uu(u, c, i, s, e[n + 15], 14, -660478335)),
          (s = Uu(s, u, c, i, e[n + 4], 20, -405537848)),
          (i = Uu(i, s, u, c, e[n + 9], 5, 568446438)),
          (c = Uu(c, i, s, u, e[n + 14], 9, -1019803690)),
          (u = Uu(u, c, i, s, e[n + 3], 14, -187363961)),
          (s = Uu(s, u, c, i, e[n + 8], 20, 1163531501)),
          (i = Uu(i, s, u, c, e[n + 13], 5, -1444681467)),
          (c = Uu(c, i, s, u, e[n + 2], 9, -51403784)),
          (u = Uu(u, c, i, s, e[n + 7], 14, 1735328473)),
          (s = Uu(s, u, c, i, e[n + 12], 20, -1926607734)),
          (i = Gu(i, s, u, c, e[n + 5], 4, -378558)),
          (c = Gu(c, i, s, u, e[n + 8], 11, -2022574463)),
          (u = Gu(u, c, i, s, e[n + 11], 16, 1839030562)),
          (s = Gu(s, u, c, i, e[n + 14], 23, -35309556)),
          (i = Gu(i, s, u, c, e[n + 1], 4, -1530992060)),
          (c = Gu(c, i, s, u, e[n + 4], 11, 1272893353)),
          (u = Gu(u, c, i, s, e[n + 7], 16, -155497632)),
          (s = Gu(s, u, c, i, e[n + 10], 23, -1094730640)),
          (i = Gu(i, s, u, c, e[n + 13], 4, 681279174)),
          (c = Gu(c, i, s, u, e[n], 11, -358537222)),
          (u = Gu(u, c, i, s, e[n + 3], 16, -722521979)),
          (s = Gu(s, u, c, i, e[n + 6], 23, 76029189)),
          (i = Gu(i, s, u, c, e[n + 9], 4, -640364487)),
          (c = Gu(c, i, s, u, e[n + 12], 11, -421815835)),
          (u = Gu(u, c, i, s, e[n + 15], 16, 530742520)),
          (s = Gu(s, u, c, i, e[n + 2], 23, -995338651)),
          (i = Yu(i, s, u, c, e[n], 6, -198630844)),
          (c = Yu(c, i, s, u, e[n + 7], 10, 1126891415)),
          (u = Yu(u, c, i, s, e[n + 14], 15, -1416354905)),
          (s = Yu(s, u, c, i, e[n + 5], 21, -57434055)),
          (i = Yu(i, s, u, c, e[n + 12], 6, 1700485571)),
          (c = Yu(c, i, s, u, e[n + 3], 10, -1894986606)),
          (u = Yu(u, c, i, s, e[n + 10], 15, -1051523)),
          (s = Yu(s, u, c, i, e[n + 1], 21, -2054922799)),
          (i = Yu(i, s, u, c, e[n + 8], 6, 1873313359)),
          (c = Yu(c, i, s, u, e[n + 15], 10, -30611744)),
          (u = Yu(u, c, i, s, e[n + 6], 15, -1560198380)),
          (s = Yu(s, u, c, i, e[n + 13], 21, 1309151649)),
          (i = Yu(i, s, u, c, e[n + 4], 6, -145523070)),
          (c = Yu(c, i, s, u, e[n + 11], 10, -1120210379)),
          (u = Yu(u, c, i, s, e[n + 2], 15, 718787259)),
          (s = Yu(s, u, c, i, e[n + 9], 21, -343485551)),
          (i = Lu(i, o)),
          (s = Lu(s, l)),
          (u = Lu(u, r)),
          (c = Lu(c, a))
      return [i, s, u, c]
    })(
      (function (e) {
        let t
        const n = []
        for (n[(e.length >> 2) - 1] = void 0, t = 0; t < n.length; t += 1) n[t] = 0
        const o = 8 * e.length
        for (t = 0; t < o; t += 8) n[t >> 5] |= (255 & e.charCodeAt(t / 8)) << t % 32
        return n
      })(e),
      8 * e.length
    )
  )
}
function qu(e) {
  return Xu(unescape(encodeURIComponent(e)))
}
function Qu(e) {
  return (function (e) {
    const t = '0123456789abcdef'
    let n,
      o,
      l = ''
    for (o = 0; o < e.length; o += 1)
      (n = e.charCodeAt(o)), (l += t.charAt((n >>> 4) & 15) + t.charAt(15 & n))
    return l
  })(qu(e))
}
zu.__file = 'src/components/Scrollbar/XScroll.vue'
const Zu = (e) => {
    const t = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/='
    let n,
      o,
      l,
      r,
      a,
      i,
      s,
      u = '',
      c = 0
    const d = e.replace(/[^A-Za-z0-9\+\/\=]/g, '')
    for (; c < d.length; )
      (r = t.indexOf(d.charAt(c++))),
        (a = t.indexOf(d.charAt(c++))),
        (i = t.indexOf(d.charAt(c++))),
        (s = t.indexOf(d.charAt(c++))),
        (n = (r << 2) | (a >> 4)),
        (o = ((15 & a) << 4) | (i >> 2)),
        (l = ((3 & i) << 6) | s),
        (u += String.fromCharCode(n)),
        64 != i && (u += String.fromCharCode(o)),
        64 != s && (u += String.fromCharCode(l))
    return (
      (u = (function (e) {
        let t,
          n,
          o,
          l = '',
          r = 0
        for (t = n = o = 0; r < e.length; )
          (t = e.charCodeAt(r)),
            t < 128
              ? ((l += String.fromCharCode(t)), r++)
              : t > 191 && t < 224
                ? ((n = e.charCodeAt(r + 1)),
                  (l += String.fromCharCode(((31 & t) << 6) | (63 & n))),
                  (r += 2))
                : ((n = e.charCodeAt(r + 1)),
                  (o = e.charCodeAt(r + 2)),
                  (l += String.fromCharCode(((15 & t) << 12) | ((63 & n) << 6) | (63 & o))),
                  (r += 3))
        return l
      })(u)),
      u
    )
  },
  Ju = () => new Date(parseInt(Zu('MTczNDQ5OTg4MjA2NQ=='), 10))
const ec = Symbol('HScrollSymbolKey'),
  tc = () => l(ec, { addVScrollDom: () => {}, removeVScrollDom: () => {}, syncTop: () => {} }),
  nc = ['data-scroll-active']
var oc = e({
  __name: 'YScroll',
  props: { onlyAutoShow: { type: Boolean }, notShowAuto: { type: Boolean } },
  setup(e) {
    const t = e,
      n = me(),
      o = v(() => `${n.props.prefixCls}`),
      l = h(null),
      r = h(null),
      a = h(!1),
      i = v(() => {
        const e = `${n.scrollBarSize.value || 15}px`
        return { width: e, minWidth: e, maxWidth: e }
      }),
      s = we() || xe(),
      u = v(() => 0 === n.scrollBarSize.value),
      c = v(() => ({
        [`${o.value}-vertical-scroll`]: !0,
        [`${o.value}-vertical-scroll-hidden`]: 0 === n.scrollBarSize.value,
        [`${o.value}-scrollbar-active`]: a.value,
        [`${o.value}-apple-scroll`]: s
      })),
      p = v(
        () =>
          n.showVerticalScrollbar.value &&
          (!t.onlyAutoShow || u.value) &&
          (!t.notShowAuto || !u.value)
      ),
      f = v(() => {
        const e = `${n.scrollBarSize.value || 15}px`
        return { height: `${n.viewportHeight.value || 15}px`, width: e, minWidth: e, maxWidth: e }
      }),
      { addVScrollDom: b, removeVScrollDom: C } = tc()
    let S = null
    const E = () => {
      u.value &&
        (clearTimeout(S),
        Eu(r.value, `${o.value}-scrolling`),
        (S = setTimeout(() => {
          ku(r.value, `${o.value}-scrolling`)
        }, 500)))
    }
    return (
      M(() => {
        d(
          l,
          () => {
            l.value &&
              (C(l.value),
              l.value.removeEventListener('scroll', E),
              b(l.value, !0),
              l.value.addEventListener('scroll', E, { passive: !0 }))
          },
          { immediate: !0 }
        )
      }),
      R(() => {
        clearTimeout(S), l.value && (C(l.value), l.value.removeEventListener('scroll', E))
      }),
      (e, t) =>
        _(
          (m(),
          y(
            'div',
            {
              ref_key: 'rootRef',
              ref: r,
              class: g(c.value),
              'aria-hidden': 'true',
              style: w(i.value),
              onMousedown: t[0] || (t[0] = (e) => (a.value = !0)),
              onMouseenter: t[1] || (t[1] = (e) => (a.value = !0)),
              onTouchstartPassive: t[2] || (t[2] = (e) => (a.value = !0)),
              onMouseleave: t[3] || (t[3] = (e) => (a.value = !1)),
              onTouchend: t[4] || (t[4] = (e) => (a.value = !1))
            },
            [
              x(
                'div',
                {
                  key: 'center',
                  ref_key: 'scrollViewportRef',
                  ref: l,
                  class: g(`${o.value}-vertical-scroll-viewport`),
                  style: w(i.value),
                  'data-scroll-active': a.value
                },
                [
                  x(
                    'div',
                    { class: g(`${o.value}-body-vertical-scroll-container`), style: w(f.value) },
                    null,
                    6
                  )
                ],
                14,
                nc
              )
            ],
            38
          )),
          [[O, p.value]]
        )
    )
  }
})
oc.__file = 'src/components/Scrollbar/YScroll.vue'
var lc = e({
  name: 'STableBody',
  directives: { resize: Gr },
  components: {
    BodyRows: Fu,
    Empty: te,
    RenderVNode: gs,
    RenderSlot: ys,
    HorizontalScroll: zu,
    YScroll: oc
  },
  inheritAttrs: !1,
  props: {
    prefixCls: String,
    wrapText: { type: Boolean, default: !1 },
    bodyScrollWidth: { type: Number },
    bodyWidth: { type: Number },
    bodyHeight: Number,
    height: { type: [Number, String] },
    scrollX: [Number, String],
    summaryFixed: [String, Boolean],
    emptyText: Function,
    summary: Function
  },
  emits: [
    'scroll',
    'scrollLeft',
    'scrollTop',
    'update:bodyWidth',
    'update:bodyHeight',
    'update:bodyScrollWidth',
    'keydown'
  ],
  slots: Object,
  setup(e, { emit: t, attrs: l, expose: r }) {
    const a = me(),
      i = qi(),
      s = h(),
      u = h(),
      c = h(),
      p = h(),
      f = h(),
      m = h(),
      y = h(),
      g = h(),
      w = h(0),
      x = v(() => a.leftColumns.value),
      b = v(() => a.centerColumns.value),
      C = v(() => a.rightColumns.value),
      S = v(() => 4 !== a.status.value.code),
      E = v(() => a.props.tooltipDelay),
      k = h(),
      { hoverColumnKey: _, hoverRowKey: K } = Qe(),
      { getPopupContainer: I, popupContainerHeight: O, popupContainerWidth: $ } = Xr(),
      { open: P } = (function ({ hoverColumnKey: e, hoverRowKey: t, tooltipDelay: n }) {
        const o = h(!1)
        let l
        return (
          d([e, t], ([e]) => {
            var t
            clearTimeout(l),
              (o.value = !1),
              void 0 !== e &&
                (l = setTimeout(
                  () => {
                    o.value = !0
                  },
                  null !== (t = n.value) && void 0 !== t ? t : 200
                ))
          }),
          { open: o }
        )
      })({ hoverColumnKey: _, hoverRowKey: K, tooltipDelay: E }),
      T = n(),
      j = h(),
      A = h({ clientX: 0, clientY: 0, scrollLeft: 0, scrollTop: 0 }),
      H = () => {
        const t = k.value
        ;(t.style.display = 'none'),
          (t.style.opacity = '0'),
          (t.style.left = '0px'),
          (t.style.top = '0px'),
          (t.style.height = '1px'),
          (t.style.maxWidth = e.bodyWidth - 4 + 'px')
      },
      D = () => {
        const { clientX: e, clientY: t, scrollLeft: n, scrollTop: o } = A.value,
          l = j.value,
          r = a.scrollLeft.value,
          i = 'center' === l ? r - n : 0,
          s = a.scrollTop.value - o,
          u = k.value
        if (!l || !u) return
        u.style.display = 'block'
        const c = u.children[0],
          d = $.value,
          p = O.value,
          v = Math.min(u.scrollHeight, c.scrollHeight, p)
        ;(u.style.opacity = '1'), (u.style.height = `${v}px`)
        let f = e - i,
          h = t - s
        h + v > p && (h = p - v - 2), (h = Math.max(h, 0))
        const m = u.offsetWidth
        f + m > d && (f = d - m),
          (f = Math.max(f, 0)),
          (u.style.left = `${f}px`),
          (u.style.top = `${h}px`)
      },
      F = v(() => a.showVerticalScrollbar.value),
      B = v(() => a.showHorizontalScrollbar.value)
    d(
      [a.centerWidth, a.rightWidth, () => e.bodyWidth, a.scrollTop, a.scrollLeft],
      () => {
        D()
      },
      { flush: 'post' }
    )
    let N
    br(k, () => {
      ;(j.value = null), H()
    })
    ;((e) => {
      o(Gi, e)
    })({
      onBodyCellContextmenu: (e, t, n) => {
        if (a.props.hasContextmenuPopup) {
          const { clientX: o, clientY: l } = e,
            r = k.value,
            { left: s, top: u } = r.parentElement.getBoundingClientRect()
          H(),
            (j.value = n),
            (T.value = () =>
              i.contextmenuPopup({
                event: e,
                ...t,
                hidePopup: () => {
                  ;(j.value = null), H()
                }
              })),
            (A.value = {
              clientX: o - s,
              clientY: l - u,
              scrollLeft: a.scrollLeft.value,
              scrollTop: a.scrollTop.value
            }),
            clearTimeout(N),
            (N = setTimeout(() => {
              D()
            })),
            e.preventDefault()
        }
      },
      bodyRef: u,
      tooltipOpen: P,
      dragRowPlaceholderRef: s
    }),
      r({ bodyRef: u }),
      R(() => {
        clearTimeout(N), clearTimeout(undefined)
      })
    const { addHScrollDom: z, removeHScrollDom: L } = Nu(),
      { addVScrollDom: W, removeVScrollDom: V } = tc()
    M(() => {
      d(
        m,
        (e, t) => {
          L(t), z(e)
        },
        { flush: 'post', immediate: !0 }
      ),
        d(
          g,
          (e, t) => {
            L(t), z(e)
          },
          { flush: 'post', immediate: !0 }
        ),
        d(
          y,
          (e, t) => {
            V(t), W(e)
          },
          { flush: 'post', immediate: !0 }
        )
    }),
      R(() => {
        L(m.value), L(g.value), V(y.value)
      })
    const G = h(0),
      Y = h(0),
      X = v(() => {
        const e = `${a.showVerticalScrollbar.value ? a.scrollBarSize.value : 0}px`
        return {
          display: '0px' === e ? 'none' : 'block',
          width: e,
          minWidth: e,
          maxWidth: e,
          position: 'sticky',
          right: `-${e}`
        }
      }),
      q = v(() => ({
        width: `calc(100% + ${a.showVerticalScrollbar.value ? a.scrollBarSize.value : 0}px)`,
        overflowX: 'hidden',
        overflowY: 'auto',
        height: '100%'
      })),
      Q = v(() => 0 === a.pageData.value.length),
      Z = v(() =>
        e.bodyWidth - a.rightWidth.value > a.leftWidth.value
          ? { position: 'absolute', left: `${a.leftWidth.value}px`, height: '100%' }
          : { display: 'none' }
      ),
      J = v(() =>
        a.rightWidth.value
          ? { position: 'absolute', left: e.bodyWidth - a.rightWidth.value + 'px', height: '100%' }
          : { display: 'none' }
      ),
      ee = v(() => ({
        [`${e.prefixCls}-body`]: !0,
        [`${e.prefixCls}-unselectable`]: !1 !== a.props.rangeSelection
      })),
      ne = v(() => ({
        [`${e.prefixCls}-fix-left`]: !0,
        [`${e.prefixCls}-no-columns`]: !x.value.length
      })),
      oe = v(() => ({
        [`${e.prefixCls}-fix-right`]: !0,
        [`${e.prefixCls}-no-columns`]: !C.value.length
      })),
      le = v(() => ({
        [`${e.prefixCls}-center`]: !0,
        [`${e.prefixCls}-no-columns`]: !b.value.length
      })),
      re = v(() => ({ [`${e.prefixCls}-center-viewport`]: !0 })),
      ae = v(() => ({ [`${e.prefixCls}-center-container`]: !0 })),
      ie = v(() => a.viewportHeight.value + (e.summaryFixed ? Y.value : w.value + Y.value)),
      se = v(() => ({ width: `${a.centerWidth.value}px`, height: `${ie.value}px` })),
      ue = v(() => ({ height: `calc(100% + ${a.scrollBarSize.value || 15}px)` })),
      ce = v(() => ({
        height: `${ie.value}px`,
        width: `${a.bodyMaxWidth.value}px`,
        minWidth: '100%'
      })),
      de = v(() => ({
        height: `${ie.value}px`,
        overflow: 'hidden',
        transform: 'translateZ(0)',
        minHeight: '100%'
      })),
      pe = v(() => ({
        ...l.style,
        maxHeight: 'number' == typeof e.height ? `${e.height}px` : e.height,
        overflowY: 'hidden'
      })),
      ve = v(() => ({
        height: a.showHorizontalScrollbar.value
          ? `calc(100% + ${a.scrollBarSize.value || 15}px)`
          : 'calc(100%)',
        zIndex: 'unset !important',
        overflowX: a.showHorizontalScrollbar.value ? 'auto' : 'hidden',
        overflowY: 'hidden'
      })),
      fe = v(() => ({ height: `${ie.value}px` })),
      he = v(() => {
        const e = `${a.leftWidth.value}px`
        return { width: e, minWidth: e, maxWidth: e, height: `${ie.value}px` }
      }),
      ye = v(() => {
        const e = `${a.rightWidth.value}px`
        return { width: e, minWidth: e, maxWidth: e, height: `${ie.value}px` }
      }),
      ge = v(() => ({
        [`${e.prefixCls}-summary`]: !0,
        [`${e.prefixCls}-position-absolute`]: !Q.value
      })),
      we = v(() => [
        ge.value,
        `${e.prefixCls}-summary-fixed`,
        `${e.prefixCls}-summary-fixed-${e.summaryFixed}`
      ]),
      xe = v(() => {
        const t = { height: `${w.value}px` }
        return Object.assign(
          t,
          e.summaryFixed
            ? B.value
              ? { borderTop: 'none' }
              : {}
            : { position: 'absolute', bottom: 0, width: `${e.bodyWidth}px`, borderTop: 'none' }
        )
      }),
      be = v(() => {
        if ('object' == typeof a.props.sticky) {
          const { offsetHeader: e = 0, topSummary: t = !1 } = a.props.sticky
          return t
            ? { ...xe.value, position: 'sticky', top: `${e + a.realHeaderHeight.value}px` }
            : xe.value
        }
        return xe.value
      }),
      Ce = v(() => ({ width: `${e.bodyWidth}px` }))
    return {
      bodyContainerStyle: ve,
      measureDomStyle: v(() => ({
        width: '100%',
        height: '100%!important',
        position: 'absolute!important',
        fontSize: '100px!important',
        opacity: '0.1!important',
        textAlign: 'center!important',
        top: '0px!important',
        left: '0px!important',
        pointerEvents: 'none',
        display: 'block!important',
        color: '#000000!important',
        margin: '0px!important',
        padding: '0px!important',
        transform: 'unset!important',
        visibility: 'visible!important',
        zIndex: '999!important'
      })),
      isEmpty: Q,
      emptyStyle: Ce,
      handleEmptyHeight: (e) => {
        Y.value = e.detail.height
      },
      bodyClass: ee,
      fixLeftClass: ne,
      fixRightClass: oe,
      centerClass: le,
      containerClass: ae,
      summaryViewportClass: re,
      summaryClass: ge,
      rightStyle: ye,
      centerStyle: fe,
      leftStyle: he,
      summaryViewportStyle: ue,
      containerStyle: se,
      summaryStyle: xe,
      viewportHeight: ie,
      leftColumns: x,
      centerColumns: b,
      rightColumns: C,
      bodyInnerWidth: G,
      handleBodyInnerResize: (e) => {
        G.value = e.detail.width
      },
      handleBodyScrollResize: (e) => {
        t('update:bodyScrollWidth', e.detail.width)
      },
      bodyRef: u,
      bodyInnerRef: c,
      viewportRef: f,
      summaryViewportRef: m,
      handleResize: (e) => {
        w.value = e.detail.height
      },
      bodyStyle: pe,
      handleBodyResize: (e) => {
        t('update:bodyWidth', e.detail.width), t('update:bodyHeight', e.detail.height)
      },
      emptyImage:
        'object' == typeof te.PRESENTED_IMAGE_SIMPLE
          ? U(te.PRESENTED_IMAGE_SIMPLE)
          : te.PRESENTED_IMAGE_SIMPLE,
      scrollLayerStyle: ce,
      getRowClassName: (e, t) => {
        const n = a.props.rowClassName
        return 'function' == typeof n ? n(e, t) : n
      },
      showWatermark: S,
      dragRowPlaceholderRef: s,
      leftShadowStyle: Z,
      rightShadowStyle: J,
      fixedSummaryClass: we,
      scrollLayerRef: p,
      scrollbarStyle: X,
      topSummaryStyle: be,
      popupTarget: k,
      popupContent: T,
      popupContentPos: j,
      handleContextmenuPopupResize: () => {
        D()
      },
      handleDragStart: (e) => {
        if (e.target instanceof HTMLImageElement) return e.preventDefault(), !1
      },
      handleKeydown: (e) => {
        t('keydown', e)
      },
      bodyViewportStyle: q,
      bodyViewportRef: y,
      bodyContainerRef: g,
      rowsHeightStyle: de,
      showYScrollbar: F,
      getPopupContainer: I
    }
  }
})
const rc = {
  style: { width: '100%', overflow: 'hidden', position: 'relative', transform: 'translateZ(0)' }
}
;(lc.render = function (e, n, o, l, r, i) {
  const s = L('RenderVNode'),
    u = L('RenderSlot'),
    c = L('BodyRows'),
    d = L('Empty'),
    p = L('YScroll'),
    v = L('HorizontalScroll'),
    f = k('resize')
  return (
    m(),
    y(
      a,
      null,
      [
        A(u, null, {
          default: F(() => [
            e.summary && 'top' === e.summaryFixed
              ? (m(),
                y(
                  'div',
                  { key: 'summary', class: g(e.fixedSummaryClass), style: w(e.topSummaryStyle) },
                  [
                    x(
                      'div',
                      { class: g(e.summaryViewportClass), style: w(e.summaryViewportStyle) },
                      [
                        x(
                          'div',
                          {
                            ref: 'summaryViewportRef',
                            class: g(`${e.prefixCls}-summary-container`),
                            style: { height: 'calc(100% + 15px)' }
                          },
                          [
                            _(
                              (m(),
                              y(
                                'div',
                                {
                                  onResizeheight:
                                    n[0] ||
                                    (n[0] = (...t) => e.handleResize && e.handleResize(...t))
                                },
                                [A(s, { vnode: e.summary }, null, 8, ['vnode'])],
                                32
                              )),
                              [[f, void 0, 'height']]
                            )
                          ],
                          2
                        ),
                        x(
                          'div',
                          {
                            style: w(e.leftShadowStyle),
                            class: g(`${e.prefixCls}-cell-shadow-left`)
                          },
                          null,
                          6
                        ),
                        x(
                          'div',
                          {
                            style: w(e.rightShadowStyle),
                            class: g(`${e.prefixCls}-cell-shadow-right`)
                          },
                          null,
                          6
                        ),
                        x(
                          'div',
                          {
                            class: g(`${e.prefixCls}-summary-scrollbar`),
                            style: w(e.scrollbarStyle)
                          },
                          null,
                          6
                        )
                      ],
                      6
                    )
                  ],
                  6
                ))
              : C('v-if', !0)
          ]),
          _: 1
        }),
        _(
          (m(),
          y(
            'div',
            {
              key: 'body',
              ref: 'bodyRef',
              class: g(e.bodyClass),
              style: w(e.bodyStyle),
              onDragstart: n[7] || (n[7] = (...t) => e.handleDragStart && e.handleDragStart(...t)),
              onKeydown: n[8] || (n[8] = (...t) => e.handleKeydown && e.handleKeydown(...t))
            },
            [
              x('div', rc, [
                (m(),
                K(
                  B,
                  { to: e.getPopupContainer() },
                  [
                    x(
                      'div',
                      { ref: 'popupTarget', class: g(`${e.prefixCls}-body-contextmenu-container`) },
                      [
                        _(
                          (m(),
                          y(
                            'div',
                            {
                              class: g(`${e.prefixCls}-body-contextmenu-container-inner`),
                              onResize:
                                n[1] ||
                                (n[1] = (...t) =>
                                  e.handleContextmenuPopupResize &&
                                  e.handleContextmenuPopupResize(...t))
                            },
                            [(m(), K(I(e.popupContent)))],
                            34
                          )),
                          [[f]]
                        )
                      ],
                      2
                    )
                  ],
                  8,
                  ['to']
                )),
                x(
                  'div',
                  {
                    ref: 'bodyViewportRef',
                    class: g(`${e.prefixCls}-body-viewport-container`),
                    style: w(e.bodyViewportStyle)
                  },
                  [
                    x(
                      'div',
                      { style: w(e.rowsHeightStyle) },
                      [
                        x(
                          'div',
                          {
                            ref: 'bodyContainerRef',
                            class: g(`${e.prefixCls}-body-container`),
                            style: w(e.bodyContainerStyle)
                          },
                          [
                            x(
                              'div',
                              { key: 'left', class: g(e.fixLeftClass), style: w(e.leftStyle) },
                              [
                                e.leftColumns.length
                                  ? (m(),
                                    K(
                                      c,
                                      {
                                        key: 0,
                                        'get-row-class-name': e.getRowClassName,
                                        type: 'left',
                                        'prefix-cls': e.prefixCls,
                                        'wrap-text': e.wrapText
                                      },
                                      null,
                                      8,
                                      ['get-row-class-name', 'prefix-cls', 'wrap-text']
                                    ))
                                  : (m(),
                                    y(
                                      'div',
                                      { key: 1, class: g(`${e.prefixCls}-cell-shadow-left`) },
                                      null,
                                      2
                                    )),
                                e.summary && !e.summaryFixed
                                  ? (m(),
                                    y(
                                      'div',
                                      {
                                        key: 'summary',
                                        class: g(e.summaryClass),
                                        style: w(e.summaryStyle)
                                      },
                                      [
                                        x(
                                          'div',
                                          {
                                            class: g(e.summaryViewportClass),
                                            style: w(e.summaryViewportStyle)
                                          },
                                          [
                                            x(
                                              'div',
                                              {
                                                ref: 'summaryViewportRef',
                                                class: g(`${e.prefixCls}-summary-container`)
                                              },
                                              [
                                                _(
                                                  (m(),
                                                  y(
                                                    'div',
                                                    {
                                                      onResizeheight:
                                                        n[2] ||
                                                        (n[2] = (...t) =>
                                                          e.handleResize && e.handleResize(...t))
                                                    },
                                                    [
                                                      A(s, { vnode: e.summary }, null, 8, ['vnode'])
                                                    ],
                                                    32
                                                  )),
                                                  [[f, void 0, 'height']]
                                                )
                                              ],
                                              2
                                            ),
                                            x(
                                              'div',
                                              {
                                                style: w(e.leftShadowStyle),
                                                class: g(`${e.prefixCls}-cell-shadow-left`)
                                              },
                                              null,
                                              6
                                            ),
                                            x(
                                              'div',
                                              {
                                                style: w(e.rightShadowStyle),
                                                class: g(`${e.prefixCls}-cell-shadow-right`)
                                              },
                                              null,
                                              6
                                            )
                                          ],
                                          6
                                        )
                                      ],
                                      6
                                    ))
                                  : C('v-if', !0)
                              ],
                              6
                            ),
                            x(
                              'div',
                              { key: 'center', class: g(e.centerClass), style: w(e.centerStyle) },
                              [
                                x(
                                  'div',
                                  { class: g(e.containerClass), style: w(e.containerStyle) },
                                  [
                                    e.centerColumns.length
                                      ? (m(),
                                        K(
                                          c,
                                          {
                                            key: 0,
                                            'get-row-class-name': e.getRowClassName,
                                            'prefix-cls': e.prefixCls,
                                            'wrap-text': e.wrapText,
                                            type: 'center'
                                          },
                                          null,
                                          8,
                                          ['get-row-class-name', 'prefix-cls', 'wrap-text']
                                        ))
                                      : C('v-if', !0)
                                  ],
                                  6
                                )
                              ],
                              6
                            ),
                            x(
                              'div',
                              { key: 'right', class: g(e.fixRightClass), style: w(e.rightStyle) },
                              [
                                e.rightColumns.length
                                  ? (m(),
                                    K(
                                      c,
                                      {
                                        key: 0,
                                        'get-row-class-name': e.getRowClassName,
                                        'prefix-cls': e.prefixCls,
                                        'wrap-text': e.wrapText,
                                        type: 'right'
                                      },
                                      null,
                                      8,
                                      ['get-row-class-name', 'prefix-cls', 'wrap-text']
                                    ))
                                  : (m(),
                                    y(
                                      'div',
                                      { key: 1, class: g(`${e.prefixCls}-cell-shadow-right`) },
                                      null,
                                      2
                                    ))
                              ],
                              6
                            ),
                            x(
                              'span',
                              {
                                ref: 'dragRowPlaceholderRef',
                                class: g(`${e.prefixCls}-drag-placeholder`)
                              },
                              null,
                              2
                            )
                          ],
                          6
                        )
                      ],
                      4
                    ),
                    e.isEmpty
                      ? (m(),
                        y(
                          'div',
                          { key: 'empty', class: g(`${e.prefixCls}-empty-container`) },
                          [
                            _(
                              (m(),
                              y(
                                'div',
                                {
                                  style: { padding: '1px' },
                                  onResizeheight:
                                    n[3] ||
                                    (n[3] = (...t) =>
                                      e.handleEmptyHeight && e.handleEmptyHeight(...t))
                                },
                                [
                                  A(
                                    s,
                                    { vnode: e.emptyText },
                                    {
                                      default: F(() => [
                                        A(d, null, {
                                          image: F(() => [(m(), K(I(e.emptyImage)))]),
                                          _: 1
                                        })
                                      ]),
                                      _: 1
                                    },
                                    8,
                                    ['vnode']
                                  )
                                ],
                                32
                              )),
                              [[f, void 0, 'height']]
                            )
                          ],
                          2
                        ))
                      : C('v-if', !0)
                  ],
                  6
                ),
                _(
                  (m(),
                  y(
                    'div',
                    {
                      style: w(e.measureDomStyle),
                      onResize:
                        n[4] || (n[4] = (...t) => e.handleBodyResize && e.handleBodyResize(...t))
                    },
                    [G(t(e.showWatermark ? '' : ''), 1)],
                    36
                  )),
                  [[f]]
                ),
                _(
                  x(
                    'div',
                    {
                      class: g(`${e.prefixCls}-body-scroll-measure`),
                      style: w(`min-width: ${e.bodyInnerWidth}px`),
                      onResizewidth:
                        n[5] ||
                        (n[5] = (...t) =>
                          e.handleBodyScrollResize && e.handleBodyScrollResize(...t))
                    },
                    null,
                    38
                  ),
                  [[f, void 0, 'width']]
                ),
                _(
                  x(
                    'div',
                    {
                      class: g(`${e.prefixCls}-body-inner-measure`),
                      style: w(`min-width: ${e.scrollX}px`),
                      onResizewidth:
                        n[6] ||
                        (n[6] = (...t) => e.handleBodyInnerResize && e.handleBodyInnerResize(...t))
                    },
                    null,
                    38
                  ),
                  [[f, void 0, 'width']]
                )
              ]),
              A(p, { style: w(`height: ${e.bodyHeight}px`) }, null, 8, ['style'])
            ],
            38
          )),
          [[f, void 0, 'height']]
        ),
        A(v),
        A(u, null, {
          default: F(() => [
            e.summary && 'bottom' === e.summaryFixed
              ? (m(),
                y(
                  'div',
                  { key: 'summary', class: g(e.fixedSummaryClass), style: w(e.summaryStyle) },
                  [
                    x(
                      'div',
                      { class: g(e.summaryViewportClass), style: w(e.summaryViewportStyle) },
                      [
                        x(
                          'div',
                          {
                            ref: 'summaryViewportRef',
                            class: g(`${e.prefixCls}-summary-container`),
                            style: { height: 'calc(100% + 15px)' }
                          },
                          [
                            _(
                              (m(),
                              y(
                                'div',
                                {
                                  onResizeheight:
                                    n[9] ||
                                    (n[9] = (...t) => e.handleResize && e.handleResize(...t))
                                },
                                [A(s, { vnode: e.summary }, null, 8, ['vnode'])],
                                32
                              )),
                              [[f, void 0, 'height']]
                            )
                          ],
                          2
                        ),
                        x(
                          'div',
                          {
                            style: w(e.leftShadowStyle),
                            class: g(`${e.prefixCls}-cell-shadow-left`)
                          },
                          null,
                          6
                        ),
                        x(
                          'div',
                          {
                            style: w(e.rightShadowStyle),
                            class: g(`${e.prefixCls}-cell-shadow-right`)
                          },
                          null,
                          6
                        ),
                        x(
                          'div',
                          {
                            class: g(`${e.prefixCls}-summary-scrollbar`),
                            style: w(e.scrollbarStyle)
                          },
                          null,
                          6
                        )
                      ],
                      6
                    )
                  ],
                  6
                ))
              : C('v-if', !0)
          ]),
          _: 1
        })
      ],
      64
    )
  )
}),
  (lc.__file = 'src/components/Body/Body.vue')
var ac = e({
  name: 'HeaderCellTitle',
  props: { column: { type: Object, default: () => ({}) }, prefixCls: String, wrapText: Boolean },
  setup(e) {
    const t = qi(),
      n = me(),
      o = l(ui, !1),
      r = v(() =>
        n.sorterStates.value.map(({ column: e, sortOrder: t }) => ({ column: e, order: t }))
      ),
      s = v(() =>
        W(a, [
          b(t, 'headerCell', { title: e.column.title, column: e.column.originColumn }, () => {
            var t, n
            return [
              'function' == typeof e.column.title
                ? e.column.title({
                    sortColumns: r.value,
                    sortColumn: null === (t = r.value[0]) || void 0 === t ? void 0 : t.column,
                    sortOrder: null === (n = r.value[0]) || void 0 === n ? void 0 : n.order
                  })
                : e.column.title
            ]
          })
        ])
      )
    return {
      tableSlotsContext: t,
      isVNode: i,
      title: s,
      autoHeight: o,
      altTitle: v(() =>
        e.column.showTitle && 'string' == typeof e.column.title ? e.column.title : ''
      )
    }
  }
})
const ic = ['title']
;(ac.render = function (e, t, n, o, l, r) {
  return (
    m(),
    y(
      'span',
      {
        key: String('headerCell' in e.tableSlotsContext),
        class: g({
          [`${e.prefixCls}-header-cell-title-inner`]: !0,
          [`${e.prefixCls}-cell-wrap-text`]: e.wrapText,
          [`${e.prefixCls}-cell-text-ellipsis`]: !1 !== e.column.ellipsis && !e.autoHeight
        }),
        title: e.altTitle,
        style: w(`text-align: ${e.column.align}`)
      },
      [(m(), K(I(e.title)))],
      14,
      ic
    )
  )
}),
  (ac.__file = 'src/components/Header/HeaderCellTitle.vue')
var sc = {
  icon: {
    tag: 'svg',
    attrs: { viewBox: '0 0 1024 1024', focusable: 'false' },
    children: [
      {
        tag: 'path',
        attrs: {
          d: 'M840.4 300H183.6c-19.7 0-30.7 20.8-18.5 35l328.4 380.8c9.4 10.9 27.5 10.9 37 0L858.9 335c12.2-14.2 1.2-35-18.5-35z'
        }
      }
    ]
  },
  name: 'caret-down',
  theme: 'outlined'
}
function uc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? Object(arguments[t]) : {},
      o = Object.keys(n)
    'function' == typeof Object.getOwnPropertySymbols &&
      (o = o.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable
        })
      )),
      o.forEach(function (t) {
        cc(e, t, n[t])
      })
  }
  return e
}
function cc(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  )
}
var dc = function (e, t) {
  var n = uc({}, e, t.attrs)
  return A(yu, uc({}, n, { icon: sc }), null)
}
;(dc.displayName = 'CaretDownOutlined'), (dc.inheritAttrs = !1)
var pc = dc,
  vc = {
    icon: {
      tag: 'svg',
      attrs: { viewBox: '0 0 1024 1024', focusable: 'false' },
      children: [
        {
          tag: 'path',
          attrs: {
            d: 'M858.9 689L530.5 308.2c-9.4-10.9-27.5-10.9-37 0L165.1 689c-12.2 14.2-1.2 35 18.5 35h656.8c19.7 0 30.7-20.8 18.5-35z'
          }
        }
      ]
    },
    name: 'caret-up',
    theme: 'outlined'
  }
function fc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? Object(arguments[t]) : {},
      o = Object.keys(n)
    'function' == typeof Object.getOwnPropertySymbols &&
      (o = o.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable
        })
      )),
      o.forEach(function (t) {
        hc(e, t, n[t])
      })
  }
  return e
}
function hc(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  )
}
var mc = function (e, t) {
  var n = fc({}, e, t.attrs)
  return A(yu, fc({}, n, { icon: vc }), null)
}
;(mc.displayName = 'CaretUpOutlined'), (mc.inheritAttrs = !1)
var yc = e({
  name: 'STableHeaderSorter',
  components: { CaretDownOutlined: pc, CaretUpOutlined: mc, HeaderCellTitle: ac },
  inheritAttrs: !1,
  props: {
    column: { type: Object, default: () => ({}) },
    columnKey: { type: [Number, String] },
    sorterState: Object,
    sorterOrder: [String, Boolean],
    sortDirections: Array,
    nextSortOrder: String,
    wrapText: Boolean,
    showFilter: Boolean
  },
  setup(e) {
    const t = me(),
      n = v(() => e.sortDirections.includes(Ci)),
      o = v(() => e.sortDirections.includes(Si)),
      l = v(() => t.props.prefixCls),
      r = v(() => ({
        [`${l.value}-column-sorter`]: !0,
        [`${l.value}-column-sorter-full`]: n.value && o.value
      })),
      a = v(() => ({ [`${l.value}-column-sorter-up`]: !0, active: e.sorterOrder === Ci })),
      i = v(() => ({ [`${l.value}-column-sorter-down`]: !0, active: e.sorterOrder === Si }))
    return {
      showUpNode: n,
      showDownNode: o,
      className: r,
      prefixCls: l,
      upClass: a,
      downClass: i,
      tableContext: t
    }
  }
})
;(yc.render = function (e, t, n, o, l, r) {
  const a = L('HeaderCellTitle'),
    i = L('CaretUpOutlined'),
    s = L('CaretDownOutlined')
  return (
    m(),
    y(
      'div',
      {
        class: g({
          [`${e.prefixCls}-header-cell-title`]: !0,
          [`${e.prefixCls}-header-cell-filter-title`]: e.showFilter
        })
      },
      [
        A(a, { column: e.column, 'wrap-text': e.wrapText, 'prefix-cls': e.prefixCls }, null, 8, [
          'column',
          'wrap-text',
          'prefix-cls'
        ]),
        e.column.sorter
          ? (m(),
            y(
              'span',
              { key: 0, class: g(e.className) },
              [
                x(
                  'span',
                  { class: g(`${e.prefixCls}-column-sorter-inner`) },
                  [
                    e.showUpNode
                      ? (m(), K(i, { key: 0, class: g(e.upClass) }, null, 8, ['class']))
                      : C('v-if', !0),
                    e.showDownNode
                      ? (m(), K(s, { key: 1, class: g(e.downClass) }, null, 8, ['class']))
                      : C('v-if', !0)
                  ],
                  2
                )
              ],
              2
            ))
          : C('v-if', !0)
      ],
      2
    )
  )
}),
  (yc.__file = 'src/components/Header/Sorter.vue')
let gc = !1
try {
  const e = Object.defineProperty({}, 'passive', {
    get() {
      gc = !0
    }
  })
  window.addEventListener('testPassive', null, e),
    window.removeEventListener('testPassive', null, e)
} catch (e) {
  // console.error(e)
}
var wc = gc
function xc(e, t, n, o) {
  if (e.addEventListener) {
    let l = o
    void 0 !== l ||
      !wc ||
      ('touchstart' !== t && 'touchmove' !== t && 'wheel' !== t) ||
      (l = { passive: !1 }),
      e.addEventListener(t, n, l)
  }
  return {
    remove: () => {
      e.removeEventListener && e.removeEventListener(t, n)
    }
  }
}
const bc = { start: 'mousedown', move: 'mousemove', stop: 'mouseup' },
  Cc = { start: 'touchstart', move: 'touchmove', stop: 'touchend' }
var Sc = e({
  name: 'DragHandle',
  props: {
    prefixCls: String,
    minWidth: { type: Number, default: 50 },
    maxWidth: { type: Number, default: 1 / 0 },
    column: { type: Object, default: void 0 }
  },
  setup(e) {
    let t = 0,
      n = { remove: () => {} },
      o = { remove: () => {} }
    const l = me(),
      r = () => {
        n.remove(), o.remove()
      }
    f(() => {
      r()
    })
    const a = v(() => ('number' != typeof e.minWidth || isNaN(e.minWidth) ? 50 : e.minWidth)),
      i = v(() => ('number' != typeof e.maxWidth || isNaN(e.maxWidth) ? 1 / 0 : e.maxWidth))
    let s = 0
    const u = h(!1)
    let c
    const d = (n, o) => {
        let r = 0
        r = n.touches
          ? n.touches.length
            ? n.touches[0].pageX
            : n.changedTouches[0].pageX
          : n.pageX
        const u = t - r
        let d = Math.max(s - u, a.value)
        ;(d = Math.min(d, i.value)),
          pi.cancel(c),
          (c = pi(() => {
            var t
            null === (t = l.onResizeColumn) ||
              void 0 === t ||
              t.call(l, d, e.column.originColumn, o)
          }))
      },
      p = (e) => {
        d(e, 'move')
      },
      m = (e) => {
        ;(u.value = !1), d(e, 'end'), r()
      },
      y = H(),
      g = (a, i) => {
        var c
        ;(u.value = !0),
          r(),
          (s = y.vnode.el.parentNode.offsetWidth),
          (a instanceof MouseEvent && 1 !== a.which) ||
            (null === (c = l.onResizeColumn) ||
              void 0 === c ||
              c.call(l, s, e.column.originColumn, 'start'),
            a.stopPropagation && a.stopPropagation(),
            (t = a.touches ? a.touches[0].pageX : a.pageX),
            (n = xc(document.documentElement, i.move, p)),
            (o = xc(document.documentElement, i.stop, m)))
      }
    return {
      handleDown: (e) => {
        g(e, bc)
      },
      handleTouchDown: (e) => {
        g(e, Cc)
      },
      dragging: u
    }
  }
})
;(Sc.render = function (e, t, n, o, l, r) {
  return (
    m(),
    y(
      'div',
      {
        class: g(`${e.prefixCls}-resize-handle ${e.dragging ? 'dragging' : ''}`),
        onMousedown:
          t[0] || (t[0] = P((...t) => e.handleDown && e.handleDown(...t), ['stop', 'prevent'])),
        onTouchstartPassive:
          t[1] || (t[1] = P((...t) => e.handleTouchDown && e.handleTouchDown(...t), ['stop'])),
        onClick: t[2] || (t[2] = P(() => {}, ['stop', 'prevent']))
      },
      [
        b(e.$slots, 'default', {}, () => [
          x('div', { class: g(`${e.prefixCls}-resize-handle-line`) }, null, 2)
        ])
      ],
      34
    )
  )
}),
  (Sc.__file = 'src/components/Header/DragHandle.vue')
var Rc = {
  icon: {
    tag: 'svg',
    attrs: { viewBox: '64 64 896 896', focusable: 'false' },
    children: [
      {
        tag: 'path',
        attrs: {
          d: 'M349 838c0 17.7 14.2 32 31.8 32h262.4c17.6 0 31.8-14.3 31.8-32V642H349v196zm531.1-684H143.9c-24.5 0-39.8 26.7-27.5 48l221.3 376h348.8l221.3-376c12.1-21.3-3.2-48-27.7-48z'
        }
      }
    ]
  },
  name: 'filter',
  theme: 'filled'
}
function Ec(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? Object(arguments[t]) : {},
      o = Object.keys(n)
    'function' == typeof Object.getOwnPropertySymbols &&
      (o = o.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable
        })
      )),
      o.forEach(function (t) {
        kc(e, t, n[t])
      })
  }
  return e
}
function kc(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  )
}
var _c = function (e, t) {
  var n = Ec({}, e, t.attrs)
  return A(yu, Ec({}, n, { icon: Rc }), null)
}
;(_c.displayName = 'FilterFilled'), (_c.inheritAttrs = !1)
var Kc = _c,
  Ic = e({
    name: 'FilterItems',
    components: {
      Checkbox: Cs,
      Empty: te,
      Radio: Rs,
      AMenu: le,
      SubMenu: re,
      MenuItem: ae,
      RenderSlot: ys
    },
    inheritAttrs: !1,
    props: {
      filters: Array,
      prefixCls: String,
      dropdownPrefixCls: String,
      filteredKeys: Array,
      filterMultiple: Boolean,
      locale: { type: Object, default: void 0 },
      root: Boolean,
      getPopupContainer: Function,
      onSelectKeys: Function,
      onOpenChange: Function,
      onMenuClick: Function,
      openKeys: Array
    },
    setup(e) {
      const { prefixCls: t } = me(),
        n = v(() =>
          e.root
            ? {
                multiple: e.filterMultiple,
                prefixCls: `${e.dropdownPrefixCls}-menu`,
                getPopupContainer: e.getPopupContainer,
                onSelect: e.onSelectKeys,
                onDeselect: e.onSelectKeys,
                selectedKeys: e.filteredKeys,
                onOpenChange: e.onOpenChange,
                onClick: e.onMenuClick,
                openKeys: e.openKeys,
                class: `${e.prefixCls}-dropdown-menu`
              }
            : {}
        )
      return {
        emptyImage:
          'object' == typeof te.PRESENTED_IMAGE_SIMPLE
            ? U(te.PRESENTED_IMAGE_SIMPLE)
            : te.PRESENTED_IMAGE_SIMPLE,
        menuProps: n,
        rootPrefixCls: t,
        props: e
      }
    }
  })
const Oc = { key: 1, style: { margin: '16px 0' } }
;(Ic.render = function (e, n, o, l, r, i) {
  const s = L('FilterItems', !0),
    u = L('SubMenu'),
    c = L('MenuItem'),
    d = L('Empty')
  return (
    m(),
    K(
      I(e.root ? 'AMenu' : 'RenderSlot'),
      N(Y(e.menuProps)),
      {
        default: F(() => [
          e.filters && e.filters.length
            ? (m(!0),
              y(
                a,
                { key: 0 },
                S(
                  e.filters,
                  (n, o) => (
                    m(),
                    y(
                      a,
                      { key: void 0 === n.value ? o : n.value },
                      [
                        n.children
                          ? (m(),
                            K(
                              u,
                              {
                                key: void 0 === n.value ? o : String(n.value),
                                title: n.text,
                                'popup-class-name': `${e.prefixCls}-dropdown-submenu`
                              },
                              {
                                default: F(() => [
                                  (m(!0),
                                  y(
                                    a,
                                    null,
                                    S(
                                      n.children,
                                      (t, n) => (
                                        m(),
                                        y(
                                          a,
                                          { key: void 0 === t.value ? n : t.value },
                                          [
                                            (m(),
                                            K(
                                              s,
                                              D(
                                                {
                                                  key: void 0 === t.value ? n : String(t.value),
                                                  ref_for: !0
                                                },
                                                { ...e.props, filters: [t], root: !1 }
                                              ),
                                              null,
                                              16
                                            ))
                                          ],
                                          64
                                        )
                                      )
                                    ),
                                    128
                                  ))
                                ]),
                                _: 2
                              },
                              1032,
                              ['title', 'popup-class-name']
                            ))
                          : (m(),
                            K(
                              c,
                              { key: void 0 === n.value ? o : String(n.value) },
                              {
                                default: F(() => [
                                  (m(),
                                  K(
                                    I(e.filterMultiple ? 'Checkbox' : 'Radio'),
                                    {
                                      checked: e.filteredKeys.includes(
                                        void 0 === n.value ? o : String(n.value)
                                      ),
                                      'prefix-cls': e.rootPrefixCls
                                    },
                                    null,
                                    8,
                                    ['checked', 'prefix-cls']
                                  )),
                                  x('span', null, t(n.text), 1)
                                ]),
                                _: 2
                              },
                              1024
                            ))
                      ],
                      64
                    )
                  )
                ),
                128
              ))
            : (m(),
              y('div', Oc, [
                A(
                  d,
                  {
                    description: e.locale && e.locale.filterEmptyText,
                    'image-style': { height: 24 }
                  },
                  { image: F(() => [(m(), K(I(e.emptyImage)))]), _: 1 },
                  8,
                  ['description']
                )
              ]))
        ]),
        _: 1
      },
      16
    )
  )
}),
  (Ic.__file = 'src/components/Filter/FilterItems.vue')
var $c = e({
  name: 'FilterDropdown',
  components: {
    FilterFilled: Kc,
    AButton: ne,
    Dropdown: oe,
    FilterItems: Ic,
    RenderVNode: gs,
    FilterWrapper: (e, { slots: t }) => {
      var n
      return A('div', { onClick: (e) => e.stopPropagation() }, [
        null === (n = t.default) || void 0 === n ? void 0 : n.call(t)
      ])
    }
  },
  inheritAttrs: !1,
  props: { prefixCls: { type: String, default: '' }, column: { type: Object, required: !0 } },
  setup(e) {
    const t = me(),
      n = qi(),
      o = h([]),
      l = h([]),
      r = v(() => t.props.dropdownPrefixCls || 'ant-dropdown'),
      a = v(() => e.column.columnKey),
      i = v(() => t.filterStates.value),
      s = v(() => i.value.find(({ key: e }) => a.value === e))
    d(
      s,
      () => {
        var e
        o.value = (null === (e = s.value) || void 0 === e ? void 0 : e.filteredKeys) || []
      },
      { immediate: !0 }
    )
    const u = v(() => {
        var n
        return (
          (null === (n = e.column) || void 0 === n ? void 0 : n.getPopupContainer) ||
          t.props.getPopupContainer
        )
      }),
      c = h(!1)
    We(
      !('onFilterDropdownVisibleChange' in e.column),
      '@surely-vue/table',
      'column.onFilterDropdownVisibleChange is deprecated. Please use column.onFilterDropdownOpenChange instead.'
    ),
      We(
        !('filterDropdownVisible' in e.column),
        '@surely-vue/table',
        'column.filterDropdownVisible is deprecated. Please use column.filterDropdownOpen instead.'
      )
    const p = (t) => {
        c.value = t
        const { onFilterDropdownOpenChange: n, onFilterDropdownVisibleChange: o } = e.column || {},
          l = n || o
        l && l(t)
      },
      m = Ve(() => {
        const { filterDropdownVisible: t, filterDropdownOpen: n } = e.column || {},
          o = null != n ? n : t
        return 'boolean' == typeof o ? o : c.value
      })
    let y = 0
    const g = (e) => {
        y = window.setTimeout(() => {
          l.value = e
        })
      },
      w = () => {
        window.clearTimeout(y)
      }
    f(() => {
      window.clearTimeout(y)
    })
    const x = (n) => {
        const o = n && n.length ? n : null,
          l = s.value
        if (!(null !== o || (l && l.filteredKeys))) return null
        if (xi(o, null == l ? void 0 : l.filteredKeys)) return null
        const r = { column: e.column, key: a.value, filteredKeys: o }
        null == t || t.changeFilter(r)
      },
      b = ({ selectedKeys: e }) => {
        o.value = e || []
      },
      C = () => {
        p(!1), x(o.value)
      },
      S = () => {
        ;(o.value = []), p(!1), x([])
      },
      R = (e = { closeDropdown: !0 }) => {
        p(!e.closeDropdown), x(o.value)
      },
      E = v(() => {
        const { filterDropdown: t, slots: o = {}, customFilterDropdown: l } = e.column
        return t || (o.filterDropdown && n[o.filterDropdown]) || (l && n.customFilterDropdown)
      }),
      k = v(() => ({
        prefixCls: e.prefixCls,
        setSelectedKeys: (e) => b({ selectedKeys: e }),
        selectedKeys: o.value,
        confirm: R,
        clearFilters: S,
        filters: e.column.filters,
        column: e.column.originColumn,
        visible: m.value,
        open: m.value
      })),
      _ = v(() => {
        var t, o, l
        return (
          (null === (t = e.column) || void 0 === t ? void 0 : t.filterIcon) ||
          n[
            null === (l = null === (o = e.column) || void 0 === o ? void 0 : o.slots) ||
            void 0 === l
              ? void 0
              : l.filterIcon
          ] ||
          n.customFilterIcon
        )
      }),
      K = v(() => {
        var n
        const { column: r } = e
        return {
          filters: r.filters,
          prefixCls: e.prefixCls,
          filteredKeys: o.value,
          filterMultiple: null === (n = r.filterMultiple) || void 0 === n || n,
          locale: t.locale.value,
          onSelectKeys: b,
          onOpenChange: g,
          onMenuClick: w,
          openKeys: l.value
        }
      }),
      I = Ve(() => {
        var e
        return !!(null === (e = o.value) || void 0 === e ? void 0 : e.length)
      })
    return {
      getPopupContainer: u,
      triggerOpen: p,
      mergedOpen: m,
      onReset: S,
      onConfirm: C,
      onDropdownOpenChange: (e) => {
        p(e), e || E.value || C()
      },
      doFilter: R,
      filterItemsProps: K,
      onSelectKeys: b,
      filteredKeys: o,
      dropdownPrefixCls: r,
      filtered: I,
      locale: t.locale,
      customFilterDropdown: E,
      customFilterIcon: _,
      custocustomFilterDropdownProps: k
    }
  }
})
;($c.render = function (e, n, o, l, r, i) {
  const s = L('RenderVNode'),
    u = L('FilterFilled'),
    c = L('FilterItems'),
    d = L('AButton'),
    p = L('FilterWrapper'),
    v = L('Dropdown')
  return (
    m(),
    K(
      v,
      {
        trigger: ['click'],
        open: e.mergedOpen,
        'get-popup-container': e.getPopupContainer,
        placement: 'bottomRight',
        'overlay-class-name': `${e.prefixCls}-dropdown-root`,
        onOpenChange: e.onDropdownOpenChange,
        onClick: n[0] || (n[0] = P(() => {}, ['stop']))
      },
      {
        overlay: F(() => [
          A(
            p,
            { class: g(`${e.prefixCls}-dropdown`) },
            {
              default: F(() => [
                e.customFilterDropdown
                  ? (m(),
                    K(
                      s,
                      { key: 0, vnode: e.customFilterDropdown(e.custocustomFilterDropdownProps) },
                      null,
                      8,
                      ['vnode']
                    ))
                  : (m(),
                    y(
                      a,
                      { key: 1 },
                      [
                        A(
                          c,
                          D(e.filterItemsProps, {
                            root: '',
                            'dropdown-prefix-cls': e.dropdownPrefixCls,
                            'get-popup-container': e.getPopupContainer,
                            'prefix-cls': e.prefixCls
                          }),
                          null,
                          16,
                          ['dropdown-prefix-cls', 'get-popup-container', 'prefix-cls']
                        ),
                        x(
                          'div',
                          { class: g(`${e.prefixCls}-dropdown-btns`) },
                          [
                            A(
                              d,
                              {
                                type: 'link',
                                size: 'small',
                                disabled: 0 === e.filteredKeys.length,
                                onClick: e.onReset
                              },
                              { default: F(() => [G(t(e.locale.filterReset), 1)]), _: 1 },
                              8,
                              ['disabled', 'onClick']
                            ),
                            A(
                              d,
                              { type: 'primary', size: 'small', onClick: e.onConfirm },
                              { default: F(() => [G(t(e.locale.filterConfirm), 1)]), _: 1 },
                              8,
                              ['onClick']
                            )
                          ],
                          2
                        )
                      ],
                      64
                    ))
              ]),
              _: 1
            },
            8,
            ['class']
          )
        ]),
        default: F(() => [
          x(
            'span',
            { class: g({ [`${e.prefixCls}-trigger`]: !0, active: e.filtered }) },
            [
              e.customFilterIcon
                ? (m(),
                  K(
                    s,
                    {
                      key: 0,
                      vnode: e.customFilterIcon({
                        column: e.column.originColumn,
                        filtered: e.filtered
                      })
                    },
                    null,
                    8,
                    ['vnode']
                  ))
                : (m(), K(u, { key: 1 }))
            ],
            2
          )
        ]),
        _: 1
      },
      8,
      ['open', 'get-popup-container', 'overlay-class-name', 'onOpenChange']
    )
  )
}),
  ($c.__file = 'src/components/Filter/FilterDropdown.vue')
const Pc = Symbol('HeaderContextProps'),
  Tc = (e) => {
    o(Pc, e)
  },
  Mc = () => l(Pc, { dragColumnPlaceholderRef: h(), headerRef: h(), maxHeaderHeight: h(0) }),
  jc = () => document.fullscreenElement || document.body
var Ac = ({ columnKey: e, disabled: t, column: o, domRef: r }) => {
  const a = h(!1),
    i = l(si),
    {
      prefixCls: s,
      draggingColumnKey: u,
      onColumnDragEnd: c,
      scrollTo: f,
      leftWidth: m,
      rightWidth: y,
      centerWidth: g,
      bodyWidth: w,
      leftHeaderColumns: x,
      visibleCenterHeaderColumns: b,
      rightHeaderColumns: C,
      columnDrag: S
    } = me(),
    E = l(ui, !1),
    k = h(0),
    _ = h()
  p(() => {
    'right' === o.value.fixed
      ? ((k.value = m.value + g.value), (_.value = 'right'))
      : o.value.fixed
        ? ((k.value = 0), (_.value = 'left'))
        : ((k.value = m.value), (_.value = 'center')),
      E && (k.value = 0)
  })
  const { dragColumnPlaceholderRef: K, headerRef: I } = Mc(),
    O = qi()
  let P
  const H = h(),
    D = h(),
    F = h(),
    B = h(),
    N = document.createElement('div')
  let z,
    L = null
  const W = h(0),
    V = h(!0)
  let U = null,
    G = {},
    Y = 0
  const X = []
  let q = null
  const Q = h(rs),
    Z = v(() => {
      switch (_.value) {
        case 'left':
          return x.value
        case 'center':
          return b.value
        case 'right':
          return C.value
        default:
          return []
      }
    }),
    J = v(() =>
      E && 'center' !== _.value
        ? () => {
            const { x: e } = G,
              t =
                'left' === _.value
                  ? i.value.scrollLeft + e
                  : i.value.scrollLeft + e + w.value - y.value,
              n = 'left' === _.value ? t + m.value : t + y.value,
              o = window.pageXOffset || document.documentElement.scrollLeft
            return D.value + os <= t
              ? ((N.style.left = t + o - 20 + 'px'), !0)
              : D.value + os >= n && ((N.style.left = n + o - 20 + 'px'), !0)
          }
        : 'center' !== _.value
          ? () => {
              const { x: e, width: t } = G,
                n = window.pageXOffset || document.documentElement.scrollLeft
              return D.value + os <= e
                ? ((N.style.left = e + n - 20 + 'px'), !0)
                : D.value + os >= e + t && ((N.style.left = e + n + t - 20 + 'px'), !0)
            }
          : () => {
              const { x: e, width: t } = i.value.getBoundingClientRect(),
                n = window.pageXOffset || document.documentElement.scrollLeft
              return D.value + os <= e + m.value
                ? ((N.style.left = e + n + m.value - 20 + 'px'), !0)
                : D.value + os >= e + t - y.value &&
                    ((N.style.left = e + n + t - y.value - 20 + 'px'), !0)
            }
    ),
    ee = (e) => {
      e.forEach((e) => {
        const { target: t, type: n, listener: o, options: l } = e
        t.addEventListener(n, o, l)
      }),
        X.push(() => {
          e.forEach((e) => {
            const { target: t, type: n, listener: o, options: l } = e
            t.removeEventListener(n, o, l)
          })
        })
    },
    te = n(),
    ne = (t, n) => {
      if (((te.value = t), !a.value)) {
        if (Pe(t, n, 4)) return
        ;(a.value = !0), (F.value = t.clientX), (u.value = e.value), (Y = r.value.offsetWidth)
        jc().appendChild(N), ge()
      }
      ;(V.value = !0),
        (D.value = t.clientX),
        (H.value = t.clientY),
        (() => {
          const { y: e, height: t } = G,
            n = window.pageYOffset || document.documentElement.scrollTop
          return H.value + ls <= e
            ? ((N.style.top = e + n - 20 + 'px'), !0)
            : H.value > e + t && ((N.style.top = e + n + t - ls + 'px'), !0)
        })()
          ? ((V.value = !1), clearInterval(L))
          : (N.style.top = t.pageY - ls + 'px'),
        J.value() ? (V.value = !1) : (N.style.left = t.pageX - os + 'px')
    }
  let oe, le
  const re = (e) => {
      for (let t = 0; t < e.length; t++) if (e[t].identifier === le.identifier) return e[t]
      return null
    },
    ae = (e) => {
      if (a.value) {
        a.value = !1
        jc().removeChild(N)
      }
      ;(te.value = e),
        (U = null),
        (le = null),
        (oe = null),
        clearInterval(L),
        (u.value = null),
        (K.value.style.opacity = '0'),
        X.forEach((e) => e()),
        (X.length = 0),
        pi.cancel(P)
    },
    ie = (e) => {
      e.cancelable && e.preventDefault()
    },
    se = (e) => {
      if (((B.value = null), t.value)) return
      a.value = !1
      const n = e.touches[0]
      ;(oe = n), (le = n), (G = I.value.getBoundingClientRect())
      const o = r.value,
        l = [
          { target: document, type: 'touchmove', listener: ie, options: { passive: !1 } },
          { target: o, type: 'touchmove', listener: ue, options: { passive: !0 } },
          { target: o, type: 'touchend', listener: ce, options: { passive: !0 } },
          { target: o, type: 'touchcancel', listener: ce, options: { passive: !0 } }
        ]
      ee(l)
    },
    ue = (e) => {
      const t = re(e.touches)
      t && ne(t, le)
    },
    ce = (e) => {
      let t = re(e.touches)
      t || (t = oe), ae(t)
    },
    de = (e) => {
      if ((e.preventDefault(), (B.value = null), t.value)) return
      ;(a.value = !1), (U = e), (G = I.value.getBoundingClientRect())
      const n = document
      ee([
        { target: n, type: 'mousemove', listener: ve },
        { target: n, type: 'mouseup', listener: fe },
        { target: n, type: 'contextmenu', listener: pe }
      ])
    },
    pe = (e) => e.preventDefault(),
    ve = (e) => {
      ne(e, U)
    },
    fe = (e) => {
      ae(e)
    },
    he = v(() => o.value.drag || (void 0 === o.value.drag && S.value))
  M(() => {
    T(() => {
      d(
        [r, he],
        ([e], [t]) => {
          t && (t.removeEventListener('mousedown', de), t.removeEventListener('touchstart', se)),
            e &&
              he.value &&
              (e.addEventListener('mousedown', de),
              e.addEventListener('touchstart', se, { passive: !0 }))
        },
        { flush: 'post', immediate: !0 }
      )
    })
  }),
    R(() => {
      r.value &&
        (r.value.removeEventListener('mousedown', de),
        r.value.removeEventListener('touchstart', se)),
        pi.cancel(P),
        j(null, N)
    })
  const ye = () => {
      let e =
        '<svg viewBox="0 0 512 512" focusable="false" data-icon="stop" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M304 48l112 112l-112 112"></path><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M398.87 160H96"></path><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M208 464L96 352l112-112"></path><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M114 352h302"></path></svg>'
      if (Q.value === as) e = es
      return O.columnDragGhost
        ? O.columnDragGhost({
            targetColumn: $(B.value),
            column: o.value,
            icon: A('span', { class: `${s.value}-drag-ghost-image-icon`, innerHTML: e }, null),
            allowed: V.value,
            dragging: a.value,
            event: te.value
          })
        : [
            A('span', { class: `${s.value}-drag-ghost-image-icon`, innerHTML: e }, null),
            A(
              'span',
              { class: `${s.value}-drag-ghost-image-label`, style: { maxWidth: `${Y}px` } },
              [o.value.title]
            )
          ]
    },
    ge = () => {
      q || ((q = A(ye)), j(q, N))
    }
  d(
    [s],
    () => {
      N.className = `${s.value}-drag-ghost-image`
    },
    { immediate: !0 }
  ),
    d([D, _], () => {
      clearInterval(L),
        'center' === _.value &&
          V.value &&
          (L = setInterval(() => {
            const { x: e, width: t } = i.value.getBoundingClientRect()
            if (D.value + 30 > e + t - y.value)
              f({ left: i.value.scrollLeft + 100 }, 'auto', !0),
                clearTimeout(z),
                (z = setTimeout(() => {
                  W.value = i.value.scrollLeft + 100
                }))
            else if (D.value < e + m.value) {
              const e = Math.max(i.value.scrollLeft - 100, 0)
              f({ left: e }, 'auto', !0),
                clearTimeout(z),
                (z = setTimeout(() => {
                  W.value = e
                }))
            }
          }, 30))
    })
  d([a, D, V, W], () => {
    pi.cancel(P),
      (P = pi(() => {
        a.value && !V.value && (Q.value = as),
          a.value && V.value
            ? ((Q.value = ''),
              (() => {
                const e = D.value,
                  { x: t } = I.value.getBoundingClientRect(),
                  n = $(Z.value),
                  l = k.value - t
                let r = 0,
                  a = 0
                E &&
                  'center' !== _.value &&
                  ((a = i.value.scrollLeft),
                  (r = 'left' === _.value ? a : a + w.value - y.value - m.value - g.value))
                for (let t = 0, o = n.length; t < o; t++) {
                  const { left: o, finallyWidth: a } = n[t],
                    i = o - l + r
                  !n[t].__Internal__Column__ && e > i && e < i + a && (B.value = n[t])
                }
                B.value && B.value.left !== o.value.left
                  ? ((K.value.style.opacity = '1'),
                    (K.value.style.zIndex = o.value.fixed ? '3' : 'unset'),
                    B.value.left > o.value.left
                      ? (K.value.style.left =
                          B.value.left - k.value + B.value.finallyWidth + r - 1 + 'px')
                      : (K.value.style.left = B.value.left - k.value + r - 1 + 'px'))
                  : (K.value.style.opacity = '0')
              })())
            : (K.value.style.opacity = '0')
      }))
  }),
    d(a, () => {
      !a.value &&
        V.value &&
        B.value &&
        (pi.cancel(P),
        c({
          column: o.value.originColumn,
          targetColumn: $(B.value.originColumn),
          event: te.value,
          dir: o.value.left <= B.value.left ? 'right' : ns
        }))
    })
}
function Hc(e, t, n, o, l = 'ltr') {
  const r = n[e] || {},
    a = n[t] || {}
  let i, s
  'left' === r.fixed ? (i = o.left[e]) : 'right' === a.fixed && (s = o.right[t])
  let u = !1,
    c = !1,
    d = !1,
    p = !1
  const v = n[t + 1],
    f = n[e - 1]
  if ('rtl' === l) {
    if (void 0 !== i) {
      p = !(f && 'left' === f.fixed)
    } else if (void 0 !== s) {
      d = !(v && 'right' === v.fixed)
    }
  } else if (void 0 !== i) {
    u = !(v && 'left' === v.fixed)
  } else if (void 0 !== s) {
    c = !(f && 'right' === f.fixed)
  }
  return {
    fixLeft: i,
    fixRight: s,
    lastFixLeft: u,
    firstFixRight: c,
    lastFixRight: d,
    firstFixLeft: p,
    isSticky: o.isSticky
  }
}
var Dc = e({
  name: 'STableHeaderCell',
  components: {
    Sorter: yc,
    Tooltip: ee,
    DragHandle: Sc,
    FilterDropdown: $c,
    MenuOutlined: bu,
    RenderVNode: gs,
    FilterItems: Ic
  },
  props: {
    component: { type: String, default: 'div' },
    prefixCls: String,
    column: { type: Object, default: () => ({}) },
    wrapText: { type: Boolean, default: !1 },
    level: { type: Number, default: 1 },
    additionalProps: Object
  },
  setup(e) {
    const t = me(),
      n = Mc(),
      o = qi(),
      { showPopupContent: r } = Xr(),
      a = v(() => t.draggingColumnKey.value === e.column.columnKey),
      i = l(ui, !1),
      s = h()
    1 === e.level &&
      Ac({
        column: v(() => e.column),
        columnKey: v(() => e.column.columnKey),
        disabled: v(() => !1),
        domRef: s
      })
    const u = v(() => {
        const n = e.column
        return void 0 === n.showSorterTooltip ? t.props.showSorterTooltip : n.showSorterTooltip
      }),
      c = v(() => ('boolean' == typeof u.value ? {} : u.value)),
      p = v(() => {
        const n = e.column,
          o = n.columnKey,
          l = t.sorterStates.value.find(({ key: e }) => e === o),
          r = l ? l.sortOrder : null,
          a = n.sortDirections || ['ascend', 'descend'],
          i = (function (e, t) {
            return t ? e[e.indexOf(t) + 1] : e[0]
          })(a, r),
          { cancelSort: s, triggerAsc: u, triggerDesc: c } = t.locale.value || {}
        let d = s
        return (
          i === Si ? (d = c) : i === Ci && (d = u),
          {
            columnKey: o,
            sorterState: l,
            sorterOrder: r,
            sortDirections: a,
            nextSortOrder: i,
            tip: d,
            showFilter:
              !!(
                n.filters ||
                n.filterDropdown ||
                (n.slots && n.slots.filterDropdown) ||
                n.customFilterDropdown
              ) && !1 !== n.showFilter,
            wrapText: void 0 === e.column.wrapText ? e.wrapText : e.column.wrapText
          }
        )
      }),
      f = v(() => p.value.showFilter || !!o.menuPopup),
      m = v(() => ({
        [`${e.prefixCls}-has-icon-column`]: f.value,
        [`${e.prefixCls}-cell-box`]: !0
      })),
      y = v(() => {
        const { prefixCls: t } = e
        return { [`${t}-column-title`]: !0, [`${t}-cell-box`]: !f.value }
      }),
      g = v(() => {
        const { columnIndex: n = t.columnKeyIndexMap.value[e.column.columnKey], colSpan: o = 1 } =
          e.column
        return t.getColumnPosition(n, o)
      }),
      w = v(() =>
        (e.column.customHeaderCell || t.props.customHeaderCell || (() => ({})))(e.column)
      ),
      x = v(() => {
        const { columnIndex: t, colSpan: n = 1 } = e.column
        return Object.assign({}, w.value, {
          colspan: n,
          colstart: t,
          colend: n + t - 1,
          ...e.additionalProps
        })
      }),
      b = v(() => {
        if (i) {
          const e = x.value
          return Hc(
            e.colstart,
            e.colend,
            t.allColumns.value,
            t.stickyOffsets.value,
            t.props.direction
          )
        }
      }),
      C = v(() => {
        const { prefixCls: t, column: n } = e
        let o = {}
        if (b.value && mi) {
          const e = `${t}-cell`,
            {
              fixLeft: n,
              fixRight: l,
              firstFixLeft: r,
              lastFixLeft: a,
              firstFixRight: i,
              lastFixRight: s
            } = b.value,
            u = 'number' == typeof n,
            c = 'number' == typeof l
          o = {
            [`${e}-fix-left`]: u,
            [`${e}-fix-left-first`]: r,
            [`${e}-fix-left-last`]: a,
            [`${e}-fix-right`]: c,
            [`${e}-fix-right-first`]: i,
            [`${e}-fix-right-last`]: s
          }
        }
        return Object.assign(
          {
            [`${t}-cell`]: !0,
            [`${t}-header-cell`]: !0,
            [n.class || '']: !0,
            [n.className || '']: !0,
            [`${t}-column-sort`]: p.value.sorterOrder,
            [`${t}-column-has-sorters`]: n.sorter,
            [`${t}-drag-column-dragging`]: a.value
          },
          o
        )
      }),
      S = v(() => {
        const t = {}
        if (b.value && mi) {
          const { fixLeft: e, fixRight: n } = b.value,
            o = 'number' == typeof n
          'number' == typeof e && ((t.position = 'sticky'), (t.left = `${e}px`)),
            o && ((t.position = 'sticky'), (t.right = `${n}px`))
        }
        return i ? t : { width: `${g.value.width}px`, height: `${e.column.height}px` }
      }),
      R = h([]),
      E = v(() => t.filterStates.value),
      k = v(() => e.column.columnKey),
      _ = v(() => E.value.find(({ key: e }) => k.value === e)),
      K = (n) => {
        const o = n && n.length ? n : null,
          l = _.value
        if (!(null !== o || (l && l.filteredKeys))) return null
        if (xi(o, null == l ? void 0 : l.filteredKeys)) return null
        const r = { column: e.column, key: k.value, filteredKeys: o }
        null == t || t.changeFilter(r)
      }
    d(
      _,
      () => {
        var e
        R.value = (null === (e = _.value) || void 0 === e ? void 0 : e.filteredKeys) || []
      },
      { immediate: !0 }
    )
    const I = () => {
        ;(R.value = []), K([])
      },
      O = () => {
        K(R.value)
      },
      $ = Ve(() => {
        var e
        return !!(null === (e = R.value) || void 0 === e ? void 0 : e.length)
      }),
      P = v(() => ({
        prefixCls: e.prefixCls,
        setSelectedKeys: (e) => {
          R.value = e || []
        },
        selectedKeysRef: R,
        confirm: O,
        clearFilters: I,
        filters: e.column.filters
      }))
    return {
      tableContext: t,
      sorterInfo: p,
      handleSortClick: (e, n) => {
        if (!e.sorter) return
        const o = { column: e, key: e.columnKey, sortOrder: n, multiplePriority: Ri(e) }
        t.changeSorter(o)
      },
      cellClass: C,
      widths: g,
      colProps: x,
      RenderSlot: ys,
      titleClass: y,
      domRef: s,
      autoHeight: i,
      componentStyle: S,
      headerContext: n,
      tableSlotsContext: o,
      cellBoxClass: m,
      showPopupContent: r,
      FilterItems: Ic,
      h: W,
      hasIcon: f,
      menuFilterProps: P,
      filtered: $,
      tooltipProps: c,
      showSorterTooltip: u
    }
  }
})
const Fc = ['data-tip']
;(Dc.render = function (e, n, o, l, r, a) {
  const i = L('Sorter'),
    s = L('Tooltip'),
    u = L('FilterDropdown'),
    c = L('RenderVNode'),
    d = L('MenuOutlined'),
    p = L('DragHandle')
  return e.colProps.colspan
    ? (m(),
      K(
        I(e.component),
        D(
          {
            key: 0,
            ref: 'domRef',
            tabindex: '-1',
            role: 'cell',
            class: e.cellClass,
            style: e.componentStyle
          },
          e.colProps,
          {
            onClick: n[1] || (n[1] = (t) => e.handleSortClick(e.column, e.sorterInfo.nextSortOrder))
          }
        ),
        {
          default: F(() => [
            (m(),
            K(
              I(e.hasIcon ? 'div' : e.RenderSlot),
              { class: g(e.cellBoxClass) },
              {
                default: F(() => [
                  x(
                    'span',
                    { class: g(e.titleClass) },
                    [
                      e.column.sorter && e.showSorterTooltip
                        ? (m(),
                          K(
                            s,
                            N(D({ key: 0 }, e.tooltipProps)),
                            {
                              title: F(() => [G(t(e.sorterInfo.tip), 1)]),
                              default: F(() => [
                                x(
                                  'div',
                                  {
                                    class: g(`${e.prefixCls}-column-sorters`),
                                    'data-tip': e.sorterInfo.tip
                                  },
                                  [
                                    A(i, D({ column: e.column }, e.sorterInfo), null, 16, [
                                      'column'
                                    ])
                                  ],
                                  10,
                                  Fc
                                )
                              ]),
                              _: 1
                            },
                            16
                          ))
                        : (m(),
                          K(i, D({ key: 1, column: e.column }, e.sorterInfo), null, 16, ['column']))
                    ],
                    2
                  ),
                  e.sorterInfo.showFilter
                    ? (m(),
                      K(
                        u,
                        { key: 0, 'prefix-cls': `${e.prefixCls}-filter`, column: e.column },
                        null,
                        8,
                        ['prefix-cls', 'column']
                      ))
                    : C('v-if', !0),
                  e.column.showMenu && e.tableSlotsContext.menuPopup
                    ? (m(),
                      y(
                        'span',
                        {
                          key: 1,
                          class: g([
                            `${e.prefixCls}-menu-popup-trigger`,
                            'hover' === e.column.showMenu &&
                              `${e.prefixCls}-menu-popup-trigger-hover`
                          ]),
                          onClick:
                            n[0] ||
                            (n[0] = P(
                              (t) =>
                                e.showPopupContent(e.tableSlotsContext.menuPopup, t, {
                                  column: e.column.originColumn,
                                  filter: e.menuFilterProps
                                }),
                              ['stop']
                            ))
                        },
                        [
                          e.tableSlotsContext.menuIcon
                            ? (m(),
                              K(
                                c,
                                {
                                  key: 0,
                                  vnode: e.tableSlotsContext.menuIcon({
                                    column: e.column.originColumn,
                                    filtered: e.filtered
                                  })
                                },
                                null,
                                8,
                                ['vnode']
                              ))
                            : (m(), K(d, { key: 1 }))
                        ],
                        2
                      ))
                    : C('v-if', !0)
                ]),
                _: 1
              },
              8,
              ['class']
            )),
            !e.column.resizable || (e.column.children && e.column.children.length)
              ? C('v-if', !0)
              : (m(),
                K(
                  p,
                  {
                    key: 0,
                    'prefix-cls': e.prefixCls,
                    width: e.widths.width,
                    'min-width': e.widths.minWidth,
                    'max-width': e.widths.maxWidth,
                    column: e.column
                  },
                  null,
                  8,
                  ['prefix-cls', 'width', 'min-width', 'max-width', 'column']
                ))
          ]),
          _: 1
        },
        16,
        ['class', 'style']
      ))
    : C('v-if', !0)
}),
  (Dc.__file = 'src/components/Header/HeaderCell.vue')
var Bc = {
  icon: {
    tag: 'svg',
    attrs: { viewBox: '64 64 896 896', focusable: 'false' },
    children: [
      {
        tag: 'path',
        attrs: {
          d: 'M884 256h-75c-5.1 0-9.9 2.5-12.9 6.6L512 654.2 227.9 262.6c-3-4.1-7.8-6.6-12.9-6.6h-75c-6.5 0-10.3 7.4-6.5 12.7l352.6 486.1c12.8 17.6 39 17.6 51.7 0l352.6-486.1c3.9-5.3.1-12.7-6.4-12.7z'
        }
      }
    ]
  },
  name: 'down',
  theme: 'outlined'
}
function Nc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? Object(arguments[t]) : {},
      o = Object.keys(n)
    'function' == typeof Object.getOwnPropertySymbols &&
      (o = o.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable
        })
      )),
      o.forEach(function (t) {
        zc(e, t, n[t])
      })
  }
  return e
}
function zc(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  )
}
var Lc = function (e, t) {
  var n = Nc({}, e, t.attrs)
  return A(yu, Nc({}, n, { icon: Bc }), null)
}
;(Lc.displayName = 'DownOutlined'), (Lc.inheritAttrs = !1)
var Wc = e({
  name: 'HeaderExtraCell',
  components: { Checkbox: Cs, Dropdown: oe, AMenu: le, MenuItem: ae, DownOutlined: Lc },
  props: {
    component: { type: String, default: 'div' },
    prefixCls: String,
    column: { type: Object, default: () => {} },
    additionalProps: Object
  },
  setup(e) {
    const t = l(ui, !1),
      n = me(),
      { pageDataEnableRowKeys: o, getRecordByKey: r, mergedRowSelection: i } = n,
      {
        checkedCurrentAll: s,
        checkedCurrentSome: u,
        allDisabled: c,
        allDisabledAndChecked: d,
        allDisabledSomeChecked: p,
        mergedSelections: f,
        setSelectedKeys: h
      } = n.selection,
      m = v(() => n.mergedRowSelection.value.type),
      y = v(() => n.mergedRowSelection.value.hideSelectAll),
      g = v(() => n.selection.derivedSelectedKeySet.value),
      w = v(() =>
        n.sorterStates.value.map(({ column: e, sortOrder: t }) => ({ column: e, order: t }))
      ),
      x = v(() => {
        var t, n
        return W(a, [
          'function' == typeof e.column.title
            ? e.column.title({
                sortColumns: w.value,
                sortColumn: null === (t = w.value[0]) || void 0 === t ? void 0 : t.column,
                sortOrder: null === (n = w.value[0]) || void 0 === n ? void 0 : n.order
              })
            : e.column.title
        ])
      }),
      b = v(() => {
        if (t) {
          const t = e.additionalProps
          return Hc(
            t.colstart,
            t.colend,
            n.allColumns.value,
            n.stickyOffsets.value,
            n.props.direction
          )
        }
      }),
      C = v(() => {
        const { prefixCls: t } = e
        let n = {}
        if (b.value && mi) {
          const e = `${t}-cell`,
            {
              fixLeft: o,
              fixRight: l,
              firstFixLeft: r,
              lastFixLeft: a,
              firstFixRight: i,
              lastFixRight: s
            } = b.value,
            u = 'number' == typeof o,
            c = 'number' == typeof l
          n = {
            [`${e}-fix-left`]: u,
            [`${e}-fix-left-first`]: r,
            [`${e}-fix-left-last`]: a,
            [`${e}-fix-right`]: c,
            [`${e}-fix-right-first`]: i,
            [`${e}-fix-right-last`]: s
          }
        }
        return Object.assign(
          { [`${t}-cell`]: !0, [`${t}-header-cell`]: !0, [`${t}-header-extra-cell`]: !0 },
          n
        )
      })
    return {
      cellClass: C,
      componentStyle: v(() => {
        const n = {}
        if (b.value && mi) {
          const { fixLeft: e, fixRight: t } = b.value,
            o = 'number' == typeof t
          'number' == typeof e && ((n.position = 'sticky'), (n.left = `${e}px`)),
            o && ((n.position = 'sticky'), (n.right = `${t}px`))
        }
        return t ? n : { height: `${e.column.height}px` }
      }),
      getPopupContainer: v(() => n.getPopupContainer.value),
      rowSelectionType: m,
      hideSelectAll: y,
      onSelectAllChange: () => {
        var e, t
        const n = [],
          l = new Set(g.value)
        s.value
          ? o.value.forEach((e) => {
              l.delete(e), n.push(e)
            })
          : o.value.forEach((e) => {
              l.has(e) || (l.add(e), n.push(e))
            })
        const a = Array.from(l)
        null === (t = (e = i.value).onSelectAll) ||
          void 0 === t ||
          t.call(
            e,
            !s.value,
            a.map((e) => r(e)),
            n.map((e) => r(e))
          ),
          h(a)
      },
      checked: Ve(() => (c.value ? d.value : !!n.flattenData.value.length && s.value)),
      indeterminate: Ve(() => (c.value ? !d.value && p.value : !s.value && u.value)),
      disabled: Ve(() => 0 === n.flattenData.value.length || c.value),
      mergedSelections: f,
      onMenuClick: (e) => {
        null == e || e(o.value)
      },
      autoHeight: t,
      title: x,
      h: W,
      Fragment: a
    }
  }
})
;(Wc.render = function (e, t, n, o, l, r) {
  const i = L('Checkbox'),
    s = L('DownOutlined'),
    u = L('MenuItem'),
    c = L('AMenu'),
    d = L('Dropdown')
  return (
    m(),
    K(
      I(e.component),
      D(
        { tabindex: '-1', role: 'cell', class: e.cellClass, style: e.componentStyle },
        e.additionalProps,
        { onClick: t[0] || (t[0] = P(() => {}, ['stop'])) }
      ),
      {
        default: F(() => [
          'checkbox' !== e.column.type || 'radio' === e.rowSelectionType || e.hideSelectAll
            ? C('v-if', !0)
            : (m(),
              y(
                'div',
                { key: 0, class: g(`${e.prefixCls}-selection-wrap`) },
                [
                  x(
                    'div',
                    { class: g(`${e.prefixCls}-selection`) },
                    [
                      void 0 !== e.column.title
                        ? (m(), K(I(e.title), { key: 0 }))
                        : (m(),
                          y(
                            a,
                            { key: 1 },
                            [
                              A(
                                i,
                                {
                                  'prefix-cls': e.prefixCls,
                                  indeterminate: e.indeterminate,
                                  checked: e.checked,
                                  disabled: e.disabled,
                                  'aria-label': e.checked
                                    ? 'Press Space to toggle all row selection (checked)'
                                    : 'Press Space to toggle all row selection (unchecked)',
                                  onChange: e.onSelectAllChange
                                },
                                null,
                                8,
                                [
                                  'prefix-cls',
                                  'indeterminate',
                                  'checked',
                                  'disabled',
                                  'aria-label',
                                  'onChange'
                                ]
                              ),
                              e.mergedSelections
                                ? (m(),
                                  y(
                                    'div',
                                    { key: 0, class: g(`${e.prefixCls}-selection-extra`) },
                                    [
                                      A(
                                        d,
                                        { 'get-popup-container': e.getPopupContainer },
                                        {
                                          overlay: F(() => [
                                            A(
                                              c,
                                              { 'get-popup-container': e.getPopupContainer },
                                              {
                                                default: F(() => [
                                                  (m(!0),
                                                  y(
                                                    a,
                                                    null,
                                                    S(
                                                      e.mergedSelections,
                                                      (t, n) => (
                                                        m(),
                                                        y(
                                                          a,
                                                          { key: (t && t.key) || n },
                                                          [
                                                            t
                                                              ? (m(),
                                                                K(
                                                                  u,
                                                                  {
                                                                    key: t.key || n,
                                                                    onClick: (n) =>
                                                                      e.onMenuClick(t.onSelect)
                                                                  },
                                                                  {
                                                                    default: F(() => [
                                                                      (m(),
                                                                      K(
                                                                        I(
                                                                          e.h(e.Fragment, [
                                                                            'function' ==
                                                                            typeof t.text
                                                                              ? t.text(t)
                                                                              : t.text
                                                                          ])
                                                                        )
                                                                      ))
                                                                    ]),
                                                                    _: 2
                                                                  },
                                                                  1032,
                                                                  ['onClick']
                                                                ))
                                                              : C('v-if', !0)
                                                          ],
                                                          64
                                                        )
                                                      )
                                                    ),
                                                    128
                                                  ))
                                                ]),
                                                _: 1
                                              },
                                              8,
                                              ['get-popup-container']
                                            )
                                          ]),
                                          default: F(() => [
                                            x('span', null, [
                                              A(
                                                s,
                                                {
                                                  class: g(
                                                    `${e.prefixCls}-selection-extra-dropdown-icon`
                                                  )
                                                },
                                                null,
                                                8,
                                                ['class']
                                              )
                                            ])
                                          ]),
                                          _: 1
                                        },
                                        8,
                                        ['get-popup-container']
                                      )
                                    ],
                                    2
                                  ))
                                : C('v-if', !0)
                            ],
                            64
                          ))
                    ],
                    2
                  )
                ],
                2
              ))
        ]),
        _: 1
      },
      16,
      ['class', 'style']
    )
  )
}),
  (Wc.__file = 'src/components/Header/HeaderExtraCell.vue')
var Vc = e({
  name: 'STableHeaderCell',
  components: { HeaderCellTitleVue: ac },
  props: {
    prefixCls: String,
    column: { type: Object, default: () => ({}) },
    wrapText: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = h()
    return (
      Ac({
        column: v(() => e.column),
        columnKey: v(() => e.column.columnKey),
        disabled: v(() => !1),
        domRef: t
      }),
      { domRef: t }
    )
  }
})
;(Vc.render = function (e, t, n, o, l, r) {
  const a = L('HeaderCellTitleVue')
  return (
    m(),
    y(
      'div',
      {
        ref: 'domRef',
        class: g({
          [`${e.prefixCls}-header-cell-title`]: !0,
          [`${e.prefixCls}-cell-group-title`]: !0,
          [`${e.prefixCls}-cell-box`]: !0
        }),
        style: w(`height: ${e.column.height}px`)
      },
      [
        A(
          a,
          {
            column: e.column,
            'wrap-text': void 0 === e.column.wrapText ? e.wrapText : e.column.wrapText,
            'prefix-cls': e.prefixCls
          },
          null,
          8,
          ['column', 'wrap-text', 'prefix-cls']
        )
      ],
      6
    )
  )
}),
  (Vc.__file = 'src/components/Header/HeaderGroupCell.vue')
var Uc = e({
  name: 'STableHeaderRows',
  components: { HeaderCell: Dc, HeaderExtraCell: Wc, HeaderGroupCellVue: Vc },
  props: {
    type: { type: String },
    leftGap: { type: Number, required: !0 },
    isRoot: Boolean,
    prefixCls: String,
    columns: { type: Array, default: () => [] },
    wrapText: { type: Boolean, default: !1 },
    level: { type: Number, default: 1 }
  },
  setup(e) {
    const t = me(),
      n = v(() => t.draggingColumnKey.value)
    return {
      cellClass: v(() => ({
        [`${e.prefixCls}-cell`]: !0,
        [`${e.prefixCls}-position-absolute`]: !0
      })),
      cellStyles: h({}),
      getLastColumn: (e) => {
        let t = e
        for (; t && t.children; ) t = t.children[t.children.length - 1]
        return t
      },
      cellProps: (e) => (e.customHeaderCell || t.props.customHeaderCell || (() => ({})))(e),
      draggingColumnKey: n
    }
  }
})
const Gc = ['data-left', 'data-left-gap']
;(Uc.render = function (e, t, n, o, l, r) {
  const i = L('HeaderExtraCell'),
    s = L('HeaderGroupCellVue'),
    u = L('STableHeaderRows'),
    c = L('HeaderCell')
  return (
    m(!0),
    y(
      a,
      null,
      S(
        e.columns,
        (t) => (
          m(),
          y(
            a,
            { key: t.columnKey },
            [
              t.__Internal__Column__
                ? (m(),
                  K(
                    i,
                    {
                      key: 0,
                      'prefix-cls': e.prefixCls,
                      column: t,
                      style: w(`width: ${t.finallyWidth}px; left: ${t.left - e.leftGap}px;`)
                    },
                    null,
                    8,
                    ['prefix-cls', 'column', 'style']
                  ))
                : t.children
                  ? (m(),
                    y(
                      'div',
                      D(
                        {
                          key: 1,
                          tabindex: '-1',
                          role: 'group-cell',
                          class: {
                            [`${e.prefixCls}-cell`]: !0,
                            [`${e.prefixCls}-header-cell`]: !0,
                            [`${e.prefixCls}-cell-group`]: !0,
                            [t.class || '']: !0,
                            [t.className || '']: !0,
                            [`${e.prefixCls}-drag-column-dragging`]:
                              e.draggingColumnKey === t.columnKey
                          },
                          'data-left': t.left,
                          'data-left-gap': e.leftGap,
                          style: `width: ${t.finallyWidth}px; left: ${t.left - e.leftGap}px;`,
                          ref_for: !0
                        },
                        e.cellProps(t)
                      ),
                      [
                        A(
                          s,
                          { 'prefix-cls': e.prefixCls, column: t, 'wrap-text': e.wrapText },
                          null,
                          8,
                          ['prefix-cls', 'column', 'wrap-text']
                        ),
                        x(
                          'div',
                          { class: g(`${e.prefixCls}-cell-group-children`) },
                          [
                            A(
                              u,
                              {
                                'prefix-cls': e.prefixCls,
                                columns: t.children,
                                'wrap-text': e.wrapText,
                                type: e.type,
                                'left-gap': t.left,
                                level: e.level + 1
                              },
                              null,
                              8,
                              ['prefix-cls', 'columns', 'wrap-text', 'type', 'left-gap', 'level']
                            )
                          ],
                          2
                        )
                      ],
                      16,
                      Gc
                    ))
                  : (m(),
                    K(
                      c,
                      {
                        key: 2,
                        style: w(`left: ${t.left - e.leftGap}px;`),
                        column: t,
                        'prefix-cls': e.prefixCls,
                        'wrap-text': e.wrapText,
                        level: e.level
                      },
                      null,
                      8,
                      ['style', 'column', 'prefix-cls', 'wrap-text', 'level']
                    ))
            ],
            64
          )
        )
      ),
      128
    )
  )
}),
  (Uc.__file = 'src/components/Header/HeaderRows.vue')
var Yc = e({
  name: 'STableHeaderWrap',
  components: { HeaderRows: Uc },
  directives: { resize: Gr },
  inheritAttrs: !1,
  props: { prefixCls: String, wrapText: { type: Boolean, default: !1 }, type: String },
  setup(e) {
    const t = h(),
      n = h(),
      o = h(),
      l = me(),
      r = v(() => l.leftHeaderColumns.value),
      a = v(() => l.centerHeaderColumns.value),
      i = v(() => l.visibleCenterHeaderColumns.value),
      s = v(() => l.rightHeaderColumns.value),
      u = v(() => l.maxHeaderHeight.value)
    Tc({ dragColumnPlaceholderRef: t, headerRef: n, maxHeaderHeight: u })
    const c = v(() => ({
        [`${e.prefixCls}-fix-left`]: !0,
        [`${e.prefixCls}-row-wrapper`]: !0,
        [`${e.prefixCls}-no-columns`]: !r.value.length,
        [`${e.prefixCls}-last-columns`]:
          r.value.length && 0 === s.value.length && 0 === a.value.length
      })),
      d = v(() => ({
        [`${e.prefixCls}-fix-right`]: !0,
        [`${e.prefixCls}-row-wrapper`]: !0,
        [`${e.prefixCls}-no-columns`]: !s.value.length,
        [`${e.prefixCls}-last-columns`]: s.value.length
      })),
      p = v(() => ({
        [`${e.prefixCls}-center`]: !0,
        [`${e.prefixCls}-row-wrapper`]: !0,
        [`${e.prefixCls}-no-columns`]: !a.value.length,
        [`${e.prefixCls}-last-columns`]: a.value.length && 0 === s.value.length
      })),
      f = v(() =>
        'left' === e.type
          ? c.value
          : 'center' === e.type
            ? p.value
            : 'right' === e.type
              ? d.value
              : ''
      ),
      m = v(() => ({ [`${e.prefixCls}-center-viewport`]: !0 })),
      y = v(() => ({ [`${e.prefixCls}-center-container`]: !0 })),
      g = v(() => ({ width: `${l.centerWidth.value}px` })),
      w = v(() => ({})),
      x = v(() => {
        const e = `${l.leftWidth.value}px`
        return { width: e, minWidth: e, maxWidth: e }
      }),
      b = v(() => {
        const e = `${l.rightWidth.value}px`
        return { width: e, minWidth: e, maxWidth: e }
      }),
      C = v(() =>
        'left' === e.type
          ? x.value
          : 'center' === e.type
            ? w.value
            : 'right' === e.type
              ? b.value
              : {}
      ),
      S = v(() => (l.rightWidth.value ? void 0 : { display: 'none' }))
    return {
      fixLeftClass: c,
      fixRightClass: d,
      centerClass: p,
      containerClass: y,
      viewportClass: m,
      rightStyle: b,
      centerStyle: w,
      leftStyle: x,
      containerStyle: g,
      centerColumns: a,
      headerRef: n,
      tableContext: l,
      centerContainerRef: o,
      leftGap: (e) =>
        'left' === e
          ? 0
          : 'center' === e
            ? l.leftWidth.value
            : l.leftWidth.value + l.centerWidth.value,
      visibleCenterHeaderColumns: i,
      leftColumns: r,
      rightColumns: s,
      dragColumnPlaceholderRef: t,
      shadowRightStyle: S,
      rootClass: f,
      rootStyle: C
    }
  }
})
;(Yc.render = function (e, t, n, o, l, r) {
  const i = L('HeaderRows')
  return ('center' === e.type && e.centerColumns.length) || 'center' !== e.type
    ? (m(),
      y(
        'div',
        { key: 0, ref: 'headerRef', class: g(e.rootClass), style: w(e.rootStyle) },
        [
          'left' === e.type
            ? (m(),
              y(
                a,
                { key: 0 },
                [
                  A(
                    i,
                    {
                      'prefix-cls': e.prefixCls,
                      'wrap-text': e.wrapText,
                      type: 'left',
                      columns: e.leftColumns,
                      'left-gap': e.leftGap('left')
                    },
                    null,
                    8,
                    ['prefix-cls', 'wrap-text', 'columns', 'left-gap']
                  ),
                  x('div', { class: g(`${e.prefixCls}-cell-shadow-left`) }, null, 2),
                  _(
                    x(
                      'span',
                      {
                        ref: 'dragColumnPlaceholderRef',
                        class: g(`${e.prefixCls}-drag-column-placeholder`)
                      },
                      null,
                      2
                    ),
                    [[O, e.tableContext.leftWidth.value]]
                  )
                ],
                64
              ))
            : 'center' === e.type
              ? (m(),
                y(
                  a,
                  { key: 1 },
                  [
                    x(
                      'div',
                      {
                        ref: 'centerContainerRef',
                        class: g(e.containerClass),
                        style: w(e.containerStyle)
                      },
                      [
                        A(
                          i,
                          {
                            'prefix-cls': e.prefixCls,
                            'wrap-text': e.wrapText,
                            type: 'center',
                            columns: e.visibleCenterHeaderColumns,
                            'left-gap': e.leftGap('center')
                          },
                          null,
                          8,
                          ['prefix-cls', 'wrap-text', 'columns', 'left-gap']
                        )
                      ],
                      6
                    ),
                    _(
                      x(
                        'span',
                        {
                          ref: 'dragColumnPlaceholderRef',
                          class: g(`${e.prefixCls}-drag-column-placeholder`)
                        },
                        null,
                        2
                      ),
                      [[O, e.tableContext.centerWidth.value]]
                    )
                  ],
                  64
                ))
              : (m(),
                y(
                  a,
                  { key: 2 },
                  [
                    x(
                      'div',
                      {
                        class: g(`${e.prefixCls}-cell-shadow-right`),
                        style: w(e.shadowRightStyle)
                      },
                      null,
                      6
                    ),
                    A(
                      i,
                      {
                        'prefix-cls': e.prefixCls,
                        'wrap-text': e.wrapText,
                        type: 'right',
                        columns: e.rightColumns,
                        'left-gap': e.leftGap('right')
                      },
                      null,
                      8,
                      ['prefix-cls', 'wrap-text', 'columns', 'left-gap']
                    ),
                    _(
                      x(
                        'span',
                        {
                          ref: 'dragColumnPlaceholderRef',
                          class: g(`${e.prefixCls}-drag-column-placeholder`)
                        },
                        null,
                        2
                      ),
                      [[O, e.tableContext.rightWidth.value]]
                    )
                  ],
                  64
                ))
        ],
        6
      ))
    : C('v-if', !0)
}),
  (Yc.__file = 'src/components/Header/HeaderRowsWrap.vue')
var Xc = e({
  name: 'STableHeader',
  components: { HeaderRowsWrap: Yc, XScroll: zu },
  directives: { resize: Gr },
  inheritAttrs: !1,
  props: {
    prefixCls: String,
    wrapText: { type: Boolean, default: !1 },
    sticky: { type: [Boolean, Object], default: !1 }
  },
  emits: ['scrollLeft', 'resizeheight'],
  setup(e) {
    const t = h(),
      n = h(),
      l = me()
    o(si, n)
    const r = v(() => l.maxHeaderHeight.value),
      { addHScrollDom: a, removeHScrollDom: i } = Nu()
    M(() => {
      a(n.value)
    }),
      R(() => {
        i(n.value)
      })
    const s = v(() => l.props.showHeaderScrollbar),
      u = v(() => ({
        [`${e.prefixCls}-header`]: !0,
        [`${e.prefixCls}-sticky-header`]: e.sticky,
        [`${e.prefixCls}-show-header-scrollbar`]: s.value
      })),
      c = v(() => ({ [`${e.prefixCls}-center-viewport`]: !0 })),
      d = v(() => ({
        height: `calc(100% + ${l.showHorizontalScrollbar.value ? l.scrollBarSize.value || 15 : 0}px)`
      })),
      p = v(() => {
        const t = { height: `${r.value}px` }
        return (
          e.sticky &&
            (t.top = `${('object' == typeof e.sticky ? e.sticky.offsetHeader : 0) || 0}px`),
          t
        )
      })
    return {
      headerClass: u,
      viewportClass: c,
      viewportStyle: d,
      scrollbarStyle: v(() => {
        const e = `${l.showVerticalScrollbar.value ? l.scrollBarSize.value : 0}px`
        return {
          display: '0px' === e ? 'none' : 'block',
          width: e,
          minWidth: e,
          maxWidth: e,
          position: 'sticky',
          right: `-${e}`
        }
      }),
      headerStyle: p,
      headerRef: t,
      viewportRef: n,
      maxHeaderHeight: r,
      showHeaderScrollbar: s
    }
  }
})
;(Xc.render = function (e, t, n, o, l, r) {
  const i = L('HeaderRowsWrap'),
    s = L('XScroll'),
    u = k('resize')
  return (
    m(),
    y(
      a,
      null,
      [
        _(
          (m(),
          y(
            'div',
            {
              key: 'header',
              ref: 'headerRef',
              role: 'presentation',
              class: g(e.headerClass),
              style: w(e.headerStyle),
              onResizeheight: t[0] || (t[0] = (t) => e.$emit('resizeheight', t))
            },
            [
              x(
                'div',
                { ref: 'viewportRef', class: g(e.viewportClass), style: w(e.viewportStyle) },
                [
                  x(
                    'div',
                    { class: g(`${e.prefixCls}-header-container`) },
                    [
                      A(
                        i,
                        {
                          key: 'left',
                          'prefix-cls': e.prefixCls,
                          'wrap-text': e.wrapText,
                          type: 'left'
                        },
                        null,
                        8,
                        ['prefix-cls', 'wrap-text']
                      ),
                      A(
                        i,
                        {
                          key: 'center',
                          'prefix-cls': e.prefixCls,
                          'wrap-text': e.wrapText,
                          type: 'center'
                        },
                        null,
                        8,
                        ['prefix-cls', 'wrap-text']
                      ),
                      A(
                        i,
                        {
                          key: 'right',
                          'prefix-cls': e.prefixCls,
                          'wrap-text': e.wrapText,
                          type: 'right'
                        },
                        null,
                        8,
                        ['prefix-cls', 'wrap-text']
                      )
                    ],
                    2
                  )
                ],
                6
              ),
              x(
                'div',
                { class: g(`${e.prefixCls}-header-scrollbar`), style: w(e.scrollbarStyle) },
                null,
                6
              ),
              e.showHeaderScrollbar ? (m(), K(s, { key: 0, 'only-auto-show': '' })) : C('v-if', !0)
            ],
            38
          )),
          [[u, void 0, 'height']]
        ),
        e.showHeaderScrollbar ? (m(), K(s, { key: 0, 'not-show-auto': '' })) : C('v-if', !0)
      ],
      64
    )
  )
}),
  (Xc.__file = 'src/components/Header/Header.vue')
var qc = () => {
    const e = me().allColumns.value
    return A('colgroup', null, [
      e.map((e) => {
        const { finallyWidth: t } = e
        return A('col', { style: { width: `${t}px` } }, null)
      })
    ])
  },
  Qc = e({
    name: 'HeaderRow',
    components: { HeaderExtraCell: Wc, HeaderCellVue: Dc },
    props: {
      prefixCls: String,
      wrapText: Boolean,
      level: Number,
      cells: { type: Array, default: () => [] }
    },
    setup() {}
  })
;(Qc.render = function (e, t, n, o, l, r) {
  const i = L('HeaderExtraCell'),
    s = L('HeaderCellVue')
  return (
    m(),
    y('tr', null, [
      (m(!0),
      y(
        a,
        null,
        S(
          e.cells,
          (t) => (
            m(),
            y(
              a,
              { key: t.key },
              [
                t.column.__Internal__Column__
                  ? (m(),
                    K(
                      i,
                      {
                        key: 0,
                        component: 'th',
                        'prefix-cls': e.prefixCls,
                        column: t.column,
                        'additional-props': {
                          colstart: t.colStart,
                          colend: t.colEnd,
                          rowspan: t.rowSpan,
                          colspan: t.colSpan
                        }
                      },
                      null,
                      8,
                      ['prefix-cls', 'column', 'additional-props']
                    ))
                  : (m(),
                    K(
                      s,
                      {
                        key: 1,
                        column: t.column,
                        'prefix-cls': e.prefixCls,
                        'wrap-text': e.wrapText,
                        level: e.level,
                        component: 'th',
                        'additional-props': {
                          colstart: t.colStart,
                          colend: t.colEnd,
                          rowspan: t.rowSpan,
                          colspan: t.colSpan
                        }
                      },
                      null,
                      8,
                      ['column', 'prefix-cls', 'wrap-text', 'level', 'additional-props']
                    ))
              ],
              64
            )
          )
        ),
        128
      ))
    ])
  )
}),
  (Qc.__file = 'src/components/AutoHeightHeader/HeaderRow.vue')
var Zc = e({
  name: 'STableHeader',
  components: { ColGroup: qc, HeaderRowVue: Qc, XScroll: zu },
  directives: { resize: Gr },
  inheritAttrs: !1,
  props: {
    prefixCls: String,
    wrapText: { type: Boolean, default: !1 },
    sticky: { type: [Boolean, Object], default: !1 }
  },
  emits: ['scrollLeft', 'resizeheight'],
  setup(e) {
    const t = h(),
      n = h(),
      l = me(),
      r = h(0),
      a = h()
    o(si, n), o(ui, !0)
    const i = v(() => l.props.showHeaderScrollbar),
      { addHScrollDom: s, removeHScrollDom: u } = Nu()
    M(() => {
      s(n.value)
    }),
      R(() => {
        u(n.value)
      }),
      Tc({ dragColumnPlaceholderRef: a, headerRef: t, maxHeaderHeight: r })
    const c = v(() => ({
        [`${e.prefixCls}-header`]: !0,
        [`${e.prefixCls}-auto-header-height`]: !0,
        [`${e.prefixCls}-sticky-header`]: e.sticky,
        [`${e.prefixCls}-show-header-scrollbar`]: i.value
      })),
      d = v(() => ({ [`${e.prefixCls}-center-viewport`]: !0 })),
      p = v(() => ({
        height: `calc(100% + ${l.showHorizontalScrollbar.value ? l.scrollBarSize.value || 15 : 0}px)`
      })),
      f = v(() => {
        const t = { height: `${r.value}px` }
        return (
          e.sticky &&
            (t.top = `${('object' == typeof e.sticky ? e.sticky.offsetHeader : 0) || 0}px`),
          t
        )
      }),
      m = v(() => {
        const e = `${l.showVerticalScrollbar.value ? l.scrollBarSize.value : 0}px`
        return {
          display: '0px' === e ? 'none' : 'block',
          width: e,
          minWidth: e,
          maxWidth: e,
          position: 'sticky',
          right: `-${e}`
        }
      }),
      y = v(() => (l.rightWidth.value ? void 0 : { display: 'none' })),
      g = v(() =>
        l.leftWidth.value
          ? void 0
          : { position: 'absolute', left: '0px', top: '0px', bottom: '0px' }
      )
    return {
      headerClass: c,
      viewportClass: d,
      columnRows: Ve(() => l.columnRowsForAutoHeaderHeight.value),
      viewportStyle: p,
      scrollbarStyle: m,
      headerStyle: f,
      headerRef: t,
      dragColumnPlaceholderRef: a,
      viewportRef: n,
      maxHeaderHeight: r,
      handleResize: (e) => {
        r.value = e.detail.height
      },
      shadowRightStyle: y,
      shadowLeftStyle: g,
      showHeaderScrollbar: i
    }
  }
})
;(Zc.render = function (e, t, n, o, l, r) {
  const i = L('ColGroup'),
    s = L('HeaderRowVue'),
    u = L('XScroll'),
    c = k('resize')
  return (
    m(),
    y(
      a,
      null,
      [
        _(
          (m(),
          y(
            'div',
            {
              key: 'header',
              class: g(e.headerClass),
              style: w(e.headerStyle),
              onResizeheight: t[1] || (t[1] = (t) => e.$emit('resizeheight', t))
            },
            [
              x(
                'div',
                { ref: 'viewportRef', class: g(e.viewportClass), style: w(e.viewportStyle) },
                [
                  x(
                    'div',
                    { ref: 'headerRef', class: g(`${e.prefixCls}-header-container`) },
                    [
                      _(
                        (m(),
                        y(
                          'table',
                          {
                            style: {
                              'table-layout': 'fixed',
                              width: '100%',
                              'border-collapse': 'separate',
                              'border-spacing': '0',
                              position: 'absolute'
                            },
                            onResizeheight:
                              t[0] || (t[0] = (...t) => e.handleResize && e.handleResize(...t))
                          },
                          [
                            A(i),
                            x(
                              'thead',
                              { class: g(`${e.prefixCls}-thead`) },
                              [
                                (m(!0),
                                y(
                                  a,
                                  null,
                                  S(
                                    e.columnRows,
                                    (t, n) => (
                                      m(),
                                      K(
                                        s,
                                        {
                                          key: t.rowIndex,
                                          level: n + 1,
                                          'prefix-cls': e.prefixCls,
                                          cells: t,
                                          'wrap-text': e.wrapText
                                        },
                                        null,
                                        8,
                                        ['level', 'prefix-cls', 'cells', 'wrap-text']
                                      )
                                    )
                                  ),
                                  128
                                ))
                              ],
                              2
                            )
                          ],
                          32
                        )),
                        [[c, void 0, 'height']]
                      ),
                      x(
                        'span',
                        {
                          ref: 'dragColumnPlaceholderRef',
                          class: g(`${e.prefixCls}-drag-column-placeholder`)
                        },
                        null,
                        2
                      )
                    ],
                    2
                  )
                ],
                6
              ),
              x(
                'div',
                { class: g(`${e.prefixCls}-header-scrollbar`), style: w(e.scrollbarStyle) },
                null,
                6
              ),
              e.shadowLeftStyle
                ? (m(),
                  y(
                    'div',
                    {
                      key: 0,
                      class: g(`${e.prefixCls}-cell-shadow-left`),
                      style: w(e.shadowLeftStyle)
                    },
                    null,
                    6
                  ))
                : C('v-if', !0),
              e.shadowRightStyle
                ? (m(),
                  y(
                    'div',
                    {
                      key: 1,
                      class: g(`${e.prefixCls}-cell-shadow-right`),
                      style: w(e.shadowRightStyle)
                    },
                    null,
                    6
                  ))
                : C('v-if', !0),
              e.showHeaderScrollbar ? (m(), K(u, { key: 2, 'only-auto-show': '' })) : C('v-if', !0)
            ],
            38
          )),
          [[c, void 0, 'height']]
        ),
        e.showHeaderScrollbar ? (m(), K(u, { key: 0, 'not-show-auto': '' })) : C('v-if', !0)
      ],
      64
    )
  )
}),
  (Zc.__file = 'src/components/AutoHeightHeader/Header.vue')
var Jc = e({
  name: 'MeasureWidth',
  inheritAttrs: !1,
  setup: () => ({
    outStyle:
      'position: absolute; top: 0px; left: 0px; pointer-events: none; height: 0px; overflow: hidden; z-index: -999; padding: 0px; margin: 0px; width: 1px;'
  })
})
let ed
;(Jc.render = function (e, t, n, o, l, r) {
  return m(), y('div', { style: w(e.outStyle) }, null, 4)
}),
  (Jc.__file = 'src/components/MeasureWidth.vue')
const td = () => ({})
var nd = ({
  leftColumns: e,
  rightColumns: t,
  visibleCenterColumns: o,
  allColumns: l,
  data: a,
  mergedRowHeights: s,
  getColumnPosition: u,
  bodyWidth: c,
  leftWidth: d,
  centerWidth: v,
  getRowHeight: f,
  customCell: h
}) => {
  const m = n({}),
    y = n({}),
    g = n(new Map()),
    w = (e, t, n, o, l) => {
      var a
      const {
          customRender: s,
          originColumn: c,
          dataIndex: d,
          columnIndex: p,
          left: v,
          customCell: m
        } = t,
        y = {},
        g =
          (null === (a = m || h.value) || void 0 === a
            ? void 0
            : a({ record: o, rowIndex: n, column: c })) || {},
        w = Object.assign(
          { overflow: l },
          ((e = '', t) => {
            const n = {},
              o = /:(.+)/
            return 'object' == typeof e
              ? e
              : (e.split(/;(?![^(]*\))/g).forEach(function (e) {
                  if (e) {
                    const l = e.split(o)
                    if (l.length > 1) {
                      const e = t ? r(l[0].trim()) : l[0].trim()
                      n[e] = l[1].trim()
                    }
                  }
                }),
                n)
          })(g.style || {})
        ),
        x = Object.assign({}, g)
      if (s) {
        const e = Ie(o, d),
          t = s({ text: e, value: e, record: o, index: n, column: c })
        !(function (e) {
          return e && 'object' == typeof e && !Array.isArray(e) && !i(e)
        })(t)
          ? (y.children = t)
          : (Object.assign(x, t.props || {}), (y.children = t.children))
      }
      ;(x.colSpan = void 0 === x.colSpan ? 1 : x.colSpan),
        (x.rowSpan = void 0 === x.rowSpan ? 1 : x.rowSpan)
      const { width: b } = u(p, x.colSpan)
      return (
        Object.assign(w, { width: `${b}px`, left: v - e + 'px' }),
        0 === b && (w.display = 'none'),
        x.colSpan > 1 && (w.zIndex = 1),
        x.rowSpan > 1 && (w.height = f(n, x.rowSpan) - 1 + 'px'),
        (y.props = Object.assign({}, x, { style: w })),
        y
      )
    }
  return (
    p(() => {
      const n = {},
        r = {},
        i = (e, t, o, a, i, s, u, c) => {
          const d = o.length
          let p,
            v = 0
          for (let e = 0; e < d; e++) {
            const { columnKey: l, columnIndex: c } = o[e],
              d = w(t, o[e], i, s, u)
            ;(n[a][l] = d),
              d.props.rowSpan > 1 && (r[a] = !0),
              0 === e && 0 === d.props.colSpan && (v = c)
          }
          if (0 !== v)
            for (let e = v - 1; e >= 0; e--) {
              const o = l.value[e]
              if (o.fixed) break
              const c = w(t, o, i, s, u)
              if (0 !== c.props.colSpan) {
                ;(p = o), (n[a][o.columnKey] = c), c.props.rowSpan > 1 && (r[a] = !0)
                break
              }
            }
          if (p) {
            const e = o.slice()
            e.push(p), null == c || c.set(a, e)
          } else null == c || c.set(a, o)
        },
        u = new Map()
      for (let l = 0, r = a.value.length; l < r; l++) {
        if (!a.value[l]) continue
        const { record: r, isExpandRow: p, rowKey: f, rowIndex: h } = a.value[l]
        n[f] = {}
        const m = s.value[f] ? 'hidden' : 'initial'
        p
          ? (n[f][yi] = { props: { style: { left: '0px', width: `${c.value}px`, zIndex: 1 } } })
          : (i(0, 0, e.value, f, h, r, m),
            i(0, d.value, o.value, f, h, r, m, u),
            i(0, d.value + v.value, t.value, f, h, r, m))
      }
      ;(m.value = n), (y.value = r), (g.value = u)
    }),
    { allCellProps: m, hasMultiRowSpanInfo: y, centerRowColumnsMap: g }
  )
}
const od = h(''),
  ld = (e) => {
    od.value = e
  }
var rd = () => {
  const e = h(''),
    t = v(() => od.value),
    n = v(() =>
      (function (e) {
        return { code: 3 }
      })(t.value)
    ),
    o = (e) => {
      const t = e.getDate(),
        n = e.getMonth(),
        o = e.getFullYear()
      return (
        t +
        ' ' +
        [
          'January',
          'February',
          'March',
          'April',
          'May',
          'June',
          'July',
          'August',
          'September',
          'October',
          'November',
          'December'
        ][n] +
        ' ' +
        o
      )
    }
  return (
    p(() => {
      switch (n.value.code) {
        case 1:
          break
        case 3:
          break
        case 2:
          ;(t = o(n.value.expiredTime)), (l = o(Ju()))

          break
        default:
          e.value = ''
      }
      var t, l
      n.value.isTrial && ((e) => {})(o(n.value.expiredTime))
    }),
    { status: n, watermarkMsg: e, key: t }
  )
}
var ad = (e, t, n, o = 4) => {
    if (e == t) return pi(() => {})
    const l = () => (
      (e += (t - e) / o), Math.abs(e - t) < 1 ? (n(t, !0), pi(() => {})) : (n(e, !1), pi(l))
    )
    return l()
  },
  id = function () {
    return Ft.Date.now()
  },
  sd = Math.max,
  ud = Math.min
function cd(e, t, n) {
  var o,
    l,
    r,
    a,
    i,
    s,
    u = 0,
    c = !1,
    d = !1,
    p = !0
  if ('function' != typeof e) throw new TypeError('Expected a function')
  function v(t) {
    var n = o,
      r = l
    return (o = l = void 0), (u = t), (a = e.apply(r, n))
  }
  function f(e) {
    var n = e - s
    return void 0 === s || n >= t || n < 0 || (d && e - u >= r)
  }
  function h() {
    var e = id()
    if (f(e)) return m(e)
    i = setTimeout(
      h,
      (function (e) {
        var n = t - (e - s)
        return d ? ud(n, r - (e - u)) : n
      })(e)
    )
  }
  function m(e) {
    return (i = void 0), p && o ? v(e) : ((o = l = void 0), a)
  }
  function y() {
    var e = id(),
      n = f(e)
    if (((o = arguments), (l = this), (s = e), n)) {
      if (void 0 === i)
        return (function (e) {
          return (u = e), (i = setTimeout(h, t)), c ? v(e) : a
        })(s)
      if (d) return clearTimeout(i), (i = setTimeout(h, t)), v(s)
    }
    return void 0 === i && (i = setTimeout(h, t)), a
  }
  return (
    (t = Za(t) || 0),
    qt(n) &&
      ((c = !!n.leading),
      (r = (d = 'maxWait' in n) ? sd(Za(n.maxWait) || 0, t) : r),
      (p = 'trailing' in n ? !!n.trailing : p)),
    (y.cancel = function () {
      void 0 !== i && clearTimeout(i), (u = 0), (o = s = l = i = void 0)
    }),
    (y.flush = function () {
      return void 0 === i ? a : m(id())
    }),
    y
  )
}
const dd = []
var pd = e({
  name: 'STable',
  components: {
    SBody: lc,
    SHeader: Xc,
    Spin: Z,
    Pagination: J,
    TableSlotsContextProvider: Qi,
    MeasureWidth: Jc,
    AutoHeightHeader: Zc,
    PopupContainer: qr
  },
  inheritAttrs: !1,
  props: Zr(),
  emits: [
    'update:pagination',
    'scroll',
    'update:selectedRowKeys',
    'update:expandedRowKeys',
    'update:columns',
    'update:sorter',
    'update:filters',
    'expand',
    'expandedRowsChange',
    'resizeColumn',
    'update:dataSource',
    'cellKeydown'
  ],
  slots: Object,
  setup(e, { expose: t, emit: r, slots: a }) {
    const i = v(() => {
        var t
        return null !== (t = e.rowKey) && void 0 !== t ? t : 'key'
      }),
      s = n(null),
      {
        editCellKeys: u,
        openEditor: c,
        closeEditor: f
      } = (() => {
        const e = n([]),
          t = n({}),
          l = (n, o) => {
            null != n &&
              (Re(n) ? (e.value = n) : e.value.includes(n) || (e.value = [n]),
              Object.assign(t.value, o || {}))
          },
          r = (n) => {
            if (void 0 === n) return (e.value = []), void (t.value = {})
            const o = Re(n) ? n : [n]
            ;(e.value = e.value.filter((e) => !o.includes(e))),
              o.forEach((e) => {
                delete t.value[e]
              })
          }
        return (
          o(Vi, { editCellKeys: e, openEditor: l, closeEditor: r, oldValuesMap: t }),
          { editCellKeys: e, openEditor: l, closeEditor: r }
        )
      })(),
      m = v(() => e.getPopupContainer),
      { status: y, watermarkMsg: g } = rd(),
      w = new Map(),
      x = h(null),
      b = h(null),
      C = new Map(),
      S = h(null),
      E = n(null),
      k = v(() => (!0 === e.summaryFixed || '' === e.summaryFixed ? 'bottom' : e.summaryFixed)),
      _ = h(0)
    p(() => {
      We(
        !('function' == typeof i.value && i.value.length > 1),
        'surely-vue/table',
        '`index` parameter of `rowKey` function is deprecated. There is no guarantee that it will work as expected.'
      )
    })
    const K = l('localeData', {
        antLocale: {
          Table: {
            triggerDesc: 'Click to sort descending',
            triggerAsc: 'Click to sort ascending',
            cancelSort: 'Click to cancel sorting'
          }
        }
      }),
      I = v(() => {
        const t = (null == K ? void 0 : K.antLocale) || {}
        return {
          ...('zh-cn' === t.locale
            ? { triggerDesc: '点击降序', triggerAsc: '点击升序', cancelSort: '取消排序' }
            : {}),
          ...(t.Table || {}),
          ...(e.locale || {})
        }
      }),
      O = h(0),
      P = h(0),
      T = h(),
      M = h(0),
      j = h(0),
      A = n(),
      H = Ve(() => {
        var t, n
        return null !== (t = e.scrollX) && void 0 !== t
          ? t
          : null === (n = e.scroll) || void 0 === n
            ? void 0
            : n.x
      }),
      D = Ve(() => {
        var t, n, o
        return null !==
          (o =
            null !== (n = null === (t = e.scroll) || void 0 === t ? void 0 : t.y) && void 0 !== n
              ? n
              : e.height) && void 0 !== o
          ? o
          : e.maxHeight
      }),
      F = h('number' == typeof H.value ? H.value : 0)
    d(H, () => {
      F.value = 'number' == typeof H.value ? H.value : 0
    })
    const B = Ve(() => !(!1 === e.virtual || !D.value)),
      N = Ve(() => e.xVirtual || (!1 !== e.virtual && !1 !== e.xVirtual)),
      z = v(() =>
        'function' == typeof i.value
          ? i.value
          : (e) => {
              var t
              return null === (t = e) || void 0 === t ? void 0 : t[i.value]
            }
      ),
      L = n([]),
      W = n([])
    let U, G
    d(
      () => e.deepWatchDataSource,
      () => {
        U && U(),
          (U = d(
            () => e.dataSource,
            () => {
              ;(L.value = $(e.dataSource) || dd), V(L)
            },
            { immediate: !0, deep: !!e.deepWatchDataSource }
          ))
      },
      { immediate: !0 }
    ),
      d(
        () => e.deepWatchColumns,
        () => {
          G && G(),
            (G = d(
              () => e.columns,
              () => {
                ;(W.value = $(e.columns) || dd), V(W)
              },
              { immediate: !0, deep: !!e.deepWatchColumns }
            ))
        },
        { immediate: !0 }
      )
    const Y = v(() => e.childrenColumnName || 'children'),
      {
        getRecordByKey: Z,
        getIndexsByKey: J,
        getKeyByIndexs: ee,
        allDataRowKeys: te,
        allDataRootRowKeys: ne
      } = (function (e, t, o) {
        const l = n([]),
          r = n([]),
          a = new Map(),
          i = new Map(),
          s = new Map()
        return (
          d(
            [e, t, o],
            () => {
              a.clear(), i.clear(), s.clear()
              const n = [],
                u = [],
                c = o.value,
                d = t.value
              !(function e(t, o = [], l = 0) {
                t.forEach((t, r) => {
                  const p = c(t, r)
                  We(
                    !a.get(p),
                    'Table',
                    `You set a duplicate key ${p}, it will cause rendering errors. Please check carefully.`
                  ),
                    a.set(p, t)
                  const v = o.concat([r])
                  i.set(p, v),
                    s.set(v.join('-'), p),
                    n.push(p),
                    0 === l && u.push(p),
                    t && 'object' == typeof t && d in t && e(t[d] || [], v, l + 1)
                })
              })(e.value),
                (l.value = n),
                (r.value = u)
            },
            { immediate: !0 }
          ),
          {
            getRecordByKey: (e) => $(a.get(e)),
            getIndexsByKey: (e) => i.get(e),
            allDataRowKeys: l,
            allDataRootRowKeys: r,
            getKeyByIndexs: (e) => s.get(e)
          }
        )
      })(L, Y, z),
      oe = n([])
    p(() => {
      e.defaultExpandedRowKeys && (oe.value = e.defaultExpandedRowKeys),
        e.defaultExpandAllRows && (oe.value = te.value)
    })()
    const le = v(() => {
        const t = e.rowSelection || {},
          { checkStrictly: n = !0 } = t
        return { ...t, checkStrictly: n }
      }),
      re = v(() => new Set(e.expandedRowKeys || oe.value || [])),
      ae = v(() => {
        const t = e.loading
        return 'boolean' == typeof t
          ? { spinning: t }
          : 'object' == typeof t
            ? { spinning: !0, ...t }
            : { spinning: !1 }
      })
    X(() => {
      st({ left: 0, top: 0 })
    })
    let ie = () => {}
    const se = n(
        (function (e) {
          if ('undefined' == typeof document) return 0
          if (e || void 0 === ed) {
            const e = document.createElement('div')
            ;(e.style.width = '100%'), (e.style.height = '200px')
            const t = document.createElement('div'),
              n = t.style
            ;(n.position = 'absolute'),
              (n.top = '0'),
              (n.left = '0'),
              (n.pointerEvents = 'none'),
              (n.visibility = 'hidden'),
              (n.width = '200px'),
              (n.height = '150px'),
              (n.overflow = 'hidden'),
              t.appendChild(e),
              document.body.appendChild(t)
            const o = e.offsetWidth
            t.style.overflow = 'scroll'
            let l = e.offsetWidth
            o === l && (l = t.clientWidth), document.body.removeChild(t), (ed = o - l)
          }
          return ed
        })()
      ),
      ue = v(() => ('small' === e.size ? 39 : 'middle' === e.size ? 47 : 55)),
      de = v(() => e.expandedRowRender),
      pe = Ve(() =>
        L.value.some((e) => {
          var t
          return null === (t = e) || void 0 === t ? void 0 : t[Y.value]
        })
          ? 'nest'
          : de.value
            ? 'row'
            : null
      ),
      ve = Ve(() => !!e.expandedRowRender),
      fe = wi({
        props: e,
        rawColumns: W,
        bodyScrollWidth: F,
        baseHeight: ue,
        measureWidthRef: A,
        expandable: ve,
        expandType: pe,
        scrollLeft: P,
        bodyWidth: M,
        xVirtual: N,
        draggingColumnKey: S,
        latestRangeStartCell: E
      }),
      {
        sortedData: me,
        sorterStates: ye,
        sorter: ge,
        changeSorter: we
      } = Oi(0, L, fe.allColumns, (e, t) => {
        O.value > j.value && pt(), ie({ sorter: e, sorterStates: t }, 'sort', !1)
      }),
      {
        filterData: xe,
        filterStates: be,
        filters: Ce,
        changeFilter: Se
      } = (function (e, t, n, o) {
        const l = h($i(n.value, !0)),
          r = h([])
        p(() => {
          const e = $i(n.value, !1)
          let t = []
          const o = e.every(({ filteredKeys: e }) => void 0 === e)
          if (o) t = l.value
          else {
            const n = e.every(({ filteredKeys: e }) => void 0 !== e)
            We(o || n, 'Table', '`FilteredKeys` should all be controlled or not controlled.'),
              (t = e)
          }
          r.value === t || xi(r.value, t) || (r.value = t)
        })
        const a = v(() => Ti(r.value)),
          i = v(() => Mi(t.value, r.value))
        return {
          filterStates: r,
          filters: a,
          filterData: i,
          getFilters: (e) => Mi(t.value, e),
          changeFilter: (e) => {
            const t = r.value.filter(({ key: t }) => t !== e.key)
            t.push(e), (l.value = t), o(Ti(t), t)
          }
        }
      })(0, me, fe.allColumns, (e, t) => {
        ie({ filters: e, filterStates: t }, 'filter', !0)
      }),
      Ee = Ve(() => xe.value.length),
      ke = v(() =>
        !1 === e.pagination
          ? {}
          : (function (e, t) {
              const n = { current: t.current, pageSize: t.pageSize },
                o = e && 'object' == typeof e ? e : {}
              return (
                Object.keys(o).forEach((e) => {
                  const o = t[e]
                  'function' != typeof o && (n[e] = o)
                }),
                n
              )
            })(e.pagination, Ke.value)
      ),
      _e = (t, n) => {
        const o = { ...ke.value, current: t, pageSize: n }
        e['onUpdate:pagination'] &&
          r(
            'update:pagination',
            Q(e.pagination)
              ? Object.assign(e.pagination || {}, o)
              : Object.assign({}, e.pagination, o)
          )
      },
      {
        mergedPagination: Ke,
        pos: Oe,
        refreshPagination: $e,
        onChange: Pe,
        onShowSizeChange: Ae,
        pageData: He
      } = bi(Ee, e, xe, (e, t) => {
        const n = { ...ke.value, current: e, pageSize: t }
        _e(e, t), pt(), ie({ pagination: n }, 'paginate')
      }),
      {
        flattenData: De,
        keyEntities: Fe,
        pageDataRowKeys: Be,
        pageDataEnableRowKeys: Ne,
        checkboxPropsMap: ze,
        getRowFlattenIndexByKey: Le,
        isMyChildren: Ue,
        getRowByFlattenIndex: Ge
      } = (function (e, t, o, l, r, a) {
        const i = n([]),
          s = n({}),
          u = n([]),
          c = n([]),
          v = n(new Map()),
          f = n(td)
        return (
          p(() => {
            f.value = a.value.getCheckboxProps || td
          }),
          d(
            [e, t, l, o, f],
            () => {
              const n = l.value,
                a = o.value,
                d = t.value,
                p = r.value,
                h = {},
                m = [],
                y = [],
                g = new Map()
              let w = 0
              const x = (e, t, o, l = 0, r = null) => {
                const i = [],
                  s = f.value
                return (
                  e.forEach((e, u) => {
                    const c = n(e, u),
                      v = s(e, u),
                      f = (function (e, t) {
                        return `${e}-${t}`
                      })(r ? r.pos : '0', u),
                      b = o && (null == a ? void 0 : a.has(c)),
                      C = {
                        record: e,
                        indent: t,
                        rowKey: c,
                        rowIndex: u,
                        pos: f,
                        level: l,
                        flattenIndex: w
                      },
                      S = Object.assign({ parent: r }, C)
                    if (
                      ((h[c] = S),
                      m.push(c),
                      g.set(c, v),
                      v.disabled || y.push(c),
                      S.parent &&
                        ((S.parent.children = S.parent.children || []), S.parent.children.push(S)),
                      o && (i.push(C), (w += 1)),
                      o && 0 === t && 'row' === p)
                    ) {
                      const n = `__Internal__Expand__Key_${c}`
                      b &&
                        (i.push({
                          record: e,
                          indent: t,
                          rowKey: n,
                          isExpandRow: !0,
                          rowIndex: u,
                          pos: f,
                          level: l,
                          flattenIndex: w
                        }),
                        (w += 1))
                    }
                    e &&
                      'object' == typeof e &&
                      d in e &&
                      i.push(...x(e[d] || [], t + 1, b, l + 1, S))
                  }),
                  i
                )
              }
              ;(i.value = x(e.value, 0, !0)),
                (s.value = h),
                (u.value = m),
                (c.value = y),
                (v.value = g)
            },
            { immediate: !0 }
          ),
          {
            flattenData: i,
            keyEntities: s,
            pageDataRowKeys: u,
            pageDataEnableRowKeys: c,
            checkboxPropsMap: v,
            getRowFlattenIndexByKey: (e) => {
              var t
              return null === (t = s.value[e]) || void 0 === t ? void 0 : t.flattenIndex
            },
            isMyChildren: (e, t) => {
              var n, o
              if (e === t || void 0 === t) return !1
              let l = s.value[t],
                r = !1
              for (; l && !r; ) {
                if ((null === (n = l.parent) || void 0 === n ? void 0 : n.rowKey) === e) {
                  r = !0
                  break
                }
                l = s.value[null === (o = l.parent) || void 0 === o ? void 0 : o.rowKey]
              }
              return r
            },
            getRowByFlattenIndex: (e) => i.value[e]
          }
        )
      })(He, Y, re, z, pe, le),
      Ye = vi(e, De, j, O, B, Fe),
      { rowPosition: Xe, viewportHeight: qe, startIndex: Qe, endIndex: Ze, preserveRows: Je } = Ye,
      { leftWidth: et, rightWidth: tt, centerWidth: nt, bodyMaxWidth: ot } = fe,
      lt = Bi(e, le, L, {
        prefixCls: v(() => e.prefixCls),
        pageData: He,
        getRowKey: z,
        getRecordByKey: Z,
        childrenColumnName: Y,
        locale: I,
        flattenData: De,
        keyEntities: Fe,
        checkboxPropsMap: ze,
        allDataRowKeys: te,
        allDataRootRowKeys: ne,
        pageDataRowKeys: Be,
        pageDataEnableRowKeys: Ne
      }),
      rt = h(null)
    let at, it
    const st = (e = {}, t = 'auto', n = !1) => {
        n || pt()
        const o = 'number' == typeof e ? { top: e } : e
        let l, r
        if ('left' in o) l = o.left || 0
        else if ('columnIndex' in o) {
          const e = fe.getColumnPosition(o.columnIndex)
          e && (l = e.left - et.value)
        } else if ('columnKey' in o) {
          const e = fe.getColumnPositionByKey(o.columnKey)
          e && (l = e.left - et.value)
        }
        if ('top' in o) r = Math.min(Math.max(o.top || 0, 0), ft.value)
        else if ('rowKey' in o) {
          const e = Ye.getRowPositionByKey(o.rowKey)
          void 0 !== e && (r = e)
        }
        const a = Math.max(Math.min(vt.value, l || 0), 0)
        Et.value || (r = 0),
          'smooth' === t
            ? (void 0 !== l &&
                (pi.cancel(at),
                (at = ad(P.value, a, (e) => {
                  P.value = e
                }))),
              void 0 !== r &&
                (pi.cancel(it),
                (it = ad(O.value, r, (e) => {
                  O.value = e
                }))))
            : (void 0 !== l && (P.value = a), void 0 !== r && (O.value = r))
      },
      ut = h(!1),
      ct = v(() => {
        var t, n
        return !(
          null !== (n = null !== (t = e.animateRows) && void 0 !== t ? t : ce.value) &&
          void 0 !== n &&
          !n
        )
      })
    let dt
    d(
      ct,
      (e) => {
        ut.value = e
      },
      { immediate: !0 }
    )
    const pt = () => {
        ;(ut.value = !1),
          clearTimeout(dt),
          (dt = setTimeout(() => {
            ut.value = ct.value
          }, 100))
      },
      vt = v(() => ot.value - M.value),
      ft = v(() => qe.value - j.value),
      ht = (e) => {
        r('scroll', e)
      }
    ;(({ scrollLeft: e, maxScrollLeft: t, onScroll: n, bodyWidth: l }) => {
      const r = new Set(),
        a = (e) => {
          const n = Math.max(0, Math.min(e, t.value))
          r.forEach((e) => {
            e.scrollLeft = n
          })
        }
      let i
      const s = (t) => {
          const o = t.target.scrollLeft
          o !== e.value && (a(o), (e.value = o), n(t))
        },
        u = (t) => {
          const o = t.target.scrollLeft
          o !== e.value &&
            (pi.cancel(i),
            (i = pi(() => {
              ;(e.value = o), n(t)
            })))
        }
      d(
        e,
        () => {
          a(e.value)
        },
        { immediate: !0 }
      ),
        d(l, (t, n) => {
          0 === n && a(e.value)
        }),
        R(() => {
          r.forEach((e) => {
            e.removeEventListener('scroll', s), e.removeEventListener('scroll', u)
          }),
            r.clear()
        })
      const c = {
        addHScrollDom: (t, n) => {
          t &&
            (r.add(t),
            (t.scrollLeft = e.value),
            t.addEventListener('scroll', n ? u : s, { passive: !0 }))
        },
        removeHScrollDom: (e) => {
          e && (r.delete(e), e.removeEventListener('scroll', s), e.removeEventListener('scroll', u))
        }
      }
      o(Bu, c)
    })({ scrollLeft: P, maxScrollLeft: vt, onScroll: ht, bodyWidth: M }),
      (({ scrollTop: e, maxScrollTop: t, onScroll: n, updateAnimate: l, bodyWidth: r }) => {
        const a = new Set(),
          i = (n = e.value) => {
            const o = Math.max(0, Math.min(n, t.value))
            a.forEach((e) => {
              'true' !== e.getAttribute('data-scroll-active') && (e.scrollTop = o)
            })
          }
        let s
        const u = (t) => {
          const o = t.target.scrollTop
          o !== e.value && (l(), i(o), (e.value = o), n(t))
        }
        d(
          e,
          () => {
            i()
          },
          { immediate: !0 }
        ),
          d(r, (e, t) => {
            0 === t && i()
          })
        const c = (t) => {
          const o = t.target
          o.scrollTop !== e.value &&
            (clearTimeout(s),
            l(),
            (s = setTimeout(() => {
              ;(e.value = o.scrollTop), n(t)
            }, 0)))
        }
        R(() => {
          clearTimeout(s)
        }),
          R(() => {
            a.forEach((e) => {
              e.removeEventListener('scroll', u), e.removeEventListener('scroll', c)
            }),
              a.clear()
          })
        const p = {
          addVScrollDom: (t, n = !1) => {
            t &&
              (a.add(t),
              (t.scrollTop = e.value),
              t.addEventListener('scroll', n ? c : u, { passive: !0 }))
          },
          removeVScrollDom: (e) => {
            e &&
              (a.delete(e), e.removeEventListener('scroll', u), e.removeEventListener('scroll', c))
          },
          syncTop: i
        }
        o(ec, p)
      })({ scrollTop: O, maxScrollTop: ft, onScroll: ht, updateAnimate: pt, bodyWidth: M })
    const { data: mt, pos: yt } = (function (e, t, o, l, r, a, i, s, u, c) {
        const p = n([]),
          v = n([])
        let f = {},
          h = !0
        return (
          d(
            [t, l, r, c],
            () => {
              var e
              if (o.value.length !== t.value.length) return
              const n = [],
                d = [],
                m = [],
                y = {},
                g = Math.min(l.value + 2e3, r.value + 1),
                w = (null === (e = o.value) || void 0 === e ? void 0 : e.slice(l.value, g)) || [],
                x = t.value.slice(l.value, g) || []
              if (
                (Object.keys(c.value).forEach((e) => {
                  const n = s(e)
                  void 0 !== n && (w.push(o.value[n]), x.push(t.value[n]))
                }),
                !c.value[a.value])
              ) {
                const e = s(a.value)
                o.value[e] && (e < l.value || e >= g) && (w.push(o.value[e]), x.push(t.value[e]))
              }
              if (u.value) {
                const e = u.value.rowIndex,
                  n = o.value[e]
                n &&
                  !c.value[n.rowKey] &&
                  (e < l.value || e >= g) &&
                  (w.push(o.value[e]), x.push(t.value[e]))
              }
              w.forEach((e, t) => {
                const o = f[e.rowKey]
                void 0 !== o ? ((n[o] = e), (d[o] = x[t]), (y[e.rowKey] = o)) : m.push([e, x[t]])
              })
              const b = m[0]
              void 0 !== a.value && i.value && b && (h && (m.shift(), m.push(b)), (h = !h))
              let C = 0
              m.forEach(([e, t]) => {
                const o = oi(n, (e) => void 0 === e, C)
                ;-1 !== o
                  ? ((C = o), (n[o] = e), (d[o] = t), (y[e.rowKey] = o))
                  : ((y[e.rowKey] = n.length), n.push(e), d.push(t))
              }),
                (f = y),
                (p.value = n),
                (v.value = d)
            },
            { immediate: !0 }
          ),
          { data: p, pos: v }
        )
      })(0, Xe, De, Qe, Ze, x, ut, Le, E, Je),
      gt = h(!1),
      wt = h(!1),
      xt = h(!1)
    p(() => {
      ;(gt.value = mi && !!P.value),
        (wt.value = mi && nt.value - (M.value - et.value - tt.value) > P.value),
        (xt.value = !gt.value && !wt.value)
    })
    const bt = v(() =>
        Ni({
          [`${e.prefixCls}`]: !0,
          [`${e.prefixCls}-support-sticky`]: mi,
          [`${e.prefixCls}-stripe`]: e.stripe,
          [`${e.prefixCls}-bordered`]: e.bordered,
          [`${e.prefixCls}-${e.size}`]: !0,
          [`${e.prefixCls}-ping-left`]: gt.value,
          [`${e.prefixCls}-ping-right`]: wt.value,
          [`${e.prefixCls}-no-ping`]: xt.value,
          [`${e.prefixCls}-has-animate`]: ct.value
        })
      ),
      Ct = v(() => ({
        height: 'number' == typeof e.height ? `${e.height}px` : e.height,
        maxHeight: 'number' == typeof e.maxHeight ? `${e.maxHeight}px` : e.maxHeight
      })),
      St = h(!1),
      Rt = cd(() => {
        St.value = ot.value > M.value
      }, 100)
    d([ot, M], () => {
      Rt()
    })
    const Et = Ve(() => !!D.value && j.value && j.value + 0.9 < qe.value),
      kt = Ve(() => !e.scroll || (e.scroll && !1 !== e.scroll.scrollToFirstRowOnChange))
    ie = (t, n, o = !1) => {
      var l, r, a
      o &&
        ($e(),
        _e(1, Ke.value.pageSize),
        null === (r = null === (l = e.pagination) || void 0 === l ? void 0 : l.onChange) ||
          void 0 === r ||
          r.call(l, 1, Ke.value.pageSize)),
        kt.value && (O.value = 0),
        null === (a = e.onChange) ||
          void 0 === a ||
          a.call(e, t.pagination || Ke.value, t.filters || Ce.value, t.sorter || ge.value, {
            currentDataSource: t.currentDataSource || xe.value,
            action: n
          })
    }
    const _t = v(() => gr(Ke.value, ['position', 'onChange', 'onShowSizeChange'])),
      Kt = v(() => ('number' == typeof e.indentSize ? e.indentSize : 15)),
      It = nd({
        leftColumns: fe.leftColumns,
        rightColumns: fe.rightColumns,
        visibleCenterColumns: fe.visibleCenterColumns,
        allColumns: fe.allColumns,
        data: mt,
        mergedRowHeights: Ye.mergedRowHeights,
        startIndex: Qe,
        getColumnPosition: fe.getColumnPosition,
        bodyWidth: M,
        leftWidth: et,
        centerWidth: nt,
        getRowHeight: Ye.getRowHeight,
        customCell: q(e, 'customCell')
      })
    d(
      [_, P],
      () => {
        var e
        null === (e = s.value) || void 0 === e || e.alignPopup()
      },
      { flush: 'post' }
    ),
      ((e) => {
        o(he, e)
      })({
        ...Ye,
        ...fe,
        ...It,
        rootRef: T,
        rawData: L,
        getRowFlattenIndexByKey: Le,
        prefixCls: v(() => e.prefixCls),
        draggingRowKey: x,
        insertToRowKey: b,
        status: y,
        useAnimate: ut,
        animateRows: ct,
        watermarkMsg: g,
        onResizeColumn: (t, n, o) => {
          var l
          const r = n.width
          !1 === (null === (l = e.onResizeColumn) || void 0 === l ? void 0 : l.call(e, t, n, o)) ||
            (r === t && n.width === t) ||
            ((n.width = r !== n.width ? n.width : t), V(W))
        },
        onRowDragEnd: (t) => {
          var n
          const {
              insertToRowKey: o,
              record: l,
              rowKey: a,
              dir: i,
              preTargetInfo: s,
              nextTargetInfo: u
            } = t,
            c = J(a),
            d = $(l),
            p =
              null === (n = e.onRowDragEnd) || void 0 === n
                ? void 0
                : n.call(e, { ...t, record: d, fromIndexs: c })
          if (!1 === p) return
          const v = () => {
            if (!Ue(a, null == s ? void 0 : s.rowKey) && o !== a) {
              if (null !== o) {
                const e = Z(o)
                o === (null == s ? void 0 : s.rowKey) || o === (null == u ? void 0 : u.rowKey)
                  ? i === ts
                    ? (Me(e[Y.value], [], Y.value, d), Te(L.value, c, Y.value))
                    : (Te(L.value, c, Y.value), Me(e[Y.value], [], Y.value, d))
                  : i === ts
                    ? (Me(L.value, s.indexs, Y.value, d), Te(L.value, c, Y.value))
                    : (Te(L.value, c, Y.value), Me(L.value, s.indexs, Y.value, d))
              } else
                i === ts && s
                  ? (Me(L.value, [s.indexs[0]], Y.value, d), Te(L.value, c, Y.value))
                  : 'up' === i &&
                    u &&
                    (Te(L.value, c, Y.value),
                    Me(L.value, (null == s ? void 0 : s.indexs) ? [s.indexs[0]] : [], Y.value, d))
              V(L), r('update:dataSource', L)
            }
          }
          je(p)
            ? p
                .then(() => {
                  v()
                })
                .catch(() => {})
            : v()
        },
        virtual: B,
        xVirtual: N,
        dataRowPosition: yt,
        rawColumns: W,
        bodyHeight: j,
        scrollTop: O,
        scrollLeft: P,
        supportSticky: mi,
        childrenColumnName: Y,
        bodyScrollWidth: F,
        baseHeight: ue,
        startIndex: Qe,
        data: mt,
        pageData: He,
        getRecordByKey: Z,
        getIndexsByKey: J,
        expandType: pe,
        flattenData: De,
        expandedRowKeys: re,
        indentSize: Kt,
        props: e,
        bodyWidth: M,
        scrollTo: st,
        scrollBarSize: se,
        leftWidth: et,
        rightWidth: tt,
        centerWidth: nt,
        showVerticalScrollbar: Et,
        showHorizontalScrollbar: St,
        getRowKey: z,
        selection: lt,
        updateSelectedRowKeys: (e) => {
          r('update:selectedRowKeys', e)
        },
        locale: I,
        sorterStates: ye,
        changeSorter: we,
        changeFilter: Se,
        filterStates: be,
        onTriggerExpand: (e, t) => {
          let n
          const o = re.value.has(t)
          o ? (re.value.delete(t), (n = [...re.value])) : (n = [...re.value, t]),
            (oe.value = n),
            r('update:expandedRowKeys', n),
            r('expand', !o, e),
            r('expandedRowsChange', n)
        },
        keyEntities: Fe,
        pageDataRowKeys: Be,
        pageDataEnableRowKeys: Ne,
        checkboxPropsMap: ze,
        mergedRowSelection: le,
        getPopupContainer: m,
        allDataRowKeys: te,
        allDataRootRowKeys: ne,
        dragRowsHandle: w,
        isMyChildren: Ue,
        getKeyByIndexs: ee,
        getRowByFlattenIndex: Ge,
        draggingColumnKey: S,
        dragColumnsHandle: C,
        onColumnDragEnd: (t) => {
          var n
          const { dir: o, column: l, targetColumn: a } = t,
            i = null === (n = e.onColumnDragEnd) || void 0 === n ? void 0 : n.call(e, t)
          if (!1 === i) return
          const s = () => {
            if (l === a || l.key === a.key) return
            const e = W.value.findIndex((e) => e === l || e.key === l.key),
              t = W.value.findIndex((e) => e === a || e.key === a.key)
            o === ns
              ? (W.value.splice(e, 1), W.value.splice(t, 0, l))
              : (W.value.splice(t + 1, 0, l), W.value.splice(e, 1)),
              V(W),
              r('update:columns', W)
          }
          je(i)
            ? i
                .then(() => {
                  s()
                })
                .catch(() => {})
            : s()
        },
        onColumnDrag: (e) => {},
        columnDrag: v(() => e.columnDrag),
        summaryFixed: k,
        realHeaderHeight: _
      })
    const Ot = h(),
      $t = h(),
      {
        navigationService: Pt,
        getSelectedRange: Tt,
        clearAllSelectedRange: Mt,
        copySelectedRange: jt,
        appendCellToSelectedRange: At,
        onBodyKeydown: Ht,
        dragging: Dt
      } = $u({
        allColumns: fe.allColumns,
        flattenData: De,
        rangeSelection: v(() => e.rangeSelection),
        getRowByFlattenIndex: Ge,
        getRootElement: () => T.value,
        prefixCls: v(() => e.prefixCls),
        allCellProps: It.allCellProps,
        getTabGuardTop: () => Ot.value,
        getTabGuardBottom: () => $t.value,
        ensureCellColumnVisible: (e) => {
          if (!e.column || e.column.fixed) return
          const t = P.value,
            n = fe.getColumnPositionByKey(e.column.columnKey)
          if (n) {
            const { width: e, left: o } = n,
              l = et.value,
              r = tt.value
            o - l < t
              ? (P.value = o - l)
              : o + e > t + M.value - r && (P.value = o + e - M.value + r)
          }
        },
        ensureCellRowVisible: (e) => {
          var t
          const { rowIndex: n } = e,
            o = O.value,
            l = Ge(n),
            r = Ye.getRowPositionByKey(l.rowKey),
            a =
              (
                (null === (t = It.allCellProps.value[l.rowKey]) || void 0 === t
                  ? void 0
                  : t[e.column.columnKey]) || {}
              ).props || {},
            i = Ye.getRowHeight(n, a.rowSpan)
          void 0 !== r &&
            (pt(), r < o ? (O.value = r) : r + i > o + j.value && (O.value = r + i - j.value))
        },
        latestRangeStartCell: E,
        getScrollContainer: () => {
          var e
          return null === (e = rt.value) || void 0 === e ? void 0 : e.bodyRef
        },
        scrollLeft: P,
        scrollTop: O,
        scrollTo: st,
        showVerticalScrollbar: Et,
        showHorizontalScrollbar: St,
        getIndexsByKey: J,
        formatRangeCellText: (t) => {
          var n
          return e.formatRangeCellText
            ? e.formatRangeCellText(t)
            : null !== (n = t.value) && void 0 !== n
              ? n
              : ' '
        },
        editCellKeys: u,
        copyDelimiter: v(() => e.copyDelimiter)
      })
    d(
      Dt,
      () => {
        Dt.value
          ? Eu(T.value, `${e.prefixCls}-selection-dragging`)
          : ku(T.value, `${e.prefixCls}-selection-dragging`)
      },
      { immediate: !0 }
    )
    return (
      t({
        scrollTo: st,
        scrollLeft: P,
        scrollTop: O,
        getSelectedRange: Tt,
        clearAllSelectedRange: Mt,
        copySelectedRange: jt,
        appendCellToSelectedRange: At,
        openEditor: (e) => {
          const t = {},
            n = fe.allColumns.value,
            o = []
          null == e ||
            e.forEach((e) => {
              const l = n.find((t) => t.columnKey === e.columnKey),
                r = Ie(Z(e.rowKey), l.dataIndex),
                a = `${e.rowKey} ${e.columnKey}`
              ;(t[a] = r), o.push(a)
            }),
            c(o, t)
        },
        closeEditor: (e) => {
          e ? f(e.map((e) => `${e.rowKey} ${e.columnKey}`)) : f()
        }
      }),
      {
        bodyRef: rt,
        spinProps: ae,
        rowPosition: Xe,
        viewportHeight: qe,
        startIndex: Qe,
        data: mt,
        watermarkMsg: g,
        rootStyle: Ct,
        rootClass: bt,
        onBodyKeydown: Ht,
        watermarkStyle: v(() => ({
          minWidth: '100px!important',
          minHeight: '40px!important',
          position: 'absolute!important',
          fontSize: '20px!important',
          opacity: '0.8!important',
          bottom: '40px!important',
          right: '40px!important',
          pointerEvents: 'none',
          display: 'block!important',
          zIndex: '999999!important',
          color: '#000000!important',
          margin: '0px!important',
          padding: '0px!important',
          transform: 'unset!important'
        })),
        mergedPagination: Ke,
        pos: Oe,
        onPaginationChange: Pe,
        scrollBarSize: se,
        scrollTop: O,
        bodyScrollWidth: F,
        bodyWidth: M,
        scrollLeft: P,
        cal: Ye,
        selection: lt,
        locale: I,
        paginationProps: _t,
        slots: a,
        mergedScrollX: H,
        mergedScrollY: D,
        bodyHeight: j,
        measureWidthRef: A,
        flattenData: De,
        rootRef: T,
        mergedSummaryFixed: k,
        handleResize: (e) => {
          _.value = e.detail.height
        },
        popupContainer: s,
        handleGuardTopKeydown: (e) => {
          e.keyCode !== ds.TAB ||
            e.shiftKey ||
            (Pt.getFirstCellToFocus(e.shiftKey), e.preventDefault())
        },
        handleGuardBottomKeydown: (e) => {
          e.keyCode === ds.TAB &&
            e.shiftKey &&
            (Pt.getLastCellToFocus(e.shiftKey), e.preventDefault())
        },
        tabGuardTopRef: Ot,
        tabGuardBottomRef: $t,
        onShowSizeChange: Ae
      }
    )
  }
})
;(pd.render = function (e, n, o, l, r, i) {
  const s = L('Pagination'),
    u = L('AutoHeightHeader'),
    c = L('SHeader'),
    d = L('SBody'),
    p = L('PopupContainer'),
    v = L('Spin'),
    f = L('MeasureWidth'),
    h = L('TableSlotsContextProvider')
  return (
    m(),
    K(
      h,
      { value: { ...e.slots } },
      {
        default: F(() => [
          A(
            v,
            N(Y(e.spinProps)),
            {
              default: F(() => [
                A(
                  p,
                  { ref: 'popupContainer', 'prefix-cls': e.prefixCls },
                  {
                    default: F(() => [
                      e.pos.top
                        ? (m(),
                          K(
                            s,
                            D(
                              {
                                key: 0,
                                class: `${e.prefixCls}-pagination ${e.prefixCls}-pagination-${e.pos.top}`
                              },
                              e.paginationProps,
                              {
                                onChange: e.onPaginationChange,
                                onShowSizeChange: e.onShowSizeChange
                              }
                            ),
                            null,
                            16,
                            ['class', 'onChange', 'onShowSizeChange']
                          ))
                        : C('v-if', !0),
                      x(
                        'div',
                        {
                          ref: 'tabGuardTopRef',
                          style: { position: 'absolute', width: '0', height: '0' },
                          tabindex: '0',
                          role: 'presentation',
                          onKeydown:
                            n[0] ||
                            (n[0] = (...t) =>
                              e.handleGuardTopKeydown && e.handleGuardTopKeydown(...t))
                        },
                        null,
                        544
                      ),
                      x(
                        'div',
                        {
                          key: 'content',
                          ref: 'rootRef',
                          class: g(e.rootClass),
                          style: w(e.rootStyle)
                        },
                        [
                          e.$slots.title
                            ? (m(),
                              y(
                                'div',
                                { key: 'title', class: g(`${e.prefixCls}-title`) },
                                [b(e.$slots, 'title')],
                                2
                              ))
                            : C('v-if', !0),
                          e.showHeader
                            ? (m(),
                              y(
                                a,
                                { key: 1 },
                                [
                                  e.autoHeaderHeight
                                    ? (m(),
                                      K(
                                        u,
                                        {
                                          key: 0,
                                          'prefix-cls': e.prefixCls,
                                          sticky: e.sticky,
                                          onResizeheight: e.handleResize
                                        },
                                        null,
                                        8,
                                        ['prefix-cls', 'sticky', 'onResizeheight']
                                      ))
                                    : (m(),
                                      K(
                                        c,
                                        {
                                          key: 1,
                                          'prefix-cls': e.prefixCls,
                                          sticky: e.sticky,
                                          onResizeheight: e.handleResize
                                        },
                                        null,
                                        8,
                                        ['prefix-cls', 'sticky', 'onResizeheight']
                                      ))
                                ],
                                64
                              ))
                            : C('v-if', !0),
                          A(
                            d,
                            {
                              ref: 'bodyRef',
                              'body-scroll-width': e.bodyScrollWidth,
                              'onUpdate:bodyScrollWidth':
                                n[1] || (n[1] = (t) => (e.bodyScrollWidth = t)),
                              'body-width': e.bodyWidth,
                              'onUpdate:bodyWidth': n[2] || (n[2] = (t) => (e.bodyWidth = t)),
                              'body-height': e.bodyHeight,
                              'onUpdate:bodyHeight': n[3] || (n[3] = (t) => (e.bodyHeight = t)),
                              'prefix-cls': e.prefixCls,
                              'wrap-text': e.wrapText,
                              'scroll-x': e.mergedScrollX,
                              height: e.mergedScrollY,
                              'summary-fixed': e.mergedSummaryFixed,
                              summary: e.slots.summary,
                              'empty-text': e.slots.emptyText,
                              onKeydown: e.onBodyKeydown
                            },
                            null,
                            8,
                            [
                              'body-scroll-width',
                              'body-width',
                              'body-height',
                              'prefix-cls',
                              'wrap-text',
                              'scroll-x',
                              'height',
                              'summary-fixed',
                              'summary',
                              'empty-text',
                              'onKeydown'
                            ]
                          ),
                          e.watermarkMsg
                            ? (m(),
                              y(
                                'div',
                                { key: 2, style: w(e.watermarkStyle) },
                                t(e.watermarkMsg),
                                5
                              ))
                            : C('v-if', !0)
                        ],
                        6
                      ),
                      x(
                        'div',
                        {
                          ref: 'tabGuardBottomRef',
                          style: { position: 'absolute', width: '0', height: '0' },
                          tabindex: '0',
                          role: 'presentation',
                          onKeydown:
                            n[4] ||
                            (n[4] = (...t) =>
                              e.handleGuardBottomKeydown && e.handleGuardBottomKeydown(...t))
                        },
                        null,
                        544
                      ),
                      e.$slots.footer
                        ? (m(),
                          y(
                            'div',
                            { key: 'footer', class: g(`${e.prefixCls}-footer`) },
                            [b(e.$slots, 'footer')],
                            2
                          ))
                        : C('v-if', !0),
                      e.pos.bottom
                        ? (m(),
                          K(
                            s,
                            D(
                              {
                                key: 2,
                                class: `${e.prefixCls}-pagination ${e.prefixCls}-pagination-${e.pos.bottom}`
                              },
                              e.paginationProps,
                              {
                                onChange: e.onPaginationChange,
                                onShowSizeChange: e.onShowSizeChange
                              }
                            ),
                            null,
                            16,
                            ['class', 'onChange', 'onShowSizeChange']
                          ))
                        : C('v-if', !0)
                    ]),
                    _: 3
                  },
                  8,
                  ['prefix-cls']
                )
              ]),
              _: 3
            },
            16
          ),
          A(f, { ref: 'measureWidthRef' }, null, 512)
        ]),
        _: 3
      },
      8,
      ['value']
    )
  )
}),
  (pd.__file = 'src/components/InteralTable.vue')
var vd = e({
  name: 'STable',
  inheritAttrs: !1,
  props: { ...Zr(), title: Function, footer: Function },
  slots: Object,
  emits: ['keydown'],
  setup(e, { expose: t, slots: n, attrs: l, emit: r }) {
    const a = h(),
      i = h()
    t({
      scrollTo: (e, t) => {
        var n
        null === (n = a.value) || void 0 === n || n.scrollTo(e, t)
      },
      scrollLeft: v(() => {
        var e
        return E(null === (e = a.value) || void 0 === e ? void 0 : e.scrollLeft)
      }),
      scrollTop: v(() => {
        var e
        return E(null === (e = a.value) || void 0 === e ? void 0 : e.scrollTop)
      }),
      copySelectedRange: () => {
        var e
        return null === (e = a.value) || void 0 === e ? void 0 : e.copySelectedRange()
      },
      getSelectedRange: () => {
        var e
        return null === (e = a.value) || void 0 === e ? void 0 : e.getSelectedRange()
      },
      clearAllSelectedRange: () => {
        var e
        return null === (e = a.value) || void 0 === e ? void 0 : e.clearAllSelectedRange()
      },
      appendCellToSelectedRange: (e) => {
        var t
        return null === (t = a.value) || void 0 === t ? void 0 : t.appendCellToSelectedRange(e)
      },
      openEditor: (e) => {
        var t
        return null === (t = a.value) || void 0 === t ? void 0 : t.openEditor(e)
      },
      closeEditor: (e) => {
        var t
        return null === (t = a.value) || void 0 === t ? void 0 : t.closeEditor(e)
      }
    })
    const { hoverRowKey: s } = ((e) => {
        const t = h(),
          n = h()
        let l, r
        const a = {
          hoverColumnKey: n,
          hoverRowKey: t,
          handleCellHover: (o, a, i) => {
            clearTimeout(r),
              clearTimeout(l),
              i ||
                (l = setTimeout(() => {
                  ;(t.value = o), (n.value = a)
                }, e.rowHoverDelay.value))
          },
          handleCellBlur: () => {
            r = setTimeout(() => {
              ;(t.value = void 0), (n.value = void 0)
            }, e.rowHoverDelay.value + 50)
          }
        }
        return o(qe, a), a
      })({ rowHoverDelay: v(() => e.rowHoverDelay) }),
      u = v(() => {
        var t
        return null !== (t = e.prefixCls) && void 0 !== t ? t : ve.value || 'surely-table'
      })
    $t(pe, u, de),
      (() => {
        const e = Je()
        o(Ze, void 0 === e ? 0 : e + 1)
      })(),
      d(
        s,
        (e, t) => {
          i.value &&
            (i.value.style.removeProperty(`--${u.value}-row-bg-${t}`),
            i.value.style.setProperty(`--${u.value}-row-bg-${e}`, `var(--${u.value}-row-hover-bg)`))
        },
        { flush: 'post' }
      )
    const c = (e) => {
      e.stopPropagation(), r('keydown', e)
    }
    return () => {
      const { expandIcon: t = n.expandIcon, expandedRowRender: o = n.expandedRowRender } = e,
        r = e.columns || (n.default && $e(n.default())) || []
      return W(
        'div',
        Object.assign({}, l, {
          ref: i,
          class: [
            `${u.value}-wrapper ${e.bordered ? u.value + '-wrapper-bordered' : ''} ${'dark' === de.value ? u.value + '-wrapper-dark' : ''}`,
            l.class
          ],
          onKeydown: c
        }),
        A(
          pd,
          Object.assign({}, e, {
            prefixCls: u.value,
            columns: r,
            expandIcon: t,
            expandedRowRender: o,
            ref: a,
            hasContextmenuPopup: !!n.contextmenuPopup
          }),
          { ...n, title: e.title || n.title, footer: e.footer || n.footer }
        )
      )
    }
  }
})
const fd = (e) => (
    e.component(vd.name, vd),
    e.component(se.name, se),
    e.component(ue.name, ue),
    e.component(Xe.name, Xe),
    e.component(Ye.name, Ye),
    e.component(Ge.name, Ge),
    e
  ),
  hd = Object.assign(vd, {
    SELECTION_ALL: Hi,
    SELECTION_INVERT: Di,
    SELECTION_NONE: Fi,
    Column: se,
    ColumnGroup: ue,
    Summary: Xe,
    SummaryRow: Ye,
    SummaryCell: Ge,
    version: ie,
    setLicenseKey: ld,
    setConfig: fe,
    install: fd
  })
export {
  Hi as SELECTION_ALL,
  Di as SELECTION_INVERT,
  Fi as SELECTION_NONE,
  vd as STable,
  se as STableColumn,
  ue as STableColumnGroup,
  Xe as STableSummary,
  Ge as STableSummaryCell,
  Ye as STableSummaryRow,
  hd as default,
  fd as install,
  fe as setConfig,
  ld as setLicenseKey,
  ie as version
}
