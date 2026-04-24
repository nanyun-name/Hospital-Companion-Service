<template>
  <div class="order-detail-page">
    <div class="container">
      <el-button @click="$router.back()" class="back-btn">
        &lt; 返回
      </el-button>

      <el-card class="order-card">
        <template #header>
          <div class="card-header">
            <span>订单详情</span>
            <span class="order-status" :class="order.status">{{ order.statusText }}</span>
          </div>
        </template>

        <div class="order-info">
          <div class="info-section">
            <h3>订单信息</h3>
            <div class="info-grid">
              <div class="info-item">
                <span class="label">订单编号</span>
                <span class="value">{{ order.id }}</span>
              </div>
              <div class="info-item">
                <span class="label">下单时间</span>
                <span class="value">{{ order.createTime }}</span>
              </div>
              <div class="info-item">
                <span class="label">服务类型</span>
                <span class="value">{{ order.serviceName }}</span>
              </div>
            </div>
          </div>

          <el-divider />

          <div class="info-section">
            <h3>陪诊信息</h3>
            <div class="info-grid">
              <div class="info-item">
                <span class="label">陪诊师</span>
                <span class="value">{{ order.companion }}</span>
              </div>
              <div class="info-item">
                <span class="label">就诊医院</span>
                <span class="value">{{ order.hospital }}</span>
              </div>
              <div class="info-item">
                <span class="label">就诊时间</span>
                <span class="value">{{ order.visitTime }}</span>
              </div>
            </div>
          </div>

          <el-divider />

          <div class="info-section">
            <h3>患者信息</h3>
            <div class="info-grid">
              <div class="info-item">
                <span class="label">患者姓名</span>
                <span class="value">{{ order.patientName }}</span>
              </div>
              <div class="info-item">
                <span class="label">联系电话</span>
                <span class="value">{{ order.patientPhone }}</span>
              </div>
            </div>
          </div>

          <el-divider />

          <div class="info-section">
            <h3>费用信息</h3>
            <div class="info-grid">
              <div class="info-item">
                <span class="label">服务费用</span>
                <span class="value price">¥{{ order.amount }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="order-actions">
          <el-button v-if="order.status === 'pending'" type="primary" size="large" @click="goToPay">
            立即支付
          </el-button>
          <el-button v-if="order.status === 'pending'" size="large" @click="handleCancel">
            取消订单
          </el-button>
          <el-button v-if="order.status === 'completed'" type="success" size="large" @click="handleRate">
            评价服务
          </el-button>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { orderApi } from '@/services/api'

const router = useRouter()
const route = useRoute()
const order = ref({})
const loading = ref(false)

const formatBeijingTime = (dateStr) => {
  if (!dateStr) return '-'
  try {
    const date = new Date(dateStr)
    const options = {
      timeZone: 'Asia/Shanghai',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }
    return new Intl.DateTimeFormat('zh-CN', options).format(date).replace(/\//g, '-')
  } catch (error) {
    console.error('Time formatting error:', error)
    return dateStr
  }
}

const getStatusText = (status) => {
  const map = {
    pending: '待支付',
    paid: '已支付',
    confirmed: '已确认',
    'in service': '服务中',
    service: '服务中',
    in_service: '服务中',
    completed: '已完成',
    cancelled: '已取消'
  }
  return map[status] || status
}

const loadOrderDetail = async () => {
  loading.value = true
  try {
    const id = route.params.id
    const res = await orderApi.detail(id)
    if (res.success) {
      const o = res.data
      order.value = {
        id: o.order_no,
        orderId: o.id,
        serviceName: o.service_name || '服务',
        companion: o.companion_name || '未分配',
        hospital: o.hospital_name || '医院',
        visitTime: o.appointment_date ? `${o.appointment_date} ${o.appointment_time || ''}` : '-',
        patientName: o.patient_name,
        patientPhone: o.patient_phone,
        amount: o.total_price || 0,
        status: o.order_status,
        statusText: getStatusText(o.order_status),
        createTime: formatBeijingTime(o.create_time)
      }
    }
  } catch (error) {
    console.error('Load order detail error:', error)
    ElMessage.error('加载订单详情失败')
  } finally {
    loading.value = false
  }
}

const goToPay = () => {
  router.push(`/payment/${order.value.orderId}`)
}

const handleCancel = () => {
  ElMessageBox.confirm('确定要取消该订单吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await orderApi.updateStatus(order.value.orderId, { status: 'cancelled' })
      order.value.status = 'cancelled'
      order.value.statusText = '已取消'
      ElMessage.success('订单已取消')
    } catch (error) {
      ElMessage.error('取消失败')
    }
  }).catch(() => {})
}

const handleRate = () => {
  ElMessage.success('感谢您的评价！')
}

onMounted(() => {
  loadOrderDetail()
})
</script>

<style lang="scss" scoped>
.order-detail-page {
  padding: 30px 0;
  background: #f5f5f5;
  min-height: calc(100vh - 120px);

  .container {
    max-width: 800px;
    margin: 0 auto;
    padding: 0 20px;
  }

  .back-btn {
    margin-bottom: 20px;
  }

  .order-card {
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .order-status {
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 12px;

        &.pending {
          background: #fef0f0;
          color: #f56c6c;
        }

        &.paid {
          background: #f0f9ff;
          color: #409eff;
        }

        &.completed {
          background: #f0fdf4;
          color: #67c23a;
        }
      }
    }

    .order-info {
      .info-section {
        h3 {
          font-size: 16px;
          color: #333;
          margin-bottom: 15px;
        }

        .info-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;

          .info-item {
            .label {
              display: block;
              font-size: 13px;
              color: #999;
              margin-bottom: 5px;
            }

            .value {
              font-size: 14px;
              color: #333;

              &.price {
                font-size: 20px;
                color: #f56c6c;
                font-weight: 600;
              }
            }
          }
        }
      }
    }

    .order-actions {
      display: flex;
      justify-content: center;
      gap: 20px;
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid #eee;
    }
  }
}
</style>