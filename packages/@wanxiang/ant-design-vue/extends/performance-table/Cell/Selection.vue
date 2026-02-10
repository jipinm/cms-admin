<template>
  <label
    :class="[
      'p-selection-wrapper',
      `${preCls}-wrapper`,
      {
        'is-selected': selected,
        'is-disabled': checkboxProps.disabled,
        'is-indeterminate': indeterminate
      }
    ]"
    :style="{ '--primary-color': token.colorPrimary }"
    v-if="!(rowSelection.type === 'radio' && group === 'header')"
    @click="handleChange"
  >
    <!-- {{rowSelection.selectedRowKeysMap}} -->
    <span :class="preCls">
      <span :class="`${preCls}-inner`"></span>
    </span>
  </label>
</template>

<script setup>
  import { computed } from 'vue'
  import { useInjectTable } from '../context/TableContext'
  import { theme } from 'ant-design-vue'
  const { useToken } = theme
  const { token } = useToken()
  token.value.colorPrimaryActive

  const props = defineProps({
    group: String, // header  body
    rowKey: {},
    row: {}
  })

  const { rowSelection, getAllRowKeys, finalRowState, rowStateMap } = useInjectTable()

  const preCls = computed(() => {
    return `p-selection-${rowSelection.type}`
  })

  const currentRowState = computed(() => {
    return rowStateMap.value[props.rowKey]
  })
  const childrenRowKeys = computed(() => {
    return props.group === 'header'
      ? getAllRowKeys() || []
      : currentRowState.value?.childrenRowKeys || []
  })

  const selected = computed(() => {
    const selectedRowKeysMap = rowSelection.selectedRowKeysMap || {}

    if (props.group === 'header') {
      return (
        childrenRowKeys.value.length && childrenRowKeys.value.every((v) => selectedRowKeysMap[v])
      )
    }
    return !!selectedRowKeysMap[props.rowKey]
  })

  const checkboxProps = computed(() => {
    return rowSelection.getCheckboxProps(props.row)
  })

  const indeterminate = computed(() => {
    return (
      !selected.value && childrenRowKeys.value.some((v) => rowSelection.selectedRowKeysMap?.[v])
    )
  })

  const loopParentChange = (currentRowState, newSelected) => {
    const parentRowState = rowStateMap.value[currentRowState.parentRowKey]
    if (!parentRowState) {
      return []
    }
    const otherChildrens = parentRowState.children.filter(
      (v) => v.rowKey !== currentRowState.rowKey
    )
    let result = []
    if (newSelected) {
      if (
        !otherChildrens.length ||
        otherChildrens.every((v) => rowSelection.selectedRowKeysMap[v.rowKey])
      ) {
        result.push(parentRowState.rowKey)
        result = result.concat(loopParentChange(parentRowState, newSelected))
      }
    } else {
      if (rowSelection.selectedRowKeysMap[parentRowState.rowKey]) {
        result.push(parentRowState.rowKey)
        result = result.concat(loopParentChange(parentRowState, newSelected))
      }
    }

    return result
  }

  const onRadioChange = (e) => {
    const newSelected = !selected.value
    if (newSelected) {
      rowSelection.selectedRowKeys = [props.rowKey]
    } else {
      rowSelection.selectedRowKeys = []
    }
    rowSelection.onSelect(props.row, newSelected, rowSelection.selectedRowKeys, e)
  }

  const onCheckboxChange = (e) => {
    const newSelected = !selected.value

    const preSelectedRowKeys = rowSelection.selectedRowKeys.concat()

    if (props.group === 'header') {
      if (newSelected) {
        rowSelection.selectedRowKeys = [
          ...new Set(rowSelection.selectedRowKeys.concat(childrenRowKeys.value))
        ]
      } else {
        rowSelection.selectedRowKeys = []
      }

      rowSelection.onSelectAll(newSelected, preSelectedRowKeys)
    } else {
      let result = loopParentChange(currentRowState.value, newSelected)

      if (newSelected) {
        result = result
          .concat(rowSelection.selectedRowKeys)
          .concat(childrenRowKeys.value)
          .concat(currentRowState.value.rowKey)
        rowSelection.selectedRowKeys = [...new Set(result)]
      } else {
        result = result.concat(childrenRowKeys.value).concat(currentRowState.value.rowKey)
        const resultMap = result.reduce((t, n) => ((t[n] = 1), t), {})
        rowSelection.selectedRowKeys = rowSelection.selectedRowKeys.filter((v) => !resultMap[v])
      }

      rowSelection.onSelect(props.row, newSelected, preSelectedRowKeys, e)
    }
  }

  const handleChange = rowSelection.type === 'radio' ? onRadioChange : onCheckboxChange
</script>

<style lang="scss">
  @mixin disable-select {
    &.is-disabled {
      cursor: not-allowed;
      pointer-events: none;
      .p-selection-checkbox-inner {
        background: rgba(0, 0, 0, 0.04);
      }
      &.is-selected {
        .p-selection-checkbox-inner {
          background: rgba(0, 0, 0, 0.04);
          border-color: #d9d9d9;
          &::after {
            border-color: rgba(0, 0, 0, 0.25);
          }
        }
      }
      .p-selection-radio-inner {
        background-color: rgba(0, 0, 0, 0.04);
      }
      &.is-selected {
        .p-selection-radio-inner {
          background-color: rgba(0, 0, 0, 0.04);
          border-color: #d9d9d9;
          &::after {
            background-color: rgba(0, 0, 0, 0.25);
          }
        }
      }
    }
  }
  .p-selection-wrapper {
    cursor: pointer;
    &.p-selection-checkbox-wrapper {
      .p-selection-checkbox {
        cursor: pointer;
      }
      .p-selection-checkbox-inner {
        position: relative;
        top: 0;
        inset-inline-start: 0;
        display: block;
        width: 16px;
        height: 16px;
        direction: ltr;
        background-color: #ffffff;
        border: 1px solid #d9d9d9;
        border-radius: 4px;
        border-collapse: separate;
        transition: all 0.3s;
        &::after {
          box-sizing: border-box;
          position: absolute;
          top: 50%;
          inset-inline-start: 21.5%;
          display: table;
          width: 5.7142857142857135px;
          height: 9.142857142857142px;
          border: 2px solid #fff;
          border-top: 0;
          border-inline-start: 0;
          transform: rotate(45deg) scale(0) translate(-50%, -50%);
          opacity: 0;
          content: '';
          transition:
            all 0.1s cubic-bezier(0.71, -0.46, 0.88, 0.6),
            opacity 0.1s;
        }
      }
      @include disable-select;
      &.is-selected {
        .p-selection-checkbox-inner {
          background-color: var(--primary-color);
          border-color: var(--primary-color);
          &::after {
            opacity: 1;
            transform: rotate(45deg) scale(1) translate(-50%, -50%);
            transition: all 0.2s cubic-bezier(0.12, 0.4, 0.29, 1.46) 0.1s;
          }
        }
      }
      &.is-indeterminate {
        .p-selection-checkbox-inner {
          &::after {
            top: 50%;
            inset-inline-start: 50%;
            width: 8px;
            height: 8px;
            background-color: var(--primary-color);
            border: 0;
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
            content: '';
          }
        }
      }
    }

    &.p-selection-radio-wrapper {
      .p-selection-radio-inner {
        position: relative;
        top: 0;
        inset-inline-start: 0;
        display: block;
        width: 16px;
        height: 16px;
        direction: ltr;
        background-color: #ffffff;
        border: 1px solid #d9d9d9;
        border-radius: 50%;
        border-collapse: separate;
        transition: all 0.3s;
        &::after {
          box-sizing: border-box;
          position: absolute;
          inset-block-start: 50%;
          inset-inline-start: 50%;
          display: block;
          width: 16px;
          height: 16px;
          margin-block-start: -8px;
          margin-inline-start: -8px;
          background-color: #fff;
          border-block-start: 0;
          border-inline-start: 0;
          border-radius: 16px;
          transform: scale(0);
          opacity: 0;
          transition: all 0.3s cubic-bezier(0.78, 0.14, 0.15, 0.86);
          content: '';
        }
      }
      @include disable-select;
      &.is-selected {
        .p-selection-radio-inner {
          background-color: var(--primary-color);
          border-color: var(--primary-color);
          &::after {
            transform: scale(0.375);
            opacity: 1;
            transition: all 0.3s cubic-bezier(0.78, 0.14, 0.15, 0.86);
          }
        }
      }
    }
  }
</style>
