<template>
  <div class="payment-page">
    <div class="container">
      <el-card class="payment-card">
        <template #header>
          <div class="card-header">
            <h2>订单支付</h2>
          </div>
        </template>

        <div class="order-summary">
          <div class="summary-item">
            <span class="label">订单编号</span>
            <span class="value">{{ order.id }}</span>
          </div>
          <div class="summary-item">
            <span class="label">服务项目</span>
            <span class="value">{{ order.serviceName }}</span>
          </div>
          <div class="summary-item">
            <span class="label">陪诊师</span>
            <span class="value">{{ order.companion }}</span>
          </div>
          <div class="summary-item">
            <span class="label">就诊医院</span>
            <span class="value">{{ order.hospital }}</span>
          </div>
          <div class="summary-item">
            <span class="label">就诊时间</span>
            <span class="value">{{ order.visitTime }}</span>
          </div>
        </div>

        <el-divider />

        <div class="payment-amount">
          <span class="label">支付金额</span>
          <span class="amount">¥{{ order.amount }}</span>
        </div>

        <div class="payment-methods">
          <h3>选择支付方式</h3>
          <div class="methods-list">
            <div
              class="method-item"
              :class="{ active: paymentMethod === 'wechat' }"
              @click="paymentMethod = 'wechat'"
            >
              <span class="method-icon">💳</span>
              <span class="method-name">微信支付</span>
            </div>
            <div
              class="method-item"
              :class="{ active: paymentMethod === 'alipay' }"
              @click="paymentMethod = 'alipay'"
            >
              <span class="method-icon">💰</span>
              <span class="method-name">支付宝</span>
            </div>
          </div>
        </div>

        <div class="payment-actions">
          <el-button type="primary" size="large" @click="handlePay" :loading="paying">
            确认支付 ¥{{ order.amount }}
          </el-button>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { orderApi } from '@/services/api'

const router = useRouter()
const route = useRoute()
const paymentMethod = ref('wechat')
const paying = ref(false)
const loading = ref(false)
const order = ref({})

const loadOrder = async () => {
  loading.value = true
  try {
    const id = route.params.orderId
    const res = await orderApi.detail(id)
    if (res.success) {
      const o = res.data
      order.value = {
        id: o.id,
        order_no: o.order_no,
        serviceName: o.service_name,
        companion: o.companion_name,
        hospital: o.hospital_name,
        visitTime: `${o.appointment_date} ${o.appointment_time}`,
        amount: o.total_price,
        status: o.order_status
      }
    }
  } catch (error) {
    console.error('Load order error:', error)
    ElMessage.error('加载订单失败')
  } finally {
    loading.value = false
  }
}

const handlePay = async () => {
  paying.value = true
  try {
    const res = await orderApi.pay(route.params.orderId)
    if (res.success) {
      ElMessage.success('支付成功！')
      router.push(`/order/${order.value.id}`)
    } else {
      ElMessage.error(res.message || '支付失败')
    }
  } catch (error) {
    console.error('Pay error:', error)
    ElMessage.error(error.response?.data?.message || '支付失败')
  } finally {
    paying.value = false
  }
}

onMounted(() => {
  loadOrder()
})
</script>

<style lang="scss" scoped>
.payment-page {
  padding: 50px 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: calc(100vh - 120px);

  .container {
    max-width: 500px;
    margin: 0 auto;
    padding: 0 20px;
  }

  .payment-card {
    border-radius: 16px;

    .card-header {
      h2 {
        font-size: 20px;
        color: #333;
        text-align: center;
      }
    }

    .order-summary {
      .summary-item {
        display: flex;
        justify-content: space-between;
        padding: 12px 0;
        font-size: 14px;

        .label {
          color: #999;
        }

        .value {
          color: #333;
        }
      }
    }

    .payment-amount {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 0;

      .label {
        font-size: 16px;
        color: #333;
      }

      .amount {
        font-size: 32px;
        color: #f56c6c;
        font-weight: 600;
      }
    }

    .payment-methods {
      h3 {
        font-size: 16px;
        color: #333;
        margin-bottom: 20px;
      }

      .methods-list {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;

        .method-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 20px;
          border: 2px solid #eee;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s;

          &.active {
            border-color: #667eea;
            background: #f5f7fa;
          }

          .method-icon {
            font-size: 30px;
          }

          .method-name {
            font-size: 15px;
            color: #333;
          }
        }
      }
    }

    .payment-actions {
      margin-top: 30px;

      .el-button {
        width: 100%;
        height: 50px;
        font-size: 16px;
      }
    }
  }
}
</style>