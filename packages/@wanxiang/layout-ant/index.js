import Layout from './main.vue'

import { useMenuStore } from './stores/menu'

import { useViewTagsStore } from './stores/viewTags'

export default Layout

export {
  useMenuStore, // 提供给外部，以便注入menuList
  useViewTagsStore // 提供给外部，提供外部对于viewTags的操作
}
