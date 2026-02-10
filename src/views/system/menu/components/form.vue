<template>
  <FormWithModal
    :title="state.ruleForm.menuId ? '修 改' : '新 增'"
    :model="state.ruleForm"
    :rules="dataRules"
    v-model:open="visible"
    @ok="handleOk"
  >
    <a-form-item label="类型" name="menuType">
      <a-radio-group v-model:value="state.ruleForm.menuType" button-style="solid">
        <a-radio-button value="MENU" :disabled="parentType == 'BUTTON'">菜单</a-radio-button>
        <a-radio-button value="BUTTON" :disabled="parentType == 'FOLDER' || parentType == '-1'"
          >按钮</a-radio-button
        >
        <a-radio-button value="FOLDER" :disabled="parentType == 'BUTTON'">目录</a-radio-button>
      </a-radio-group>
    </a-form-item>
    <a-form-item label="上级菜单" name="parentId">
      <a-tree-select
        v-model:value="state.ruleForm.parentId"
        :tree-data="state.parentData"
        :fieldNames="{ value: 'id', label: 'name', children: 'children' }"
        class="w100"
        allowClear
        blockNode
        :placeholder="'请选择上级菜单'"
        @change="handleChange"
      >
      </a-tree-select>
    </a-form-item>
    <a-form-item label="菜单名称" name="name">
      <a-input v-model:value="state.ruleForm.name" :placeholder="'请输入菜单名称'" allowClear />
    </a-form-item>
    <a-form-item label="英文菜单名称" name="nameEn">
      <a-input
        v-model:value="state.ruleForm.nameEn"
        :placeholder="'请输入英文菜单名称'"
        allowClear
      />
    </a-form-item>
    <a-form-item
      label="路由"
      name="path"
      v-if="state.ruleForm.menuType == 'MENU'"
      :rules="[
        {
          required: true,
          message: '路由不能为空',
          trigger: 'blur'
        }
      ]"
    >
      <a-input v-model:value="state.ruleForm.path" maxlength="200" :placeholder="'请输入路由'" />
    </a-form-item>
    <a-form-item label="组件路径" name="url" v-if="state.ruleForm.menuType == 'MENU'">
      <a-input
        v-model:value="state.ruleForm.url"
        maxlength="200"
        addon-before="@/views"
        :placeholder="'请输入路径'"
      ></a-input>
    </a-form-item>
    <a-form-item label="权限标识" name="permission" v-if="state.ruleForm.menuType === 'BUTTON'">
      <a-input v-model:value="state.ruleForm.permission" :placeholder="'请输入权限标识'" />
    </a-form-item>
    <a-form-item label="排序" name="sortOrder">
      <a-input-number
        class="w-full"
        v-model:value="state.ruleForm.sortOrder"
        :min="0"
        :max="100"
        controls-position="right"
      />
    </a-form-item>
    <a-form-item
      label="图标"
      name="icon"
      v-if="state.ruleForm.menuType === 'MENU' || state.ruleForm.menuType === 'FOLDER'"
    >
      <IconSelector :placeholder="'请选择图标'" v-model="state.ruleForm.icon" />
    </a-form-item>
    <a-row>
      <a-col :span="12">
        <a-form-item name="isKeepAlive" v-if="state.ruleForm.menuType === 'MENU'">
          <template #label>
            缓冲
            <!-- <tip content="组件保留状态，避免重新渲染" /> -->
          </template>
          <a-radio-group v-model:value="state.ruleForm.isKeepAlive" button-style="solid">
            <a-radio-button :value="0">否</a-radio-button>
            <a-radio-button :value="1">是</a-radio-button>
          </a-radio-group>
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item name="isHide" v-if="state.ruleForm.menuType === 'MENU'">
          <template #label>
            隐藏
            <!-- <tip content="左侧菜单树是否显示" /> -->
          </template>
          <a-radio-group v-model:value="state.ruleForm.isHide" button-style="solid">
            <a-radio-button :value="0">否</a-radio-button>
            <a-radio-button :value="1">是</a-radio-button>
          </a-radio-group>
        </a-form-item>
      </a-col>
    </a-row>
    <a-row class="mt-4">
      <a-col :span="12">
        <a-form-item name="param" v-if="state.ruleForm.menuType === 'MENU'">
          <template #label>
            带参
            <!-- <tip content="多个路径指向同一个组件" /> -->
          </template>
          <a-radio-group v-model:value="state.ruleForm.param" button-style="solid">
            <a-radio-button :value="0">否</a-radio-button>
            <a-radio-button :value="1">是</a-radio-button>
          </a-radio-group>
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item
          name="isIframe"
          v-if="state.ruleForm.menuType === 'MENU' && state.ruleForm.path?.startsWith('http')"
        >
          <template #label>
            内嵌
            <!-- <tip content="iframe嵌套还是打开独立的Tab" /> -->
          </template>
          <a-radio-group v-model:value="state.ruleForm.isIframe" button-style="solid">
            <a-radio-button :value="0">否</a-radio-button>
            <a-radio-button :value="1">是</a-radio-button>
          </a-radio-group>
        </a-form-item>
      </a-col>
    </a-row>
  </FormWithModal>
</template>
<script setup name="systemMenuDialog">
  import FormWithModal from '@/components/FormWithModal'
  import IconSelector from '@/components/IconSelector/index'
  import { info, getMenusTree, putObj, addObj } from '@/api/system/menu'
  import { useMessage } from '@/hooks/message'
  import { validateNull } from '@/utils/validate'
  import { treeEach } from '@/utils/other'

  // 定义子组件向父组件传值/事件
  const emit = defineEmits(['refresh'])
  const props = defineProps({
    extraData: {
      type: Object,
      default: () => ({})
    },
    channel: {
      type: [Array, String]
    }
  })
  // 定义变量内容
  const visible = ref(false)
  const parentType = ref()
  // 定义需要的数据
  const state = reactive({
    ruleForm: {
      menuId: '',
      name: '',
      nameEn: '',
      permission: '',
      parentId: null,
      icon: '',
      path: '',
      param: 0,
      // component: '',
      sortOrder: 0,
      menuType: 'MENU',
      isKeepAlive: 0,
      isHide: 0,
      isIframe: 0,
      isAffix: 0,
      url: ''
    },
    parentData: [] // 上级菜单数据
  })

  // 表单校验规则
  const dataRules = reactive({
    menuType: [
      {
        required: true,
        message: '菜单类型不能为空',
        trigger: 'change'
      }
    ],
    parentId: [
      {
        required: true,
        message: '上级菜单不能为空',
        trigger: 'blur'
      }
    ],
    name: [
      {
        required: true,
        message: '菜单不能为空',
        trigger: 'blur'
      },
      {
        min: 1,
        max: 10,
        message: '菜单名称长度必须介于 1 和 10 之间',
        trigger: 'blur'
      }
    ],
    nameEn: [
      {
        required: true,
        message: '英文菜单名称不能为空',
        trigger: 'blur'
      },
      {
        min: 1,
        max: 50,
        message: '英文菜单名称长度必须介于 1 和 50 之间',
        trigger: 'blur'
      }
    ],
    // icon: [
    //   {
    //     required: true,
    //     message: '图标不能为空',
    //     trigger: 'blur'
    //   }
    // ],
    permission: [
      {
        required: true,
        message: '权限代码不能为空',
        trigger: 'blur'
      },
      {
        min: 1,
        max: 32,
        message: '权限代码长度必须介于 1 和 32 之间',
        trigger: 'blur'
      }
    ],
    sortOrder: [
      {
        required: true,
        message: '排序不能为空',
        trigger: 'blur'
      }
    ]
    // component: [
    //   {
    //     min: 5,
    //     max: 255,
    //     message: '组件名称长度必须介于 5 和 255 之间',
    //     trigger: 'blur'
    //   },
    //   {
    //     validator: (rule, value) => {
    //       if (
    //         state.ruleForm.menuType === '0' &&
    //         state.ruleForm.param === '1' &&
    //         validateNull(state.ruleForm.component)
    //       ) {
    //         return Promise.reject(new Error('请输入组件名称'))
    //       } else {
    //         return Promise.resolve()
    //       }
    //     },
    //     trigger: 'blur'
    //   }
    // ]
  })

  // 打开弹窗
  const openDialog = (type, row) => {
    state.ruleForm.menuId = ''
    state.ruleForm.path = ''
    if (type == 'add') {
      state.ruleForm.parentId = row?.id || -1
      parentType.value = row?.menuType ?? '-1'
    } else if (type == 'edit') {
      state.ruleForm.parentId = row?.parentId || -1
      parentType.value = ''
    }
    visible.value = true
    if (row?.id && type === 'edit') {
      state.ruleForm.menuId = row.id
      // 获取当前节点菜单信息
      getMenuDetail(row.id)
    }
    // 渲染上级菜单列表树
    getAllMenuData()
  }
  function handleChange(_a, _b, item) {
    const obj = item.triggerNode.props
    const menuType = obj?.menuType ?? obj?.id
    if (menuType != parentType.value) {
      if (parentType.value != '-1') {
        state.ruleForm.menuType = ''
      }
      parentType.value = menuType
    }
  }
  // 获取菜单节点的详细信息
  const getMenuDetail = (id) => {
    info(id).then((res) => {
      if (res.data.component) {
        state.ruleForm.param = '1'
      }
      Object.assign(state.ruleForm, res.data)
    })
  }

  // 从后端获取菜单信息（含层级）
  const getAllMenuData = () => {
    state.parentData = []
    getMenusTree().then((res) => {
      let menu = {
        id: '-1',
        name: '根菜单',
        children: []
      }
      menu.children = res.data
      if (!parentType.value) {
        treeEach(res.data, function (val) {
          if (state.ruleForm.parentId == val.id) {
            parentType.value = val.menuType
          }
        })
      }
      state.parentData.push(menu)
    })
  }

  // 保存数据
  const handleOk = async (cb) => {
    if (state.ruleForm.menuType === 'BUTTON' || state.ruleForm.menuType === 'FOLDER') {
      state.ruleForm.path = ''
      state.ruleForm.url = ''
    }

    try {
      const params = {
        ...state.ruleForm,
        ...props.extraData
      }
      state.ruleForm.menuId ? await putObj(params) : await addObj(params)
      useMessage().success(state.ruleForm.menuId ? '修改成功' : '添加成功')
      visible.value = false
      emit('refresh')
    } catch (err) {
      useMessage().error(err.msg)
    } finally {
      cb()
    }
  }

  // 暴露变量 只有暴漏出来的变量 父组件才能使用
  defineExpose({
    openDialog
  })
</script>
