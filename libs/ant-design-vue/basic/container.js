import {
  Layout as AContainer,
  LayoutHeader as AHeader,
  LayoutSider as AAside,
  LayoutContent as AMain,
  LayoutFooter as AFooter
} from 'ant-design-vue'

// el-layout
const Container = { ...AContainer, name: 'Container' }
const Header = { ...AHeader, name: 'Header' }
// el-sider
const Aside = { ...AAside, name: 'Aside' }
// el-content
const Main = { ...AMain, name: 'Main' }
const Footer = { ...AFooter, name: 'Footer' }

export default Container

export { Header, Aside, Main, Footer }
