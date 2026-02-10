export function splitArea(A, B) {
  // 提取A的区域坐标
  const aRowStart = A.rowIndexStart
  const aRowEnd = A.rowIndexEnd
  const aColStart = A.colIndexStart
  const aColEnd = A.colIndexEnd

  // 提取B的区域坐标
  const bRowStart = B.rowIndexStart
  const bRowEnd = B.rowIndexEnd
  const bColStart = B.colIndexStart
  const bColEnd = B.colIndexEnd

  // 判断两个区域是否有重叠
  const rowsOverlap = bRowStart <= aRowEnd && bRowEnd >= aRowStart
  const colsOverlap = bColStart <= aColEnd && bColEnd >= aColStart
  if (!rowsOverlap || !colsOverlap) {
    return [A] // 无重叠，返回原区域
  }

  const result = []

  // 上方区域（行在B上面）
  if (aRowStart <= bRowStart - 1) {
    result.push({
      rowIndexStart: aRowStart,
      rowIndexEnd: bRowStart - 1,
      colIndexStart: aColStart,
      colIndexEnd: aColEnd
    })
  }

  // 下方区域（行在B下面）
  if (bRowEnd + 1 <= aRowEnd) {
    result.push({
      rowIndexStart: bRowEnd + 1,
      rowIndexEnd: aRowEnd,
      colIndexStart: aColStart,
      colIndexEnd: aColEnd
    })
  }

  // 计算行重叠部分
  const overlapRowStart = Math.max(aRowStart, bRowStart)
  const overlapRowEnd = Math.min(aRowEnd, bRowEnd)

  // 左侧区域（列在B左边）
  if (aColStart <= bColStart - 1) {
    result.push({
      rowIndexStart: overlapRowStart,
      rowIndexEnd: overlapRowEnd,
      colIndexStart: aColStart,
      colIndexEnd: bColStart - 1
    })
  }

  // 右侧区域（列在B右边）
  if (bColEnd + 1 <= aColEnd) {
    result.push({
      rowIndexStart: overlapRowStart,
      rowIndexEnd: overlapRowEnd,
      colIndexStart: bColEnd + 1,
      colIndexEnd: aColEnd
    })
  }

  return result
}
