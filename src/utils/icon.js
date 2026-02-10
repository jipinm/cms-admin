import { createVNode } from "vue";
import { createFromIconfontCN } from "@ant-design/icons-vue"
import *as $Icon from "@ant-design/icons-vue"

export const IconFont = createFromIconfontCN({
    scriptUrl: '/font_4739347_2flgxw9hlpy/iconfont.js',
});

const _iconfontCache = {}
export function getIconFontNames() {
    if (_iconfontCache.list) {
        return Promise.resolve(_iconfontCache)
    } else {
        const map = {}, list = [];
        return fetch("/font_4739347_2flgxw9hlpy/iconfont.json").then(res => res.json()).then(data => {
            data.glyphs.forEach(item => {
                map[`${data.css_prefix_text}${item.font_class}`] = item
                list.push(`${data.css_prefix_text}${item.font_class}`)
            })
            _iconfontCache.map = map
            _iconfontCache.list = list
            return _iconfontCache
        })
    }
};


export const Icon = props => {
    const { icon } = props;
    return createVNode($Icon[icon])
}

export const antIconNames = (function () {
    const map = {}, list = [];
    for (const key in $Icon) {
        if (['createFromIconfontCN', 'default', 'getTwoToneColor', 'setTwoToneColor'].includes(key)) {
            continue
        }
        list.push({
            name: `ant-${$Icon[key].displayName}`,
            icon: $Icon[key]
        })
        map[`ant-${$Icon[key].displayName}`] = $Icon[key]
    }
    return { map, list }
})()

export const antIcon = {
    install: (app) => {
        antIconNames.list.forEach(val => {
            app.component(val.name, val.icon)
        })
    }
}