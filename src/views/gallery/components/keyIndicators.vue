<template>
  <a-card title="重点指标">
    <a-row>
      <a-col :span="8" class="box">
        <div class="statistic">
          <div class="icon">
            <img width="18px" :src="car_image" />
          </div>
          <div class="text-left">
            <span class="title">{{ data[2].dataType ?? '提车' }}</span>
            <a-statistic :value="data[2].amount ?? '--'">
              <template #suffix> <span class="unit">辆</span> </template>
            </a-statistic>
          </div>
        </div>
      </a-col>
      <a-col :span="8" class="box">
        <div class="statistic">
          <div class="icon">
            <img width="18px" :src="goldBullion_image" />
          </div>
          <div class="text-left">
            <span class="title">{{ data[1].dataType ?? '库存' }}</span>
            <a-statistic :value="data[1].amount ?? '--'">
              <template #suffix> <span class="unit">辆</span> </template>
            </a-statistic>
          </div>
        </div>
      </a-col>
      <a-col :span="8" class="box">
        <div class="statistic">
          <div class="icon">
            <img width="18px" :src="growthCurve_image" />
          </div>
          <div class="text-left">
            <span class="title">{{ data[3].dataType ?? '实销' }}</span>
            <a-statistic :value="data[3].amount ?? '--'">
              <template #suffix> <span class="unit">辆</span> </template>
            </a-statistic>
          </div>
        </div>
      </a-col>
    </a-row>
    <template #extra>
      <a-button type="link" @click="handleMore">更多</a-button>
    </template>
  </a-card>
</template>
<script setup name="galleryKeyIndicators">
  import { useUserInfo } from '@/stores/userInfo'
  import { getVehiclenum } from '@/api/gallery/gallery'
  import car_image from '@/assets/icons/car.svg'
  import goldBullion_image from '@/assets/icons/gold-bullion.svg'
  import growthCurve_image from '@/assets/icons/growth-curve.svg'

  const router = useRouter()
  const loading = ref(false)
  const data = reactive({
    1: {},
    2: {},
    3: {}
  })
  onMounted(async function () {
    loading.value = true
    try {
      const res = await getVehiclenum()
      data[1] = res.data?.filter((val) => val.dataType == '库存')[0] ?? {}
      data[2] = res.data?.filter((val) => val.dataType == '提车')[0] ?? {}
      data[3] = res.data?.filter((val) => val.dataType == '实销')[0] ?? {}
      //   console.log('data', res.data)
    } catch (err) {
      message.error(err.msg ?? err.message ?? err.error)
    }
    loading.value = false
  })
  const handleMore = () => {
    // 点击 埋点
    router.push('/digitalReportHall/marketingBillboards')
  }
</script>

<style scoped>
  .ant-card {
    margin-bottom: 10px;
  }
  .box {
    display: grid;
    place-items: center;
  }
  .title {
    color: #4e5969;
    font-size: 14px;
  }
  .unit {
    color: #86909c;
    font-size: 14px;
  }
  .statistic {
    display: inline-flex;
    width: 200px;
  }
  .icon {
    display: inline-flex;
    justify-content: center;
    width: 48px;
    height: 48px;
    margin-right: 20px;
    background-color: #f4f4f4;
    border-radius: 50%;
    user-select: none;
  }
  :deep(.ant-statistic) {
    color: #000;
    font-weight: bold;
  }
</style>
