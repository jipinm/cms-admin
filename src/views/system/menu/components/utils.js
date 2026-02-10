import { treeEach, treeMap } from '@/utils/other'

export function flatMenu(menus) {
    let _menus = treeMap(menus, function (val) {
        if (val.menuType == 'FOLDER') {
            if (Array.isArray(val.children)) {
                // menuType
                const isRoot = val.parentId == '-1'
                return val.children.map((v) => {
                    if (Array.isArray(v)) {
                        return v
                    } else if (!isNaN(val.sortOrder)) {
                        const hasDot = String(val.sortOrder).indexOf('.') !== -1
                        const strSortOrder = isNaN(val.sortOrder) ? '' : String(v.sortOrder).replace('.', '')
                        let sortOrder = val.sortOrder
                        if (hasDot) {
                            sortOrder = parseInt(`${val.sortOrder}${strSortOrder}`)
                        } else {
                            sortOrder = parseFloat(`${val.sortOrder}.${strSortOrder}`)
                        }
                        return {
                            ...v,
                            parentId: isRoot ? '-1' : val.parentId,
                            // name: `${v.name}-${sortOrder}`,
                            sortOrder: sortOrder
                        }
                    } else {
                        return {
                            ...v,
                            // name: `${v.name}-${sortOrder}`,
                            parentId: isRoot ? '-1' : val.parentId
                        }
                    }
                })
            } else {
                return []
            }
        } else {
            return val
        }
    })
    // debugger
    treeEach(_menus, function (val) {
        if (Array.isArray(val.children)) {
            val.children = val.children.flat(Infinity)
        }
    })
    return _menus.flat(Infinity)
}
