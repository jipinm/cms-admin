import { defineStore } from 'pinia'

function setIcon(arr, parentValue = null) {
  return arr.map(item => {
    item.meta.collectIcon = item.meta.icon
    if (!item.meta.icon && parentValue !== null) {
      item.meta.collectIcon = parentValue
    }
    if (item.children?.length) {
      item.children = setIcon(
        item.children, 
        item.meta.icon || parentValue
      )
    }
    return item
  })
}

export const useMenuStore = defineStore({
  id: 'menu',
  state: () => {
    return {
      menuList: []
    }
  },
  actions: {
    setMenuList(menu) {
      this.menuList = menu
      this.menuList = setIcon(this.menuList)
    }
  }
})
