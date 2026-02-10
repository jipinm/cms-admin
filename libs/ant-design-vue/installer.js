import * as CheryUI from '.'

const components = [
  'Button',
  'Container',
  'Header',
  'Aside',
  'Main',
  'Footer',
  'PageContainer',
  'Icon',
  'Row',
  'Col',
  'Link',
  'Scrollbar',
  'Space',
  'Text',
  'Typography',
  'App',
  'ConfigProvider',
  'Avatar',
  'Badge',
  'Calendar',
  'Card',
  'Carousel',
  // 'CarouselItem',
  'Collapse',
  // 'CollapseItem',
  'Comment',
  'Descriptions',
  'DescriptionsItem',
  'Empty',
  'Image',
  'ImagePreview',
  'List',
  'Pagination',
  'Progress',
  'QrCode',
  'Result',
  'Segmentd',
  'Skeletion',
  // 'SkeletonItem',
  'Statistic',
  // 'TableV2',
  'Table',
  // 'TableColumn',
  'Tag',
  'Timeline',
  'Tour',
  'TreeSelect',
  // 'TreeV2',
  'Tree',
  'Alert',
  'Dialog',
  'Drawer',
  'Modal',
  'Popconfirm',
  'Popover',
  'Sping',
  'Tooltip',
  'DynamicForm',
  'InputNumber',
  'AutoComplete',
  'Cascader',
  'CheckboxGroup',
  'Checkbox',
  'ColorPicker',
  'DatePicker',
  'DateTimePicker',
  'Form',
  'FormItem',
  'Input',
  'Mentions',
  'RadioGroup',
  'Radio',
  'Rate',
  // 'SelectV2',
  'Select',
  'SelectOption',
  'Slider',
  'Switch',
  'TimePicker',
  // 'TimeSelect',
  'Transfer',
  'Upload',
  'UploadImage',
  'Affix',
  // 'Anchor',
  // 'AnchorLink',
  'Backtop',
  'Breadcrumb',
  'BreadcrumbItem',
  'Dropdown',
  // 'DropdownMenu',
  // 'DropdownItem',
  'Menu',
  // 'MenuItemGroup',
  // 'MenuItem',
  // 'SubMenu',
  'PageHeader',
  'Steps',
  'Step',
  'Tabs',
  'TabPane',
  'Divider',
  'FloatButton',
  // 'Watermark',
  'Loading',
  'CrudToolbar',
  'Crud'
]
const services = {
  message: 'MessageService',
  messageBox: 'MessageBoxService',
  notification: 'NotificationService',
  loading: 'LoadingService'
}

const directives = {
  // loading: 'LoadingDirective',
  permission: 'PermissionDictive'
}

export default {
  install(app, options) {
    options = { prefix: 'C', ...options }
    console.log('app install', app, options)

    components.forEach((key) => {
      const component = CheryUI[key] || {}
      if (!CheryUI[key]) {
        console.log(`component install error: ${key} is undefined`)
        return
      }

      const name = options.prefix + (component.name || key)

      app.component(name, component)
    })
    Object.keys(directives).forEach((key) => {
      const directive = CheryUI[directives[key]]
      app.directive(key, directive)
    })
    Object.keys(services).forEach((key) => {
      const service = CheryUI[services[key]]
      app.config.globalProperties[key] = service
    })
  }
}
