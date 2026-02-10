<template>
  <div class="tooltip-container" v-show="state.open">
    <div
      class="ant-tooltip ant-tooltip-placement-top"
      :style="{
        left: `${position.left}px`,
        top: `${position.top}px`,
        position: 'absolute',
        transform: 'translate(-50%, -100%)'
      }"
    >
      <div class="ant-tooltip-content" :style="{ left: `${position.subLeft}px` }">
        <div class="ant-tooltip-arrow">
          <span class="ant-tooltip-arrow-content"></span>
        </div>
        <div class="ant-tooltip-inner" role="tooltip">
          <span data-v-7e21da8b="" v-for="(text, i) in textList" :key="i">{{ text }}<br v-if="i !== textList.length - 1"></span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, reactive, onMounted, computed } from 'vue'

  const state = reactive({
    text: null,
    target: null,
    open: false
  })

  // 应对多行文字
  const textList = computed(() => {
    const text = state.text
    if (text) {
      return text.split('\n')
    }
    return []
  })

  const position = reactive({
    top: 0,
    left: 0,
    subLeft: 0
  })

  const calcPostions = () => {
    const target = state.target
    if (target) {
      const rect = target.getBoundingClientRect()
      position.top = rect.top
      position.left = rect.left
      position.subLeft = rect.width / 2
    }
  }

  const show = (data) => {
    state.text = data.text
    state.target = data.target
    state.open = true
    calcPostions()
  }

  const hide = () => {
    state.open = false
  }

  defineExpose({
    show,
    hide,
    isOpen() {
      return state.open
    }
  })
</script>

<style lang="scss">
  .tooltip-container {
    position: fixed;
    left: 0;
    top: 0;
    z-index: 2000 !important;
    [class^='ant-tooltip'],
    [class*=' ant-tooltip'] {
      font-family:
        -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans',
        sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji';
      font-size: 14px;
      box-sizing: border-box;
    }
    [class^='ant-tooltip']::before,
    [class*=' ant-tooltip']::before,
    [class^='ant-tooltip']::after,
    [class*=' ant-tooltip']::after {
      box-sizing: border-box;
    }
    [class^='ant-tooltip'] [class^='ant-tooltip'],
    [class*=' ant-tooltip'] [class^='ant-tooltip'],
    [class^='ant-tooltip'] [class*=' ant-tooltip'],
    [class*=' ant-tooltip'] [class*=' ant-tooltip'] {
      box-sizing: border-box;
    }
    [class^='ant-tooltip'] [class^='ant-tooltip']::before,
    [class*=' ant-tooltip'] [class^='ant-tooltip']::before,
    [class^='ant-tooltip'] [class*=' ant-tooltip']::before,
    [class*=' ant-tooltip'] [class*=' ant-tooltip']::before,
    [class^='ant-tooltip'] [class^='ant-tooltip']::after,
    [class*=' ant-tooltip'] [class^='ant-tooltip']::after,
    [class^='ant-tooltip'] [class*=' ant-tooltip']::after,
    [class*=' ant-tooltip'] [class*=' ant-tooltip']::after {
      box-sizing: border-box;
    }
    .ant-tooltip {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      color: rgba(0, 0, 0, 0.88);
      font-size: 14px;
      line-height: 1.5714285714285714;
      list-style: none;
      font-family:
        -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans',
        sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji';
      position: absolute;
      z-index: 1070;
      display: block;
      max-width: 400px;
      visibility: visible;
      --antd-arrow-background-color: rgba(0, 0, 0, 0.85);
    }
    .ant-tooltip {
      width: max-content;
      width: intrinsic;
    }
    .ant-tooltip-hidden {
      display: none;
    }
    .ant-tooltip .ant-tooltip-inner {
      min-width: 32px;
      min-height: 32px;
      padding: 4px 8px;
      color: #fff;
      text-align: start;
      text-decoration: none;
      word-wrap: break-word;
      background-color: rgba(0, 0, 0, 0.85);
      border-radius: 2px !important;
      box-shadow:
        0 6px 16px 0 rgba(0, 0, 0, 0.08),
        0 3px 6px -4px rgba(0, 0, 0, 0.12),
        0 9px 28px 8px rgba(0, 0, 0, 0.05);
      display: -webkit-box;          /* 启用弹性盒模型（旧语法） */
      -webkit-line-clamp: 10;        /* 限制显示行数（此处为3行） */
      -webkit-box-orient: vertical; /* 设置垂直方向排列 */
      overflow: hidden;             /* 隐藏超出部分 */
      text-overflow: ellipsis;      /* 超出时显示省略号 */
      white-space: normal;          /* 允许换行（需覆盖span的默认inline行为） */
    }

    .ant-tooltip .ant-tooltip-content {
      position: relative;
      left: 50%;
    }

    .ant-tooltip .ant-tooltip-arrow {
      position: absolute;
      z-index: 1;
      display: block;
      pointer-events: none;
      width: 16px;
      height: 16px;
      overflow: hidden;
    }
    .ant-tooltip .ant-tooltip-arrow::after {
      content: '';
      position: absolute;
      width: 8.970562748477143px;
      height: 8.970562748477143px;
      bottom: 0;
      inset-inline: 0;
      margin: auto;
      border-radius: 0 0 2px 0;
      transform: translateY(50%) rotate(-135deg);
      box-shadow: 3px 3px 7px rgba(0, 0, 0, 0.1);
      z-index: 0;
      background: transparent;
    }
    .ant-tooltip .ant-tooltip-arrow::before {
      position: absolute;
      bottom: 0;
      inset-inline-start: 0;
      width: 16px;
      height: 8px;
      background: var(--antd-arrow-background-color);
      clip-path: polygon(
        1.6568542494923806px 100%,
        50% 1.6568542494923806px,
        14.34314575050762px 100%,
        1.6568542494923806px 100%
      );
      clip-path: path(
        'M 0 8 A 4 4 0 0 0 2.82842712474619 6.82842712474619 L 6.585786437626905 3.0710678118654755 A 2 2 0 0 1 9.414213562373096 3.0710678118654755 L 13.17157287525381 6.82842712474619 A 4 4 0 0 0 16 8 Z'
      );
      content: '';
    }
    .ant-tooltip .ant-tooltip-arrow:before {
      background: var(--antd-arrow-background-color);
    }
    .ant-tooltip-placement-top .ant-tooltip-arrow,
    .ant-tooltip-placement-topLeft .ant-tooltip-arrow,
    .ant-tooltip-placement-topRight .ant-tooltip-arrow {
      bottom: 0;
      transform: translateY(100%) rotate(180deg);
    }
    .ant-tooltip-placement-top .ant-tooltip-arrow {
      left: 50%;
      transform: translateX(-50%) translateY(100%) rotate(180deg);
    }
  }
</style>
