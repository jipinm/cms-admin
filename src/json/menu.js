import { h } from 'vue'

import {
  DeploymentUnitOutlined,
  SettingOutlined,
  CarOutlined,
  ClusterOutlined,
  AccountBookOutlined,
  CalendarOutlined,
  PartitionOutlined,
  PullRequestOutlined
} from '@ant-design/icons-vue'

const menu = [
  {
    label: '目标',
    key: 'target',
    path: '/',
    icon: () => h(CarOutlined),
    children: [
      {
        key: 'distributorPurchaseTarget',
        label: '经销商提车目标'
      },
      {
        key: 'distributorSoldOutTarget',
        label: '经销商实销目标'
      },
      {
        key: 'regionalPurchaseTarget',
        label: '区域提车目标'
      },
      {
        key: 'regionalSoldOutTarget',
        label: '区域实销目标'
      },
      {
        key: 'modelsPurchaseTarget',
        label: '车型提车目标'
      },
      {
        key: 'modelsSoldOutTarget',
        label: '车型实销目标'
      },
      {
        key: 'monthlyPurchaseTarget',
        label: '月度提车目标'
      },
      {
        key: 'monthlySoldOutTarget',
        label: '月度实销目标'
      },{
        key: 'test',
        label: '测试'
      }
    ]
  },
  {
    label: '车辆信息',
    key: 'carinfo',
    path: '/',
    icon: () => h(CarOutlined),
    children: [
      {
        key: 'vehicleInformation',
        label: '车辆信息'
      },
      {
        key: 'vehicleModelColorCode',
        label: '车型颜色码匹配管理'
      }
    ]
  },
  {
    label: '产品管理',
    key: 'productManage',
    path: '/',
    icon: () => h(CarOutlined),
    children: [
      {
        key: 'productAttributeDefinition',
        label: '产品属性定义'
      },
      {
        key: 'productManual',
        label: '产品手册'
      },
      {
        key: 'materialInformationMaintenance',
        label: '物料信息维护'
      },
      {
        key: 'vehicleMaterialsWithSAP',
        label: '整车物料-SAP物料关系维护'
      },
      {
        key: 'productPriceQuery',
        label: '产品批发价查询'
      },
      {
        key: 'carTypeMaintenance',
        label: '超目标车型列表'
      },
      {
        key: 'productLine',
        label: '产品线定义'
      }
    ]
  },
  {
    label: '仓库信息',
    key: 'warehouse',
    path: '/',
    icon: () => h(PartitionOutlined),
    children: [
      {
        key: 'vehicleWarehouseExpandInfo',
        label: '仓库扩展信息管理'
      }
    ]
  },
  {
    label: '计划信息',
    key: 'plan',
    path: '/',
    icon: () => h(CalendarOutlined),
    children: [
      {
        key: 'planModificationRule',
        label: '计划变更规则管理'
      },
      {
        key: 'planSubmissionRule',
        label: '计划提报周期管理'
      },
      {
        key: 'vehicleOrderPlan',
        label: '周度计划'
      },
      {
        key: 'monthlyPlan',
        label: '月度计划'
      },
      {
        key: 'vehicleWeeklyOrderPlanSchedule',
        label: '日历信息管理'
      }
    ]
  },
  {
    label: '财务信息',
    key: 'finance',
    path: '/',
    icon: () => h(AccountBookOutlined),
    children: [
      {
        key: 'vehicleBankAccount',
        label: '整车银行账户管理'
      },
      {
        key: 'vehicleWholesalePrice',
        label: '整车批发价格查询'
      },
      {
        key: 'vehicleRebateType',
        label: '返利类型维护'
      },
      {
        key: 'dealerBank',
        label: '汇出银行维护'
      },
      {
        key: 'vehicleFundsType',
        label: '资金类型维护'
      }
    ]
  },
  {
    label: '整车仓库信息',
    key: 'vehicle',
    path: '/',
    icon: () => h(PullRequestOutlined),
    children: [
      {
        key: 'vehicleOrderDiscount',
        label: '订单折扣维护管理'
      },
      {
        key: 'product',
        label: '物料分类维护'
      },
      {
        key: 'vehicleStock',
        label: '整车库存管理'
      }
    ]
  },
  {
    label: '经销商管理',
    key: 'dealer',
    path: '/',
    icon: () => h(ClusterOutlined),
    children: [
      {
        key: 'vehicleSalesOrgPersonnel',
        label: '人员销售组织关系管理'
      },
      {
        key: 'vehiclesalesType',
        label: '整车销售类型管理'
      },
      {
        key: 'dealerManagerRelation',
        label: '经销商与区域对应关系'
      }
    ]
  },
  {
    label: 'dome页面',
    key: 'dome',
    path: '/',
    icon: () => h(SettingOutlined),
    children: [
      {
        key: 'netWork',
        label: '二网信息'
      },
      {
        key: 'codeMake',
        label: '代码生成器'
      }
    ]
  },
  {
    label: '工作流',
    key: 'flow',
    path: '/',
    icon: () => h(DeploymentUnitOutlined),
    children: [
      {
        key: 'categoryList',
        label: '流程分类'
      },
      {
        key: 'index',
        label: '流程设计'
      },
      {
        key: 'list',
        label: '流程设计表格'
      },
      {
        key: 'deployList',
        label: '流程列表'
      },
      {
        key: 'todoList',
        label: '我的待办'
      },
      {
        key: 'doneList',
        label: '我的已办'
      },
      // {
      //   key: 'buttonList',
      //   label: '按钮模块'
      // },
      // {
      //   key: 'accountList',
      //   label: '流程台账'
      // },
      // {
      //   key: 'transferList',
      //   label: '授权管理'
      // },
      // {
      //   key: 'configList',
      //   label: '流程配置'
      // }
    ]
  }
]

export default menu
