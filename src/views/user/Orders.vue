<template>
  <div class="orders-page">
    <div class="page-header">
      <div class="container">
        <h1>我的订单</h1>
        <p>查看和管理您的陪诊订单</p>
      </div>
    </div>

    <div class="container">
      <el-tabs v-model="activeTab" @tab-change="handleTabChange">
        <el-tab-pane label="全部订单" name="all" />
        <el-tab-pane label="待支付" name="pending" />
        <el-tab-pane label="已支付" name="paid" />
        <el-tab-pane label="已完成" name="completed" />
        <el-tab-pane label="已取消" name="cancelled" />
      </el-tabs>

      <div class="orders-list">
        <div v-for="order in filteredOrders" :key="order.id" class="order-card" @click="goToDetail(order)">
          <div class="order-header">
            <span class="order-id">订单号：{{ order.order_no }}</span>
            <span class="order-status" :class="order.status">{{ order.statusText }}</span>
          </div>
          <div class="order-body">
            <div class="service-info">
              <span class="service-icon">{{ order.serviceIcon }}</span>
              <div class="service-detail">
                <h3>{{ order.serviceName }}</h3>
                <p>{{ order.hospital }} | {{ order.companion }}</p>
              </div>
            </div>
            <div class="order-info">
              <div class="info-item">
                <span class="label">就诊时间：</span>
                <span>{{ order.visitTime }}</span>
              </div>
              <div class="info-item">
                <span class="label">患者信息：</span>
                <span>{{ order.patientName }} {{ order.patientPhone }}</span>
              </div>
              <div class="info-item">
                <span class="label">下单时间：</span>
                <span>{{ order.createTime }}</span>
              </div>
            </div>
          </div>
          <div class="order-footer">
            <div class="order-amount">
              <span class="amount-label">订单金额</span>
              <span class="amount-value">¥{{ order.amount }}</span>
            </div>
            <div class="order-actions">
              <el-button v-if="order.status === 'pending'" type="primary" size="small" @click.stop="goToPay(order)">
                立即支付
              </el-button>
              <el-button v-if="order.status === 'pending'" size="small" @click.stop="handleCancel(order)">
                取消订单
              </el-button>
              <el-button size="small" @click.stop="goToDetail(order)">查看详情</el-button>
            </div>
          </div>
        </div>

        <el-empty v-if="filteredOrders.length === 0" description="暂无订单数据" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { orderApi } from '@/services/api'

const router = useRouter()
const userStore = useUserStore()
const activeTab = ref('all')
const orders = ref([])
const loading = ref(false)

const formatBeijingTime = (dateStr) => {
  if (!dateStr) return '-'
  try {
    const date = new Date(dateStr)
    // 使用Intl.DateTimeFormat来正确转换为北京时间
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

const filteredOrders = computed(() => {
  return orders.value.map(order => ({
    id: order.id,
    order_no: order.order_no,
    serviceName: order.service_name,
    serviceIcon: '🏥',
    hospital: order.hospital_name,
    companion: order.companion_name,
    visitTime: `${order.appointment_date} ${order.appointment_time}`,
    patientName: order.patient_name,
    patientPhone: order.patient_phone,
    amount: order.total_price,
    status: order.order_status,
    statusText: getStatusText(order.order_status),
    createTime: formatBeijingTime(order.create_time)
  })).filter(order => {
    if (activeTab.value === 'all') return true
    return order.status === activeTab.value
  })
})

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

const loadOrders = async () => {
  if (!userStore.isLoggedIn) return
  loading.value = true
  try {
    const res = await orderApi.list({ user_id: userStore.userInfo.id })
    if (res.success) {
      orders.value = res.data?.list || res.data || []
    }
  } catch (error) {
    console.error('Load orders error:', error)
    ElMessage.error('加载订单失败')
  } finally {
    loading.value = false
  }
}

const handleTabChange = () => {
}

const goToDetail = (order) => {
  router.push(`/order/${order.id}`)
}

const goToPay = (order) => {
  router.push(`/payment/${order.id}`)
}

const handleCancel = (order) => {
  ElMessageBox.confirm('确定要取消该订单吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('订单已取消')
    loadOrders()
  }).catch(() => {})
}

onMounted(() => {
  loadOrders()
})
</script>

<style lang="scss" scoped>
.orders-page {
  .page-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 40px 0;
    color: #fff;

    h1 {
      font-size: 28px;
      margin-bottom: 8px;
    }

    p {
      font-size: 14px;
      opacity: 0.9;
    }
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 30px 20px;
  }

  .orders-list {
    margin-top: 20px;
  }

  .order-card {
    background: #fff;
    border-radius: 12px;
    padding: 20px;
    margin-bottom: 15px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    cursor: pointer;
    transition: all 0.3s;

    &:hover {
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
    }

    .order-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 15px;
      border-bottom: 1px solid #eee;
      margin-bottom: 15px;

      .order-id {
        font-size: 13px;
        color: #999;
      }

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

        &.cancelled {
          background: #f5f5f5;
          color: #999;
        }
      }
    }

    .order-body {
      display: flex;
      gap: 30px;
      margin-bottom: 15px;

      .service-info {
        display: flex;
        align-items: center;
        gap: 15px;
        flex: 1;

        .service-icon {
          font-size: 40px;
        }

        .service-detail {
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
      }

      .order-info {
        flex: 1;

        .info-item {
          padding: 6px 0;
          font-size: 13px;

          .label {
            color: #999;
          }

          span:last-child {
            color: #666;
          }
        }
      }
    }

    .order-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 15px;
      border-top: 1px solid #eee;

      .order-amount {
        .amount-label {
          font-size: 13px;
          color: #999;
          margin-right: 10px;
        }

        .amount-value {
          font-size: 20px;
          color: #f56c6c;
          font-weight: 600;
        }
      }

      .order-actions {
        display: flex;
        gap: 10px;
      }
    }
  }
}
</style>