import { ref, reactive, unref, onMounted, onUnmounted } from 'vue'

import { splitArea } from '../utils/splitArea'

import { onRangeSelectCopy as _onRangeSelectCopy } from './useCopy'

const rangeSelectResultMap = reactive({})

export const getSelectedRange = (tableKey) => {
  return unref(rangeSelectResultMap[tableKey])
}

export const useRangeSelect = ({
  tableKey,
  container: containerRef,
  getTarget = (v) => ({}),
  getDataSource = (v) => v,
  getColumnByIndex,
  colSize = 1, // 最多可选取几列
  emit,
  dbClickSelect
}) => {
  const rangeSelectResult = ref([])

  const getMatchedTarget = (target) => {
    let _target = target
    while (_target && _target !== containerRef.value) {
      const { matched, result } = getTarget(_target)
      if (matched) {
        return result
      }
      _target = _target.parentNode
    }
    return null
  }

  const getSelectedRange = () => rangeSelectResult.value
  const clearAllSelectedRange = () => (rangeSelectResult.value = [])
  const appendCellToSelectedRange = ({ columnIndex, rowIndexStart, rowIndexEnd }) => {
    rangeSelectResult.value.push({
      rowIndexStart,
      rowIndexEnd,
      colIndexStart: columnIndex,
      colIndexEnd: columnIndex
    })
  }

  const getCellClassName = (rowIndex, colIndex) => {
    const arr = []

    for (let i = 0; i < rangeSelectResult.value.length; i++) {
      const item = rangeSelectResult.value[i]
      let { rowIndexStart = -1, rowIndexEnd = -1, colIndexStart = -1, colIndexEnd = -1 } = item
      if (rowIndexStart > rowIndexEnd) [rowIndexStart, rowIndexEnd] = [rowIndexEnd, rowIndexStart]
      if (colIndexStart > colIndexEnd) [colIndexStart, colIndexEnd] = [colIndexEnd, colIndexStart]
      let selected = false
      if (
        rowIndex >= rowIndexStart &&
        rowIndex <= rowIndexEnd &&
        colIndex >= colIndexStart &&
        colIndex <= colIndexEnd
      ) {
        selected = true
        arr.push('p-table-cell-range-selected')
        if (rowIndex === rowIndexStart && selected) {
          arr.push('p-table-cell-range-selected-top')
        }
        if (rowIndex === rowIndexEnd && selected) {
          arr.push('p-table-cell-range-selected-bottom')
        }
        if (colIndex === colIndexStart && selected) {
          arr.push('p-table-cell-range-selected-left')
        }
        if (colIndex === colIndexEnd && selected) {
          arr.push('p-table-cell-range-selected-right')
        }
      }
    }

    return arr.join(' ')
  }

  // 是否被选中
  const isInRangeScope = (...args) => {
    return !!getCellClassName(...args)
  }

  // 修复bug：首次点击表格内元素不会触发click事件，所以首次event延迟执行，防止event被修改
  let delay = 100
  const onMouseEvent = (e, callback = () => {}) => {
    // setTimeout(() => {
      const target = getMatchedTarget(e.target)
      if (!target) return
      const { columnIndex: colIndex, rowIndex } = target.dataset
      callback({ colIndex: Number(colIndex), rowIndex: Number(rowIndex) })
      return true
    //   delay = 0
    // }, delay)
  }

  let isDraging = false

  let isDelete = false

  let currentRangeSelect
  const onMouseDown = (e) => {
    // e.stopPropagation()
    return onMouseEvent(e, ({ rowIndex, colIndex }) => {
      isDraging = true

      // shiftKey时，修改最后一个选中区域
      if (e.shiftKey) {
        const lastArea = rangeSelectResult.value.slice(-1)[0]
        if (lastArea) {
          currentRangeSelect = {
            ...lastArea,
            rowIndexEnd: rowIndex,
            colIndexEnd: colIndex
          }
          rangeSelectResult.value.splice(-1, 1, currentRangeSelect)
          return
        }
      }
      currentRangeSelect = {
        rowIndexStart: rowIndex,
        rowIndexEnd: rowIndex,
        colIndexStart: colIndex,
        colIndexEnd: colIndex
      }

      if (e.ctrlKey || e.metaKey) {
        // const firstRange = rangeSelectResult.value[0]
        // if (firstRange && firstRange.colIndexStart !== colIndex) {
        //   isDraging = false
        //   currentRangeSelect = null
        //   return
        // }
        isDelete = isInRangeScope(rowIndex, colIndex)
        rangeSelectResult.value.push(currentRangeSelect)
      } else {
        rangeSelectResult.value = [currentRangeSelect]
      }
      currentRangeSelect = rangeSelectResult.value.slice(-1)[0]
    })
  }

  // 修改bug：首次点击折叠按钮时，mousedown会导致折叠按钮消失，从而无法触发click事件
  const clearSelection = (e) => {
    if (rangeSelectResult.value?.length > 0) rangeSelectResult.value = []
  }

  // 清空选中逻辑修改，用几何位置判断
  const clickWindow = (e) => {
    const rect = containerRef.value.getBoundingClientRect()
    const isInside = 
      e.clientX >= rect.left && 
      e.clientX <= rect.right && 
      e.clientY >= rect.top && 
      e.clientY <= rect.bottom;
    if (!isInside) clearSelection()
  }

  const onDbClick = (e) => {
    if (!dbClickSelect) return
    onMouseEvent(e, ({ colIndex, rowIndex }) => {
      emit('rowDbclick', rowIndex)
    })
  }

  // 加上惯性
  let moveInterval = null
  const moveDown = () => {
    clearInterval(moveInterval)
    moveInterval = setInterval(() => {
      containerRef.value.scrollBy(0, 20)
    }, 60)
  }
  const moveUp = () => {
    clearInterval(moveInterval)
    moveInterval = setInterval(() => {
      containerRef.value.scrollBy(0, -20)
    }, 60)
  }
  const moveLeft = () => {
    clearInterval(moveInterval)
    moveInterval = setInterval(() => {
      containerRef.value.scrollBy(-40, 0)
    }, 60)
  }
  const moveRight = () => {
    clearInterval(moveInterval)
    moveInterval = setInterval(() => {
      containerRef.value.scrollBy(40, 0)
    }, 60)
  }
  const stopMove = () => {
    clearInterval(moveInterval)
  }

  const calcMove = (mouseX, mouseY, bottomLine, topLine, rightLine, leftLine) => {
    let sign = ''
    if (mouseY > bottomLine || mouseY < topLine || mouseX > rightLine || mouseX < leftLine) {
      // 计算当前点离哪条边最近
      const value = {
        up: topLine - mouseY,
        down: mouseY - bottomLine,
        left: leftLine - mouseX,
        right: mouseX - rightLine
      }
      sign = Object.keys(value).reduce((pre, cur) => value[cur] > value[pre] ? cur : pre, 'up')
    }
    return sign
  }

  // 解决点击事件问题
  let times = 0
  const onMouseMove = (e) => {
    setTimeout(() => {
      if (times == 0) {
        const flag = onMouseDown(e)
        onMouseUp(e)
        if (flag) times++
        clearSelection()
      }
    })
    
    if (!isDraging) return
    const mouseY = e.clientY
    const mouseX = e.clientX
    const { bottom, top, left, right } = containerRef.value.getBoundingClientRect()
    // 如果table很矮，则需要按就近原则
    const bottomLine = Math.max((bottom + top) / 2, bottom - 80)
    const topLine = Math.min((bottom + top) / 2, top + 80)
    const leftLine = Math.min((right + left) / 2, left + 80)
    const rightLine = Math.max((right + left) / 2, right - 80)
    const sign = calcMove(mouseX, mouseY, bottomLine, topLine, rightLine, leftLine)
    if (sign === 'down') {
      moveDown()
    } else if (sign === 'up') {
      moveUp()
    } else if (sign === 'left') {
      moveLeft()
    } else if (sign === 'right') {
      moveRight()
    } else stopMove()
    onMouseEvent(e, ({ colIndex, rowIndex }) => {
      currentRangeSelect.colIndexEnd = colIndex
      currentRangeSelect.rowIndexEnd = rowIndex
    })
  }

  const onMouseUp = (e) => {
    stopMove()
    if (!isDraging) return
    isDraging = false
    onMouseEvent(e, ({ colIndex, rowIndex }) => {
      // 引用类型，所以可以直接重新赋值
      currentRangeSelect.colIndexEnd = colIndex || currentRangeSelect.colIndexEnd
      currentRangeSelect.rowIndexEnd = rowIndex || currentRangeSelect.rowIndexEnd

      if (currentRangeSelect.rowIndexStart > currentRangeSelect.rowIndexEnd) {
        ;[currentRangeSelect.rowIndexStart, currentRangeSelect.rowIndexEnd] = [
          currentRangeSelect.rowIndexEnd,
          currentRangeSelect.rowIndexStart
        ]
      }
      if (currentRangeSelect.colIndexStart > currentRangeSelect.colIndexEnd) {
        ;[currentRangeSelect.colIndexStart, currentRangeSelect.colIndexEnd] = [
          currentRangeSelect.colIndexEnd,
          currentRangeSelect.colIndexStart
        ]
      }
      currentRangeSelect = null

      if (isDelete) {
        const baseAreas = rangeSelectResult.value.slice(0, -1)
        const lastArea = rangeSelectResult.value.slice(-1)[0]
        const result = baseAreas.reduce((total, baseArea) => {
          return total.concat(splitArea(baseArea, lastArea))
        }, [])
        rangeSelectResult.value = result ?? []
        isDelete = false
      }
    })
  }

  const onRangeSelectCopy = async (e) => {
    if (e === undefined || e.type === 'copy') {
      if (rangeSelectResult.value.length) {
        e && e.preventDefault()
        _onRangeSelectCopy(getDataSource(), getColumnByIndex, rangeSelectResult.value)
      }
    }
  }

  const onMouseOver = (e) => {
    setTimeout(() => {
      onMouseMove(e)
    })
  }

  onMounted(() => {
    rangeSelectResultMap[tableKey] = rangeSelectResult
    containerRef.value.addEventListener('mousedown', onMouseDown, {
      passive: true
    })
    containerRef.value.addEventListener('mousemove', onMouseMove, {
      passive: true
    })
    document.addEventListener('mouseup', onMouseUp, {
      passive: true
    })
    document.addEventListener('copy', onRangeSelectCopy, {
      passive: true
    })
    containerRef.value.addEventListener('dblclick', onDbClick, {
      passive: true
    })
    document.addEventListener('mousedown', clickWindow, {
      passive: true
    })
    document.addEventListener('mouseover', onMouseOver, {
      passive: true
    })
  })
  onUnmounted(() => {
    rangeSelectResultMap[tableKey] = []
    rangeSelectResult.value = []
    containerRef.value?.removeEventListener('mousedown', onMouseDown)
    containerRef.value?.removeEventListener('mousemove', onMouseMove)
    document.removeEventListener('mouseup', onMouseUp)
    document.removeEventListener('copy', onRangeSelectCopy)
    containerRef.value?.removeEventListener('dblclick', onDbClick)
    document.removeEventListener('mousedown', clickWindow)
    document.removeEventListener('mouseover', onMouseOver)
    stopMove()
  })

  return {
    getSelectedRange,
    clearAllSelectedRange,
    appendCellToSelectedRange,
    getCellClassName,
    onRangeSelectCopy,
    resetTimes: () => times = 0
  }
}
