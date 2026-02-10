<template name="configfield">
  <a-modal v-model:open="open" width="50vw" :title="'字段配置'" @ok="saveFields">
    <!-- {{ newFields }} -->
    <a-row
      :gutter="10"
      :wrap="true"
      style="min-height: 50px"
      @mouseover="(event) => overCard('', headFields.length, headFields, 'left')"
    >
      <a-col :span="8" v-for="(i, k) in headFields" :key="i.dataIndex">
        <a-card
          size="small"
          @mouseover="(event) => overCard(i, k, headFields, 'left', event)"
          class="ant-card"
        >
          <a-row>
            <a-col :span="14">
              <HolderOutlined
                @dragend="dragCard(i, k, headFields)"
                @mousedown="grabIconClass = 'config-card-icon-dragging'"
                :draggable="true"
                :class="grabIconClass"
              />
              {{ i.title }}
            </a-col>
            <a-col style="text-align: right" :span="10">
              <EyeInvisibleOutlined v-if="i.hidden" @click="changeShow(i)" />
              <EyeOutlined v-if="!i.hidden" @click="changeShow(i)" />
            </a-col>
          </a-row>
        </a-card>
      </a-col>
    </a-row>
    <a-divider style="color: gray">以上为冻结表头字段</a-divider>
    <a-row
      :gutter="10"
      :wrap="true"
      style="min-height: 50px"
      @mouseover="(event) => overCard('', midFields.length, midFields, false)"
    >
      <a-col :span="8" v-for="(i, k) in midFields" :key="i.dataIndex">
        <a-card
          size="small"
          @mouseover="(event) => overCard(i, k, midFields, false, event)"
          class="ant-card"
        >
          <a-row>
            <a-col :span="14">
              <HolderOutlined
                @dragend="dragCard(i, k, midFields)"
                @mousedown="grabIconClass = 'config-card-icon-dragging'"
                :draggable="true"
                :class="grabIconClass"
              />
              {{ i.title }}
            </a-col>
            <a-col style="text-align: right" :span="10">
              <EyeInvisibleOutlined v-if="i.hidden" @click="changeShow(i)" />
              <EyeOutlined v-if="!i.hidden" @click="changeShow(i)" />
            </a-col>
          </a-row>
        </a-card>
      </a-col>
    </a-row>
    <a-divider style="color: gray">以下为冻结表尾字段</a-divider>
    <a-row
      :gutter="10"
      :wrap="true"
      style="min-height: 50px"
      @mouseover="(event) => overCard('', tailFields.length - 1, tailFields, 'right')"
    >
      <a-col :span="8" v-for="(i, k) in tailFields" :key="i.dataIndex">
        <a-card
          size="small"
          @mouseover="(event) => overCard(i, k, tailFields, 'right', event)"
          class="ant-card"
        >
          <a-row>
            <a-col :span="14">
              <HolderOutlined
                @dragend="dragCard(i, k, tailFields)"
                @mousedown="grabIconClass = 'config-card-icon-dragging'"
                :draggable="true"
                v-if="i.type !== 'operations'"
                :class="grabIconClass"
              />
              {{ i.title }}
            </a-col>
            <a-col style="text-align: right" :span="10">
              <EyeInvisibleOutlined v-if="i.hidden" @click="changeShow(i)" />
              <EyeOutlined v-if="!i.hidden" @click="changeShow(i)" />
            </a-col>
          </a-row>
        </a-card>
      </a-col>
    </a-row>
  </a-modal>
</template>

<script setup>
  import { onMounted, ref, watch, unref } from 'vue'
  import _ from 'lodash'
  import { EyeInvisibleOutlined, EyeOutlined, HolderOutlined } from '@ant-design/icons-vue'
  //   import 'vue-draggable-resizable/dist/VueDraggableResizable.css'
  const props = defineProps({
    fields: {
      type: Array,
      defualt: () => []
    }
  })
  const open = defineModel('open')
  const newFields = ref([])
  const headFields = ref([])
  const midFields = ref([])
  const tailFields = ref([])
  const grabIconClass = ref('config-card-icon-hover')

  const emit = defineEmits([])
  watch(props, (newVal) => {
    newFields.value = JSON.parse(JSON.stringify(newVal.fields))
    reloadFields()
  })

  const reloadFields = () => {
    headFields.value = newFields.value.filter((item) => {
      return item.fixed == true || item.fixed == 'left'
    })
    midFields.value = newFields.value.filter((item) => {
      return !item.fixed || item.fixed == undefined
    })
    tailFields.value = newFields.value.filter((item) => {
      return item.fixed == 'right'
    })
  }

  const changeShow = (i) => {
    if (!i.hidden) {
      i.hidden = true
    } else i.hidden = false
  }

  const sourceItem = ref({})
  const targetItem = ref('')
  const targetFather = ref([])
  const targetIndex = ref('')
  const targetFixed = ref(false)
  const dragCard = (i, k, father) => {
    console.log('dragCard', i)
    sourceItem.value = i
    setTimeout(() => {
      father.splice(k, 1)
      console.log('father', father)
      sourceItem.value.fixed = targetFixed.value
      targetFather.value.splice(targetIndex.value, 0, sourceItem.value)
    }, 100)
    grabIconClass.value = 'config-card-icon-hover'
  }

  const overCard = (i, k, father, fixed, event) => {
    targetItem.value = i
    targetFather.value = father
    targetIndex.value = k
    if (i.type == 'operations') targetIndex.value = k - 1
    targetFixed.value = fixed
    if (event) {
      event.stopPropagation()
    }
  }

  const saveFields = () => {
    const resFeilds = [
      ..._.cloneDeep(headFields.value),
      ..._.cloneDeep(midFields.value),
      ..._.cloneDeep(tailFields.value)
    ]
    emit('save', resFeilds)
  }

  onMounted(() => {
    // true和'left'表示开头，'right'表示结尾
    console.log('props.fields', props.fields)
    // props.fields.sort((a, b) => a.columnSortKey - b.columnSortKey)
  })
</script>

<style lang="less" scoped>
  .ant-card :deep(.ant-card-body) {
    padding: 5px;
  }
  :deep(.ant-col) {
    margin-top: 5px;
    margin-bottom: 5px;
  }
  .config-card-icon-hover {
      cursor: grab;
  }
  .config-card-icon-dragging {
    cursor: grabbing;
  }
</style>
