export const useAsyncOptions = (columns, callback = () => {}) => {
  const checkFinish = () => {
    if (columns.every((column) => !column.__async_loading__)) {
      callback()
    }
  }
  if (columns.every((v) => !v.asyncOptions)) {
    callback()
    return
  }
  columns.forEach((item) => {
    if (!item.__async_loading__ && item.asyncOptions) {
      item.__async_loading__ = true
      item
        .asyncOptions(item)
        .then(({ data }) => {
          item.options = data
        })
        .finally(() => {
          delete item.__async_loading__
          delete item.asyncOptions
          checkFinish()
        })
      // }
    }
  })
}

export const useAsyncOption = (column) => {
  if (!column.__async_loading__ && column.asyncOptions) {
    column.__async_loading__ = true
    column
      .asyncOptions(column)
      .then(({ data }) => {
        column.options = data
      })
      .finally(() => {
        delete column.__async_loading__
        delete column.asyncOptions
      })
    // }
  }
}
