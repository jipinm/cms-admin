<template>
  <a-modal v-bind="$attrs" @cancel="handleOpen(false)" @ok="handleOk" :confirmLoading="loading">
    <template #title>
      <a-row>
        <a-col :span="16"><h3>分配菜单权限</h3></a-col>
        <a-col :span="8"><a-checkbox v-model:checked="checked">展开/折叠</a-checkbox></a-col>
      </a-row>
    </template>
    <div class="ant-tree-wrapper" ref="treeWarpperRef">
      <a-tree
        ref="treeRef"
        v-model:expandedKeys="state.expandedKeys"
        v-model:selectedKeys="state.selectedKeys"
        v-model:checkedKeys="state.checkedKeys"
        checkable
        :tree-data="treeData"
        :fieldNames="{ key: 'id', title: 'name', children: 'children' }"
        :selectable="false"
        :disabled="loading"
        @check="handleCheck"
      >
      </a-tree>
    </div>
  </a-modal>
</template>

<script setup name="FormWithModal">
  import { permissionUpd, fetchRoleTree } from '@/api/system/role'
  import { getMenusTree } from '@/api/system/menu'
  import { useMessage } from '@/hooks/message'
  import { treeEach } from '@/utils/other'
  const emit = defineEmits(['update:open'])

  const attrs = useAttrs()
  const props = defineProps({
    id: {
      type: [String, Number],
      Required: true
    },
    channel: {
      type: [String, Number],
      Required: true
    }
  })
  const treeData = ref([])
  const treeWarpperRef = ref()
  const treeRef = ref()
  const loading = ref(false)
  const checked = ref(false)
  const state = reactive({
    expandedKeys: [],
    selectedKeys: [],
    checkedKeys: []
  })

  async function handleOk() {
    try {
      if (loading.value) return
      loading.value = true
      const checked = treeRef.value.checkedKeys.filter((val) => !/.+_all$/.test(val))
      const halfChecked = treeRef.value.halfCheckedKeys.filter((val) => !/.+_all$/.test(val))
      await permissionUpd(props.id, [...checked, ...halfChecked])
      useMessage().success('修改成功')
      handleOpen(false)
    } catch (err) {
      useMessage().error(err.msg)
    } finally {
      loading.value = false
    }
  }

  const cache = {
    id: undefined,
    loaded: false
  }
  let allExpanded = [],
    alwayExpanded = []
  watch(
    () => attrs.open,
    (val) => {
      if (val) {
        if (!cache.loaded || cache.id !== props.id) {
          Promise.all([getMenusTree(), fetchRoleTree(props.id)]).then(([res, res2]) => {
            allExpanded = []
            alwayExpanded = []
            let checkedKeys = res2.data ?? []
            treeEach(res.data, function (val) {
              // console.log(val,'=========================');
              if (val.menuType == 'MENU') {
                if (Array.isArray(val.children)) {
                  const btns = val.children.filter((v) => v.menuType == 'BUTTON')
                  const other = val.children.filter((v) => v.menuType != 'BUTTON')
                  if (btns.length > 0) {
                    val.class = 'btn-group'
                    if (other.length > 0) {
                      val.class += ' no-hide'
                    } else {
                      alwayExpanded.push(val.id)
                    }
                    alwayExpanded.push(val.id + '_all')
                    if (checkedKeys.includes(val.id)) {
                      checkedKeys.push(val.id + '_placeholder_all')
                    }
                    val.children = [
                      {
                        name: '全部勾选',
                        class: 'all-check',
                        id: val.id + '_all',
                        children: [
                          ...btns.map((v) => {
                            return {
                              ...v,
                              class: `btn-check id-${v.id}`
                            }
                          }),
                          {
                            name: 'placeholder',
                            class: 'placeholder-check',
                            id: val.id + '_placeholder_all'
                          }
                        ]
                      },
                      ...other
                    ]
                  } else if (other.length == 0) {
                    val.class = 'no-children'
                  }
                } else {
                  val.class = 'no-children'
                }
              }
            })
            treeEach(res.data, function (val) {
              if (Array.isArray(val.children)) {
                allExpanded.push(val.id)
                if (
                  checkedKeys.includes(val.id) &&
                  !val.children.every((v) => checkedKeys.includes(v.id))
                ) {
                  // debugger
                  checkedKeys = checkedKeys.filter((v) => v != val.id)
                }
              }
            })
            if (checked.value) {
              state.expandedKeys = allExpanded
            }
            treeData.value = res.data ?? []
            state.checkedKeys = checkedKeys
            // cache.loaded = true
            cache.id = props.id
            nextTick(() => {
              checked.value = true
              setTimeout(() => {
                if (treeWarpperRef.value) {
                  calcMl(treeData.value)
                }
              }, 10)
            })
          })
        }
      }
    }
  )
  watch(checked, function (val) {
    if (val) {
      state.expandedKeys = allExpanded
    } else {
      state.expandedKeys = alwayExpanded
    }
  })
  const handleCheck = (checkedKeys, { checked, checkedNodes, node }) => {
    if (
      /.+_all$/.test(node?.parent?.key ?? '') &&
      checked &&
      !state.checkedKeys.includes(node.parentId + '_placeholder_all')
    ) {
      state.checkedKeys.push(node.parentId + '_placeholder_all')
    }
  }
  const handleOpen = (val) => {
    emit('update:open', val)
  }
  function calcMl(data) {
    const { left } = treeWarpperRef.value?.getBoundingClientRect?.() ?? { left: 0 }
    let count = 0
    treeEach(data, function (val) {
      if (val.class && val.class.indexOf('btn-check') != -1) {
        const dom = treeWarpperRef.value?.getElementsByClassName(`id-${val.id}`)[0]
        if (dom && dom.getBoundingClientRect().left - left < 16) {
          val.class += ' ml'
          count++
        } else if (
          dom &&
          dom.getBoundingClientRect().left - left > 290 &&
          val.class.indexOf('ml') != -1
        ) {
          val.class = val.class.replace(' ml', '')
          count++
        }
      }
    })
    if (count > 0) {
      setTimeout(() => {
        calcMl(data)
      }, 20)
    }
  }
</script>
<style>
  .role-permession.ant-modal .ant-modal-body {
    margin: 0 !important;
    padding: 0 24px;
    height: calc(90vh - 48px - 56px);
    overflow-y: auto;
    overflow-x: hidden;
  }
</style>
<style scoped lang="less">
  .ant-tree-wrapper {
    max-height: calc(100vh - 350px);
    overflow: auto;
    :deep(.ant-tree) {
      .ant-tree-list-holder-inner {
        display: block !important;
        position: relative;
        &::after {
          content: '';
          display: table;
          clear: both;
        }
      }
      .btn-check,
      .all-check,
      .btn-group {
        float: left;
      }
      .btn-check,
      .all-check {
        color: #555;
        font-size: 12px;
      }
      .placeholder-check,
      .all-check {
        display: none;
      }
      .ant-tree-treenode:not(.btn-check, .all-check, .btn-group) {
        width: 100%;
      }
      .btn-group {
        clear: left;
        width: 280px;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .btn-check .ant-tree-indent,
      .all-check .ant-tree-indent,
      .all-check + .btn-check .ant-tree-switcher,
      .all-check .ant-tree-switcher,
      // .no-children .ant-tree-switcher,
      .btn-group:not(.no-hide) .ant-tree-switcher .anticon {
        display: none;
      }
      .btn-group:not(.no-hide) .ant-tree-switcher {
        pointer-events: none;
      }
      .ml {
        margin-left: 280px;
        .ant-tree-switcher {
          display: none;
        }
      }
    }
  }
</style>
