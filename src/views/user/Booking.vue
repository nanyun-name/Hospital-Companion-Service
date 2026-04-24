<template>
  <div class="booking-page">
    <div class="container">
      <el-steps :active="currentStep" align-center class="booking-steps">
        <el-step title="选择服务" />
        <el-step title="填写信息" />
        <el-step title="确认订单" />
      </el-steps>

      <div class="booking-content">
        <div v-show="currentStep === 0" class="step-service">
          <h2>选择服务类型</h2>
          <div class="services-list">
            <div
              v-for="service in services"
              :key="service.id"
              class="service-item"
              :class="{ active: form.serviceId === service.id }"
              @click="form.serviceId = service.id"
            >
              <span class="service-icon">{{ service.icon }}</span>
              <div class="service-info">
                <h3>{{ service.name }}</h3>
                <p>{{ service.description }}</p>
              </div>
              <div class="service-price">
                <span>¥{{ service.price }}</span>
                <el-tag size="small">{{ service.duration }}</el-tag>
              </div>
            </div>
          </div>

          <h2 class="mt-30">选择陪诊师</h2>
          <div class="companions-list">
            <div
              v-for="companion in companions"
              :key="companion.id"
              class="companion-item"
              :class="{ active: form.companionId === companion.id, disabled: companion.status !== 'available' }"
              @click="companion.status === 'available' && (form.companionId = companion.id)"
            >
              <img :src="companion.avatar" :alt="companion.name" />
              <div class="companion-info">
                <h4>{{ companion.name }}</h4>
                <p>{{ companion.experience }}</p>
                <p class="hospital">{{ companion.hospital }}</p>
              </div>
              <div class="companion-status">
                <el-tag :type="companion.status === 'available' ? 'success' : 'warning'" size="small">
                  {{ companion.status === 'available' ? '可预约' : '忙碌中' }}
                </el-tag>
                <span class="rating">⭐ {{ companion.rating }}</span>
              </div>
            </div>
          </div>

          <div class="step-actions">
            <el-button type="primary" size="large" @click="nextStep" :disabled="!canNextStep">
              下一步
            </el-button>
          </div>
        </div>

        <div v-show="currentStep === 1" class="step-info">
          <h2>填写预约信息</h2>
          <el-form :model="form" label-width="100px" class="booking-form">
            <el-form-item label="就诊医院">
              <el-select v-model="form.hospitalId" placeholder="请选择医院" style="width: 100%">
                <el-option v-for="h in hospitals" :key="h.id" :label="h.name" :value="h.id" />
              </el-select>
            </el-form-item>

            <el-form-item label="就诊科室">
              <el-select v-model="form.department" placeholder="请选择科室" style="width: 100%">
                <el-option v-for="d in departments" :key="d" :label="d" :value="d" />
              </el-select>
            </el-form-item>

            <el-form-item label="就诊日期">
              <el-date-picker
                v-model="form.visitDate"
                type="date"
                placeholder="选择日期"
                style="width: 100%"
                :disabled-date="disabledDate"
              />
            </el-form-item>

            <el-form-item label="就诊时间">
              <el-time-picker
                v-model="form.visitTime"
                placeholder="选择时间"
                style="width: 100%"
                format="HH:mm"
              />
            </el-form-item>

            <el-form-item label="患者姓名">
              <el-input v-model="form.patientName" placeholder="请输入患者姓名" />
            </el-form-item>

            <el-form-item label="患者电话">
              <el-input v-model="form.patientPhone" placeholder="请输入患者联系电话" />
            </el-form-item>

            <el-form-item label="病情描述">
              <el-input
                v-model="form.remark"
                type="textarea"
                :rows="3"
                placeholder="请简要描述病情或特殊需求"
              />
            </el-form-item>
          </el-form>

          <div class="step-actions">
            <el-button size="large" @click="prevStep">上一步</el-button>
            <el-button type="primary" size="large" @click="nextStep">下一步</el-button>
          </div>
        </div>

        <div v-show="currentStep === 2" class="step-confirm">
          <h2>确认订单信息</h2>
          <el-card class="order-summary">
            <div class="summary-item">
              <span class="label">服务类型：</span>
              <span>{{ selectedService?.name }}</span>
            </div>
            <div class="summary-item">
              <span class="label">陪诊师：</span>
              <span>{{ selectedCompanion?.name }}</span>
            </div>
            <div class="summary-item">
              <span class="label">就诊医院：</span>
              <span>{{ selectedHospital?.name }}</span>
            </div>
            <div class="summary-item">
              <span class="label">就诊科室：</span>
              <span>{{ form.department }}</span>
            </div>
            <div class="summary-item">
              <span class="label">就诊时间：</span>
              <span>{{ formatDateTime }}</span>
            </div>
            <div class="summary-item">
              <span class="label">患者姓名：</span>
              <span>{{ form.patientName }}</span>
            </div>
            <div class="summary-item">
              <span class="label">患者电话：</span>
              <span>{{ form.patientPhone }}</span>
            </div>
            <div class="summary-item">
              <span class="label">病情描述：</span>
              <span>{{ form.remark || '无' }}</span>
            </div>
            <el-divider />
            <div class="summary-item total">
              <span class="label">订单金额：</span>
              <span class="price">¥{{ selectedService?.price }}</span>
            </div>
          </el-card>

          <div class="step-actions">
            <el-button size="large" @click="prevStep">上一步</el-button>
            <el-button type="primary" size="large" :loading="loading" @click="submitOrder">确认下单</el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { serviceApi, companionApi, hospitalApi, orderApi } from '@/services/api'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const currentStep = ref(0)
const services = ref([])
const companions = ref([])
const hospitals = ref([])
const loading = ref(false)

const departments = [
  '内科', '外科', '儿科', '妇产科', '骨科', '眼科', '耳鼻喉科', '口腔科',
  '皮肤科', '神经内科', '心血管内科', '呼吸内科', '消化内科'
]

const form = ref({
  serviceId: 1,
  companionId: null,
  hospitalId: null,
  department: '',
  visitDate: '',
  visitTime: '',
  patientName: '',
  patientPhone: '',
  remark: ''
})

const selectedService = computed(() => services.value.find(s => s.id === form.value.serviceId))
const selectedCompanion = computed(() => companions.value.find(c => c.id === form.value.companionId))
const selectedHospital = computed(() => hospitals.value.find(h => h.id === form.value.hospitalId))

const formatDateTime = computed(() => {
  if (!form.value.visitDate || !form.value.visitTime) return ''
  const date = new Date(form.value.visitDate)
  const time = new Date(form.value.visitTime)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(time.getHours()).padStart(2, '0')}:${String(time.getMinutes()).padStart(2, '0')}`
})

const canNextStep = computed(() => {
  if (currentStep.value === 0) {
    return form.value.serviceId && form.value.companionId
  }
  if (currentStep.value === 1) {
    return form.value.hospitalId && form.value.department && form.value.visitDate && form.value.patientName && form.value.patientPhone
  }
  return true
})

const disabledDate = (date) => {
  return date < new Date()
}

const nextStep = () => {
  if (currentStep.value < 2) {
    currentStep.value++
  }
}

const prevStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--
  }
}

const loadData = async () => {
  try {
    const [servicesRes, companionsRes, hospitalsRes] = await Promise.all([
      serviceApi.list(),
      companionApi.list(),
      hospitalApi.list()
    ])
    services.value = servicesRes.data?.list || servicesRes.data || []
    companions.value = companionsRes.data?.list || companionsRes.data || []
    hospitals.value = hospitalsRes.data?.list || hospitalsRes.data || []
  } catch (error) {
    console.error('Load data error:', error)
    ElMessage.error('加载数据失败')
  }
}

const submitOrder = async () => {
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }

  loading.value = true
  try {
    const formatDate = (date) => {
      const d = new Date(date)
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    }
    const formatTime = (time) => {
      const t = new Date(time)
      return `${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}`
    }

    const res = await orderApi.create({
      user_id: userStore.userInfo.id,
      hospital_id: form.value.hospitalId,
      service_id: form.value.serviceId,
      companion_id: form.value.companionId,
      patient_name: form.value.patientName,
      patient_phone: form.value.patientPhone,
      patient_gender: '男',
      patient_age: 30,
      disease_description: form.value.remark,
      appointment_date: formatDate(form.value.visitDate),
      appointment_time: formatTime(form.value.visitTime),
      remark: form.value.remark
    })

    if (res.success) {
      ElMessage.success('订单提交成功！')
      router.push('/orders')
    } else {
      ElMessage.error(res.message || '订单提交失败')
    }
  } catch (error) {
    console.error('Submit order error:', error)
    ElMessage.error(error.response?.data?.message || '订单提交失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadData()
  if (route.params.companionId) {
    form.value.companionId = parseInt(route.params.companionId)
  }
  if (route.query.serviceId) {
    form.value.serviceId = parseInt(route.query.serviceId)
  }
  if (route.query.hospitalId) {
    form.value.hospitalId = parseInt(route.query.hospitalId)
  }
})
</script>

<style lang="scss" scoped>
.booking-page {
  padding: 30px 0;
  background: #f5f5f5;
  min-height: calc(100vh - 120px);

  .container {
    max-width: 900px;
    margin: 0 auto;
    padding: 0 20px;
  }

  .booking-steps {
    background: #fff;
    padding: 30px;
    border-radius: 12px;
    margin-bottom: 30px;
  }

  .booking-content {
    background: #fff;
    border-radius: 12px;
    padding: 30px;

    h2 {
      font-size: 18px;
      color: #333;
      margin-bottom: 20px;

      &.mt-30 {
        margin-top: 30px;
      }
    }

    .services-list {
      .service-item {
        display: flex;
        align-items: center;
        padding: 20px;
        border: 2px solid #eee;
        border-radius: 12px;
        margin-bottom: 15px;
        cursor: pointer;
        transition: all 0.3s;

        &.active {
          border-color: #667eea;
          background: #f5f7fa;
        }

        .service-icon {
          font-size: 40px;
          margin-right: 20px;
        }

        .service-info {
          flex: 1;

          h3 {
            font-size: 16px;
            color: #333;
            margin-bottom: 5px;
          }

          p {
            font-size: 13px;
            color: #999;
          }
        }

        .service-price {
          text-align: right;

          span {
            display: block;
            font-size: 20px;
            color: #f56c6c;
            font-weight: 600;
            margin-bottom: 5px;
          }
        }
      }
    }

    .companions-list {
      .companion-item {
        display: flex;
        align-items: center;
        padding: 15px;
        border: 1px solid #eee;
        border-radius: 10px;
        margin-bottom: 10px;
        cursor: pointer;
        transition: all 0.3s;

        &.active {
          border-color: #667eea;
          background: #f5f7fa;
        }

        &.disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        img {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          object-fit: cover;
          margin-right: 15px;
        }

        .companion-info {
          flex: 1;

          h4 {
            font-size: 16px;
            color: #333;
            margin-bottom: 5px;
          }

          p {
            font-size: 13px;
            color: #999;
          }

          .hospital {
            font-size: 12px;
            color: #667eea;
          }
        }

        .companion-status {
          text-align: right;

          .rating {
            display: block;
            margin-top: 8px;
            color: #f56c6c;
          }
        }
      }
    }

    .booking-form {
      max-width: 600px;
    }

    .order-summary {
      max-width: 600px;

      .summary-item {
        display: flex;
        padding: 12px 0;
        font-size: 14px;

        .label {
          color: #999;
          width: 100px;
        }

        &.total {
          .label {
            color: #333;
            font-weight: 600;
          }

          .price {
            font-size: 24px;
            color: #f56c6c;
            font-weight: 600;
          }
        }
      }
    }

    .step-actions {
      display: flex;
      justify-content: center;
      gap: 20px;
      margin-top: 40px;
      padding-top: 30px;
      border-top: 1px solid #eee;
    }
  }
}
</style>