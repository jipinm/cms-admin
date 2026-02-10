import { cloneDeep } from 'lodash';

export function filterMenu(menu) {
  const res=[];
  const _menu = cloneDeep(menu)
  _menu.forEach(item=> {
    // res.push(item.meta)
    if (item.meta.hidden===true) return 
    if(!item.children) {
      res.push(item)
    }else {
      let childItem = item;
      let childRes = filterMenu(item.children)
      if(childRes.length> 0){
        childItem.children = childRes;
      }else {
        delete childItem.children
      }
      res.push(childItem)
    }
  })
  return res
}