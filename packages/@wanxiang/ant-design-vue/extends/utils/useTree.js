export default function (uniqueKeyName) {
  // 维护一个path，第一层，path长度为1，如：brand的话，path长度就为1
  const path = []
  // 将树的遍历和树的操作进行解耦，其中，树的操作operation函数传入树的节点，进行操作之后，输出这个节点的子节点
  const tranverse = (tree, operation) => {
    if (tree) {
      tree.forEach((item) => {
        const children = operation(item)
        // if (item.status == '0') tree.splice(key, 1)
        path.push(item)
        if (children) tranverse(children, operation)
        path.pop()
      })
    }
  }

  // 设置key
  const setKey = (item) => {
    if (!uniqueKeyName) {
          item.key = `${item.id}`
      } else {
          item.key = item[uniqueKeyName]
      }
    return item.children
  }

  const setKeyTree = (tree) => {
    tranverse(tree, setKey)
  }
  return {
    setKeyTree
  }
}
