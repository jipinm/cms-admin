import { Button } from 'ant-design-vue'

export const headerButtons = {
  add: {
    permission: 'user:create',
    optionName: '新增用户',
    key: 'add',
    component: Button,
    text: (keys) => '新增',
    attrs: (keys) => {
      return {
        type: 'default'
      }
    },
    ons: (keys, emit) => {
      return {
        click: () => {
          emit('openAdd', keys)
        }
      }
    }
  },
  delete: {
    optionName: '删除',
    key: 'delete',
    permission: 'user:delete',
    component: Button,
    text: (keys) => '删除',
    attrs: (keys) => {
      return {
        type: 'primary'
      }
    },
    ons: (keys, emit) => {
      return {
        click: () => {
          emit('onDelete', keys)
        }
      }
    }
  },
  import: {
    optionName: '导入',
    key: 'import',
    permission: 'user:update',
    component: Button,
    text: (keys) => '导入',
    attrs: (keys) => {
      return {
        type: 'default'
      }
    },
    ons: (keys, emit) => {
      return {
        click: () => {
          emit('import', keys)
        }
      }
    }
  },
  export: {
    optionName: '导出',
    key: 'export',
    permission: 'user:read',
    component: Button,
    text: (keys) => '导出',
    attrs: (keys) => {
      return {
        type: 'default'
      }
    },
    ons: (keys, emit) => {
      return {
        click: () => {
          emit('export', keys)
        }
      }
    }
  },
  resetPassword: {
    optionName: '重置密码',
    key: 'resetPassword',
    permission: 'user:batch-reset-password',
    component: Button,
    text: (keys) => '重置密码',
    attrs: (keys) => {
      return {
        type: 'default'
      }
    },
    ons: (keys, emit) => {
      return {
        click: () => {
          emit('resetPassword', keys)
        }
      }
    }
  },
  lock: {
    permission: 'user:batch-change-status',
    optionName: '禁用',
    key: 'lock',
    component: Button,
    text: (keys) => '禁用',
    attrs: (keys) => {
      return {
        type: 'default'
      }
    },
    ons: (keys, emit) => {
      return {
        click: () => {
          emit('lock', keys)
        }
      }
    }
  },
  unlock: {
    permission: 'user:batch-change-status',
    optionName: '启用',
    key: 'unlock',
    component: Button,
    text: (keys) => '启用',
    attrs: (keys) => {
      return {
        type: 'default'
      }
    },
    ons: (keys, emit) => {
      return {
        click: () => {
          emit('unlock', keys)
        }
      }
    }
  },
  viewLog: {
    optionName: '查看登录日志',
    key: 'viewLog',
    permission: 'user:read',
    component: Button,
    text: (keys) => '查看登录日志',
    attrs: (keys) => {
      return {
        type: 'default'
      }
    },
    ons: (keys, emit) => {
      return {
        click: () => {
          emit('viewLog', keys)
        }
      }
    }
  },
  exportLog: {
    optionName: '导出登录日志',
    key: 'exportLog',
    component: Button,
    permission: 'user:read',
    text: (keys) => '导出登录日志',
    attrs: (keys) => {
      return {
        type: 'default'
      }
    },
    ons: (keys, emit) => {
      return {
        click: () => {
          emit('exportLog', keys)
        }
      }
    }
  },
  addUser: {
    permission: 'user:create',
    optionName: '新增用户',
    key: 'addUser',
    component: Button,
    text: (keys) => '新增用户',
    attrs: (keys) => {
      return {
        type: 'default'
      }
    },
    ons: (keys, emit) => {
      return {
        click: () => {
          emit('addUser', keys)
        }
      }
    }
  },
  // 同步通讯录
  syncAddressBook: {
    optionName: '同步通讯录',
    key: 'syncAddressBook',
    permission: 'user:update',
    component: Button,
    text: (keys) => '同步通讯录',
    attrs: (keys) => {
      return {
        type: 'default'
      }
    },
    ons: (keys, emit) => {
      return {
        click: () => {
          emit('syncAddressBook', keys)
        }
      }
    }
  },
  //导出部门
  exportDept: {
    permission: 'user:read',
    optionName: '导出部门',
    key: 'exportDept',
    component: Button,
    text: (keys) => '导出部门',
    attrs: (keys) => {
      return {
        type: 'default'
      }
    },
    ons: (keys, emit) => {
      return {
        click: () => {
          emit('exportUser', keys)
        }
      }
    }
  },
  // 导出用户
  exportUser: {
    permission: 'user:read',
    optionName: '导出用户',
    key: 'exportUser',
    component: Button,
    text: (keys) => '导出用户',
    attrs: (keys) => {
      return {
        type: 'default'
      }
    },
    ons: (keys, emit) => {
      return {
        click: () => {
          emit('exportUser', keys)
        }
      }
    }
  },
  // 变更日志
  changeLog: {
    permission: 'user:update',
    optionName: '变更日志',
    key: 'changeLog',
    component: Button,
    text: (keys) => '变更日志',
    attrs: (keys) => {
      return {
        type: 'default'
      }
    },
    ons: (keys, emit) => {
      return {
        click: () => {
          emit('changeLog', keys)
        }
      }
    }
  },
  // 初始化
  init: {
    optionName: '初始化',
    key: 'init',
    component: Button,
    text: (keys) => '初始化',
    attrs: (keys) => {
      return {
        type: 'default'
      }
    },
    ons: (keys, emit) => {
      return {
        click: () => {
          emit('init', keys)
        }
      }
    }
  },
  // 添加成员
  addMember: {
    permission: 'user:create',
    optionName: '添加成员',
    key: 'init',
    component: Button,
    text: (keys) => '添加成员',
    attrs: (keys) => {
      return {
        type: 'default'
      }
    },
    ons: (keys, emit) => {
      return {
        click: () => {
          emit('addMember', keys)
        }
      }
    }
  },
  // 移除成员
  delMember: {
    permission: 'user:delete',
    optionName: '移除成员',
    key: 'delMember',
    component: Button,
    text: (keys) => '移除成员',
    attrs: (keys) => {
      return {
        type: 'default'
      }
    },
    ons: (keys, emit) => {
      return {
        click: () => {
          emit('delMember', keys)
        }
      }
    }
    //
  },
  // 全部移除
  delAllMember: {
    permission: 'user:delete',
    optionName: '全部移除',
    key: 'delAllMember',
    component: Button,
    text: (keys) => '全部移除',
    attrs: (keys) => {
      return {
        type: 'default'
      }
    },
    ons: (keys, emit) => {
      return {
        click: () => {
          emit('delAllMember', keys)
        }
      }
    }
  }, 
  // 导出数据
  exportData: {
    permission: 'user:read',
    optionName: '导出数据',
    key: 'exportData',
    component: Button,
    text: (keys) => '导出数据',
    attrs: (keys) => {
      return {
        type: 'default'
      }
    },
    ons: (keys, emit) => {
      return {
        click: () => {
          emit('exportData', keys)  
        }
      }
    }
  },
  // 导出明细成员
  exportMember:{
    permission: 'user:read',
    optionName: '导出明细成员',
    key: 'exportMember',
    component: Button,
    text: (keys) => '导出明细成员',
    attrs: (keys) => {
      return {
        type: 'default'
      }
    },
    ons: (keys, emit) => {
      
      return {
        click: () => {
          emit('exportMember', keys)
        }
      }
    }
  }
    
}
