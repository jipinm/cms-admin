## 修改部分
1. 删除水印及验签
2. 修改了`appendCellToSelectedRange`传入的`columnsKey`的值，目前`columnsKey`在外部无法正常获取
```
// 7591行
 const ve = (e) => {
    if (null == e) return null
    // 原始版本 const t = M.value.find((t) => t.columnKey === e)
    const t = M.value.find((t) => t.columnKey === e || t.dataIndex === e)
    return t || console.warn('Surely Vue: could not find column ' + e), t
}

```