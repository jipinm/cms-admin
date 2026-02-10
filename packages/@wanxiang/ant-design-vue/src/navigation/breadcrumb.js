import { Breadcrumb as ABreadcrumb, BreadcrumbItem as ABreadcrumbItem } from 'ant-design-vue'

const Breadcrumb = { ...ABreadcrumb, name: 'Breadcrumb' }
const BreadcrumbItem = { ...ABreadcrumbItem, name: 'BreadcrumbItem' }

export default Breadcrumb

export { BreadcrumbItem }
