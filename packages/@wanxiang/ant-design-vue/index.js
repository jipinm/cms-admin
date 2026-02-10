export { default as ButtonList } from './libs/button-list.vue'

export { default as Button } from './libs/button.vue'

export { default as Date } from './libs/date.vue'

export { default as Input } from './libs/input.vue'

export { default as Select } from './libs/select.vue'

export { default as SingleDate } from './libs/single-date.vue'

export { default as Switch } from './libs/switch.vue'

export { default as Icon } from './libs/icon.js'

export { default as DynamicForm } from './extends/dynamic-form.vue'

export { default as FieldsConfig } from './extends/fields-config.vue'

export { default as Crud } from './extends/crud/index.vue'

export { default as DynamicTable } from './extends/dynamic-table/index.vue'
export { default as FormTable } from './extends/dynamic-form-table/index.vue'
export { default as OldTable } from './extends/dynamic-table.vue'
export { default as PerformanceTable } from './extends/performance-table/Table.vue'

// export { default as STable } from './extends/surly-table'

import CheryUI from './src/installer'

export default {
  install(app) {
    app.use(CheryUI)
  },
}
