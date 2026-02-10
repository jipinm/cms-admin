import { message } from 'ant-design-vue'

import dayjs from 'dayjs'
import _ from 'lodash'

import { findByValue, getColumnText } from '../../../src/utils'
import { debounceMessage } from '../utils/debounceMessage'

export const onCopy = async (text) => {
  await navigator.clipboard.writeText(text)
  debounceMessage.success('复制成功')
}

const getCopiedText = (rows, cols) => {
  const text = rows.map((row) => cols.map((col) => getColumnText(row, col)).join('\t')).join('\n')
  return text
}
// 单列数据
export const onRangeSelectCopyOld = async (dataSource, getColumnByIndex, rangeSelectResult) => {
  let { rows, cols } = rangeSelectResult.reduce(
    (total, next) => {
      const { rowIndexStart, rowIndexEnd, colIndexStart, colIndexEnd } = next
      total.rows = total.rows.concat(dataSource.slice(rowIndexStart, rowIndexEnd + 1))

      getColumnByIndex(colIndexStart, colIndexEnd + 1).forEach((column) => {
        total.cols[column.dataIndex] = column
      })

      return total
    },
    { rows: [], cols: {} }
  )
  cols = Object.values(cols)
  const text = getCopiedText(rows, cols)

  await onCopy(text)
}

// 对matrix进行行压缩，列不压缩
const shrink = (matrix) => matrix.filter(row => row.some(item => item !== null))

// 多列数据
export const onRangeSelectCopy = async (dataSource, getColumnByIndex, rangeSelectResult) => {
  // 生成一个二维矩阵，将数据填充到矩阵中，填充方法：根据index来
  let minRow = Infinity
  let minCol = Infinity
  let maxRow = -Infinity
  let maxCol = -Infinity
  rangeSelectResult.forEach((range) => {
    const { rowIndexStart, rowIndexEnd, colIndexStart, colIndexEnd } = range
    minRow = Math.min(minRow, rowIndexStart)
    minCol = Math.min(minCol, colIndexStart)
    maxRow = Math.max(maxRow, rowIndexEnd)
    maxCol = Math.max(maxCol, colIndexEnd)
  })
  const matrix = Array.from({ length: maxRow - minRow + 1 }, () =>
    Array.from({ length: maxCol - minCol + 1 }, () => null)
  )
  rangeSelectResult.forEach((range) => {
    const { rowIndexStart, rowIndexEnd, colIndexStart, colIndexEnd } = range
    const curRowStart = rowIndexStart - minRow
    const curRowEnd = rowIndexEnd - minRow
    const curColStart = colIndexStart - minCol
    const curColEnd = colIndexEnd - minCol
    for (let i = curRowStart; i <= curRowEnd; i++) {
      for (let j = curColStart; j <= curColEnd; j++) {
        const column = _.cloneDeep(getColumnByIndex(j + minCol)[0])
        const record = _.cloneDeep(dataSource[i + minRow])
        let text = String(getColumnText(record, column)).replace(/[\t\n]/g, ' ')
        if (column.dataIndex === 'p-table-cell-seq') {
          text = (i + minRow + 1).toString()
        }
        matrix[i][j] = text
      }
    }
  })
  const copyText = shrink(matrix).reduce((total, next) => {
    return total + next.join('\t') + '\n'
  }, '')
  await onCopy(copyText)
}

// export const onRangeColumnCopy = async (dataSource, column, rangeSelectResult) => {
//   const rows = rangeSelectResult.reduce((total, next) => {
//     return total.concat(dataSource.slice(next.rowIndexStart, next.rowIndexEnd + 1))
//   }, [])
//   const text = getCopiedText(rows, [column])

//   await onCopy(text)
// }
