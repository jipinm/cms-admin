<template>
  <div class="container" ref="containerRef" :style="containerStyle">
    <div :style="wrapperStyle">
      <template v-for="item in list" :key="item.id">
        <div class="item" v-if="item.visible" :id="item.id" :style="getItemStyle(item)">{{
          item.v
        }}</div>
      </template>
    </div>
  </div>
</template>

<script setup name="DisplayExcel">
  import * as XLSX from 'xlsx'
  import { generateUUID } from '@/utils/other'

  let cMap = {}
  // compositeCCells = {}
  let rMap = {}
  // compositeRCells = {}
  function LetterToNum(str) {
    return str
      .toLocaleUpperCase()
      .split('')
      .reduce((acc, cur, idx) => {
        return acc + (cur.charCodeAt(0) - 64) * Math.pow(26, str.length - idx - 1)
      }, 0)
  }
  function NumToLetter(num) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    let result = ''
    while (num >= 0) {
      let remainder = num % 26
      result = alphabet[remainder] + result
      num = Math.floor(num / 26) - 1
    }
    return result
  }
  function PosToObj(str) {
    const result = /^([a-zA-Z]+)(\d+)$/.exec(str)
    if (result) {
      const [_, c, r] = result
      return {
        c: LetterToNum(c) - 1,
        r: r - 1
      }
    }
    throw new Error(`PosToObj参数错误${str}`)
  }
  function ObjToPos(obj) {
    const { c, r } = obj
    if (c != undefined && r != undefined) {
      return `${NumToLetter(c)}${r + 1}`
    }
    throw new Error(`ObjToPos参数错误${JSON.stringify(obj)}`)
  }
  const _containerId = `id-${generateUUID()}`
  let _containerDom
  function _createContainer(id) {
    const dom = document.createElement('div')
    dom.id = id
    dom.style.position = 'absolute'
    dom.style.width = 0
    dom.style.height = 0
    dom.style.fontSize = '14px'
    dom.style.lineHeight = 1.5
    dom.style.overflow = 'hidden'
    dom.style.left = '-9999px'
    dom.style.top = '-9999px'
    document.body.appendChild(dom)
    return dom
  }
  function getTextLen(text, width) {
    if (!_containerDom) {
      _containerDom = _createContainer(_containerId)
    }
    const div = document.createElement('div')
    div.style.display = `inline-block`
    if (width === undefined) {
      div.style.whiteSpace = `nowrap`
    } else {
      div.style.width = `${width}px`
    }
    div.textContent = text
    _containerDom.appendChild(div)
    const w = div.scrollWidth + 10
    const h = div.scrollHeight + 9
    div.remove()
    return { w, h }
  }
  function refToRange(str) {
    const r = str.split(':')
    if (r.length > 1) {
      return {
        s: PosToObj(r[0]),
        e: PosToObj(r[1])
      }
    }
    throw new Error(`getRange参数错误${str}`)
  }
  function mergeCellCount(obj, merges) {
    for (const m of merges) {
      if (m.s.c == obj.c && m.e.c >= obj.c && m.s.r == obj.r && m.e.r >= obj.r) {
        return {
          c: m.e.c - obj.c + 1,
          r: m.e.r - obj.r + 1
        }
      } else if (
        (m.s.c < obj.c && m.e.c >= obj.c && m.s.r <= obj.r && m.e.r >= obj.r) ||
        (m.s.c <= obj.c && m.e.c >= obj.c && m.s.r < obj.r && m.e.r >= obj.r)
      ) {
        return
      }
    }
    return {
      c: 1,
      r: 1
    }
  }
  const maxWidth = 180,
    minWidth = 80,
    step = 20,
    minHeight = 30
  function getList(obj) {
    try {
      cMap = {}
      rMap = {}
      // compositeCCells = {}
      // compositeRCells = {}
      const tmp = []
      // const obj = data.value
      const merges = obj['!merges'] ?? []
      for (const key in obj) {
        if (/^([a-zA-Z]+)(\d+)$/.exec(key)) {
          const r = PosToObj(key)
          const count = mergeCellCount(r, merges)
          if (!count) continue
          // if (count.c > 1) {
          //   compositeCCells[r.c] = count.c - 1
          // }
          // if (count.r > 1) {
          //   compositeCCells[r.r] = count.r - 1
          // }
          const v = obj[key].w ?? String(obj[key].v ?? '')
          const newObj = {
            ...r,
            count,
            v,
            visible: true,
            id: `id-${generateUUID()}`
          }
          const { w } = getTextLen(v)
          if (
            cMap[r.c] === undefined ||
            (cMap[r.c].w && cMap[r.c].w < maxWidth && cMap[r.c].w < w)
          ) {
            cMap[r.c] = { w: Math.min(w, maxWidth), v, ...r }
          }

          // const { h } = getTextLen(newObj.v, maxWidth)
          // if (rMap[r.r] === undefined || rMap[r.r] && rMap[r.r].h < h) {
          //   rMap[r.r] = { h, item: newObj, ...r }
          // }
          if (rMap[r.r] === undefined || (rMap[r.r].w && rMap[r.r].w < w)) {
            rMap[r.r] = { w, v, ...r }
          }
          tmp.push(newObj)
        }
      }
      list.value = [...list.value, ...tmp]
    } catch (e) {
      console.warn(e)
    }
  }
  function getItemStyle(obj) {
    let styleObj = {
      gridColumn: `${obj.c + 1} / ${obj.c + obj.count.c + 1}`,
      gridRow: `${obj.r + 1} / ${obj.r + obj.count.r + 1}`
    }
    if (obj.r == 0) {
      styleObj.background = props.headerBg
    }
    if (typeof props.customCell == 'function') {
      const r = props.customCell(obj)
      if (r) {
        styleObj = {
          ...styleObj,
          ...r
        }
      }
    }
    return styleObj
  }
  function getContainerStyle(obj) {
    try {
      const containerWidth = containerRef.value?.scrollWidth
      const merges = obj['!merges'] ?? []
      const { s, e } = refToRange(obj['!ref'])
      const width = {},
        height = {},
        recalc = []
      let usedWidth = 0
      let total = e.c - s.c
      for (const key in cMap) {
        const w = cMap[key].w
        if (w <= minWidth) {
          width[key] = minWidth
          usedWidth += minWidth
        } else if (w >= maxWidth) {
          width[key] = maxWidth
          usedWidth += maxWidth
          recalc.push(key)
        } else {
          width[key] = minWidth + Math.ceil((w - minWidth) / step) * step
          usedWidth += width[key]
        }
      }
      const resetWidth = containerWidth - usedWidth - total

      if (resetWidth > 0) {
        let keys = recalc
        if (recalc.length == 0) {
          keys = Object.keys(width)
        }
        const w = Math.floor(resetWidth / keys.length)
        for (const key of keys) {
          width[key] += w
        }
        width[keys[keys.length - 1]] += resetWidth - keys.length * w
        containerStyle.value = {
          overflowX: 'hidden',
          overflowY: 'auto'
        }
      }
      //  else if (resetWidth < 0 && recalc.length > 0) {
      //   const w = Math.floor(-resetWidth / total)
      //   for (const key in cMap) {
      //     width[key] -= w
      //   }
      //   width[total] -= resetWidth - recalc.length * total
      // }
      // debugger
      for (const key in rMap) {
        const { c, r, v } = rMap[key]
        const { h } = getTextLen(v, width[c])
        if (h <= minHeight) {
          height[key] = minHeight
        } else {
          height[key] = h
        }
      }
      for (const o of merges) {
        const { s, e } = o
        if (rMap[s.r].c != s.c) continue
        let w = 0,
          h = 0
        for (let i = s.c; i <= e.c; i++) {
          w += width[i] ?? minWidth
        }
        for (let j = s.r; j <= e.r; j++) {
          h += height[j] ?? minHeight
        }
        const { h: _h } = getTextLen(rMap[s.r].v, w)
        // debugger
        // const v = obj[ObjToPos(s)]
        // const { h: _h } = getTextLen(v?.w ?? v?.v ?? '', w)
        height[s.r] = Math.min(h, _h)
      }
      // debugger
      let gridTemplateColumns = '',
        gridTemplateRows = ''
      for (let i = 0; i <= total; i++) {
        const w = width[s.c + i] ?? minWidth
        gridTemplateColumns += `${w}px `
      }
      total = e.r - s.r
      for (let i = 0; i <= total; i++) {
        const h = height[s.r + i] ?? minHeight
        gridTemplateRows += `${h}px `
      }
      const otherItem = []
      for (let i = 0; i <= e.c - s.c; i++) {
        for (let j = 0; j <= e.r - s.r; j++) {
          const c = s.c + i,
            r = s.r + j
          const key = ObjToPos({ c, r })
          const m = merges.find((val) => {
            return val.s.c <= c && val.e.c >= c && val.s.r <= r && val.e.r >= r
          })
          if (obj[key] === undefined && !m) {
            otherItem.push({
              c: s.c + i,
              r: s.r + j,
              count: {
                c: 1,
                r: 1
              },
              v: undefined,
              visible: true,
              id: `id-${generateUUID()}`
            })
          }
        }
      }
      list.value = [...list.value, ...otherItem]
      // debugger
      wrapperStyle.value = {
        display: 'grid',
        gridTemplateColumns,
        gridTemplateRows,
        gridGap: '1px'
      }
    } catch (e) {
      console.warn(e)
      wrapperStyle.value = {
        display: 'grid',
        gridGap: '1px'
      }
    }
  }

  const props = defineProps({
    // 数据
    file: {
      type: [File, Blob],
      default: null
    },
    customCell: {
      type: Function,
      default: undefined
    },
    headerBg: {
      type: String,
      default: 'rgba(0, 0, 0, 0.02)'
    }
  })

  const containerRef = ref()
  const list = ref([])
  const data = ref({})

  const containerStyle = ref({overflow: 'auto'})
  const wrapperStyle = ref({})
  watch(props, (val) => {
    if (val.file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = new Uint8Array(e.target.result)
        const workbook = XLSX.read(result, { type: 'array', cellStyles: true })
        const first_sheet_name = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[first_sheet_name]
        data.value = worksheet
        list.value = []
        wrapperStyle.value = {}
        containerStyle.value = {overflow: 'auto'}
        setTimeout(function () {
          getList(worksheet)
          getContainerStyle(worksheet)
        }, 10)
      }
      reader.readAsArrayBuffer(val.file)
    }
  })
  onUnmounted(() => {
    if (_containerDom) {
      _containerDom.remove()
    }
  })
</script>

<style lang="less" scoped>
  .container {
    height: 100%;
    font-size: 14px;
    line-height: 1.5;
    position: relative;
    background: #f0f0f0;
    border: 1px solid #f0f0f0;
    .horizontal-line,
    .vertical-line {
      position: absolute;
      background: #000;
    }
    .horizontal-line {
      left: 0;
      right: 0;
      height: 1px;
    }
    .vertical-line {
      top: 0;
      bottom: 0;
      width: 1px;
    }
  }
  .item {
    position: relative;
    display: flex;
    height: 100%;
    width: 100%;
    align-items: center;
    padding: 6px 8px;
    background: #fff;
  }
</style>
