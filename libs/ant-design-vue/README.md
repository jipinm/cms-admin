# magic-mirror

## 基本开发原则

1. 数据分离， 业务数据与 ui 数据分离，ui 数据驱动视图，业务数据响应逻辑
2. js 设计原则

- 单一职责
- 开闭原则
- 接口隔离
- 里氏替换
- 最小知识

## 目标

1. 暴露统一接口
2. 展现统一样式
3. 实现数据分离

## 目录

根据 ele 组件的分类进行划分的基础上，自定义组件处于目录根部，

./index.js 输出内部所有组件，新建组件需要再此导出
./installer.js 组件装载，用于触发 app.use，可再此全局注入
./utils 内部用到的基础方法
./hook 封装的 hooks

## 组件

### ele 组件

1. 基本上组件只是对 ele 组件加了一层数据的整理
2. 部分组件因 ele 内部实现，需对父子间关系进行验证（如 ADescriptions 验证子组件名称），无法直接转，需要进行额外的处理
   table menu descriptions
3. 组件内只关注内部实现，输入输出与预期保持一致

### 其他组件

#### 动态表单 /form/dynamic-form

1. 结合封装后的 form 表单元素进行的开发，统一输入输出
2. 逻辑数据抽离，无法关注内部子组件实现（自定义组件需自我实现）
3. 相关属性事件

> DynamicForm Props

|   props    |                  描述                  |      类型       |
| :--------: | :------------------------------------: | :-------------: |
| modelValue |               响应式数据               |     object      |
|  columns   |                   列                   |  Array<Column>  |
|   rules    |                  规则                  | 与 ele 保持一致 |
|  formType  |                  类型                  |    add edit     |
|  readonly  |                是否只读                |                 |
| checkRule  |              是否验证规则              |                 |
| formatter  | 格式化输出，form 输出 description 样式 |                 |
|    span    |                栅格布局                |                 |
|    其他    |            与 ele form 一致            |                 |

> Column

|  props   |            描述            |        类型        |
| :------: | :------------------------: | :----------------: |
|  label   |                            |                    |
|   prop   |                            |                    |
|   rule   |                            |                    |
| disabled |                            |                    |
|  props   |          字段映射          |                    |
|  props   |                            |                    |
|   type   |      内部表单元素组件      | 考虑换成 component |
|  attrs   |  基本是给组件内 type 使用  |                    |
|   其他   | 各类表单元素组件其他 attrs |                    |

> 事件与 form 一致

#### 表格 table/index

1. 列统一输入
2. 多种插槽
3. 事件与 ele table 一致

> Table Props

|      props      |              描述              |     类型      |
| :-------------: | :----------------------------: | :-----------: |
|      data       |           响应式数据           |    object     |
|     columns     |               列               | Array<Column> |
|       sql       |          是否展示序号          |               |
|     rowkey      |                                |               |
|    selection    |            展示多选            |               |
|  selectionList  | 响应式数据，选中项 rowKey list |               |
| unSelectionList |     不可选中项 rowKey list     |               |
|      boder      |                                |               |
|  rowClassName   |                                |               |
|      其他       |         ele 表格 attrs         |               |

> Column

|   props   |    描述    | 类型 |
| :-------: | :--------: | :--: |
|   label   |            |      |
|   prop    |            |      |
|  options  |  数据字典  |      |
| formatter | 数据格式化 |      |

> 事件 ele 事件

> 插槽

1. [column.prop]Header
2. [column.prop]
3. empty

#### crud

> crud Props

|       props        |                                   描述                                   |                        类型                         |
| :----------------: | :----------------------------------------------------------------------: | :-------------------------------------------------: |
|    searchValue     |                            响应式数据,可不传                             |                       object                        |
|      columns       |                                    列                                    |                    Array<Column>                    |
|     showHeader     |                               是否展示查询                               |                                                     |
|       search       |                   查询方法，返回{records:[],total:10}                    |                                                     |
| defaultSearchValue |                       默认条件，初始及重置后会回显                       |                                                     |
|        auto        |           是否自动查询，false 需手动触发 domRef.handleSearch()           |                                                     |
|     controller     |                               默认增删改查                               | {create:false,read:false,update:false,delete:false} |
|     tableAttrs     |             传入表格的属性，事件需改成类型 onSortChange 形式             |                                                     |
|     formAttrs      | 传入表单的属性，包括查询条件表单，如采用默认新建编辑也会同步控制相应表单 |                                                     |
|     showPager      |                            是否展示底部，页码                            |                                                     |
|  beforeDialogOpen  |                  新建编辑查看弹框前触发，可用于修改数据                  |                                                     |
| beforeDialogClose  |                    新建编辑查看弹框后触发，可用于回调                    |                                                     |
|     menuWidth      |                                菜单列宽度                                |                                                     |
|    dialogWidth     |                                 弹框宽度                                 |                                                     |
|     permission     |                                 权限控制                                 |                                                     |
|      toolbar       |                                工作栏控制                                |                                                     |
|      current       |                           响应式数据，弹框同步                           |                                                     |

> Column
> table column 与 form column 的结合

|   props    | 描述                                                                      |  类型  |
| :--------: | :------------------------------------------------------------------------ | :----: | ------- |
|   label    |                                                                           |        |
|    prop    |                                                                           |        |
|   search   | 是否是查询项，012 或者 boolean,真值为查询项，同时 12 区分是否为展开查询项 | number | boolean |
|  options   | 数据字典                                                                  |        |
|  formItem  | 如 form column prop                                                       |        |
| tableAttrs | table column prop                                                         |        |

> tableAttrs

table 的 props 及事件，事件传入为 on+大驼峰的形式，内部会进行验证/^on-/.test(key) && typeof tableAttrs[key]==='function'，转为绑定 v-on

selection 进行了单独处理，适合更多的逻辑，其他事件与 table 一致

> 插槽

此处设置多种插槽，建议是查看下源码

- crud-header
- [prop]Search 查询项
- searchExt 查询拓展
- menuLeft 工作栏左侧拓展
- menuRight 工作栏右侧拓展
- tableExpand 表格 expand 拓展
- menu 操作栏
- footer 底部
- [prop]Form 弹框内 form
- [prop]Header 表格头
- [prop]

## hooks

尽量采用 vueuse 方法，如没有在选择已有的，最后选择重新开发

- asyncOptions 内部使用的 hook,可在 column 内设置 asyncOptions 来异步拉取 options
- dialog 统一 dialog 执行方法，
- randomKey 更新 randomKey，用与不想细致调整，只单纯更新 component key 来达到实现 component forceUpdate 的目的
