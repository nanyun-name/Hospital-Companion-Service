<template>
  <div class="admin-orders-page">
    <div class="page-header">
      <h1>订单管理</h1>
    </div>

    <el-card>
      <div class="filter-bar">
        <el-input v-model="searchKeyword" placeholder="搜索订单号/用户/陪诊师" style="width: 250px" />
        <el-select v-model="statusFilter" placeholder="订单状态" style="width: 150px">
          <el-option label="全部" value="" />
          <el-option label="待支付" value="pending" />
          <el-option label="已支付" value="paid" />
          <el-option label="服务中" value="service" />
          <el-option label="已完成" value="completed" />
          <el-option label="已取消" value="cancelled" />
        </el-select>
        <el-date-picker v-model="dateRange" type="daterange" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" style="width: 250px" />
      </div>

      <el-table :data="filteredOrders" v-loading="loading" style="width: 100%; margin-top: 20px">
        <el-table-column prop="id" label="订单号" width="160" />
        <el-table-column prop="serviceName" label="服务类型" width="100" />
        <el-table-column prop="userName" label="用户" width="80" />
        <el-table-column prop="companionName" label="陪诊师" width="80" />
        <el-table-column prop="hospital" label="医院" width="150" />
        <el-table-column prop="visitTime" label="就诊时间" width="160" />
        <el-table-column prop="amount" label="金额" width="80">
          <template #default="{ row }">
            <span style="color: #f56c6c; font-weight: 600">¥{{ row.amount }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small">{{ row.statusText }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="下单时间" width="160" />
        <el-table-column label="操作" fixed="right" width="220">
          <template #default="{ row }">
            <div class="action-buttons">
              <el-button size="small" type="primary" text @click="viewDetail(row)">查看</el-button>
              <el-button v-if="row.status === 'paid'" size="small" type="success" text @click="handleAssign(row)">分配</el-button>
              <el-button v-if="row.status === 'service'" size="small" type="warning" text @click="handleComplete(row)">完成</el-button>
              <el-button v-if="['pending', 'paid'].includes(row.status)" size="small" type="danger" text @click="handleCancel(row)">取消</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :total="total"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        style="margin-top: 20px; text-align: right"
      />
    </el-card>

    <el-dialog v-model="detailVisible" title="订单详情" width="600px">
      <div v-if="currentOrder" class="order-detail">
        <div class="detail-section">
          <h4>订单信息</h4>
          <div class="detail-grid">
            <div class="detail-item"><span class="label">订单号：</span>{{ currentOrder.id }}</div>
            <div class="detail-item"><span class="label">服务类型：</span>{{ currentOrder.serviceName }}</div>
            <div class="detail-item"><span class="label">订单金额：</span>¥{{ currentOrder.amount }}</div>
            <div class="detail-item"><span class="label">下单时间：</span>{{ currentOrder.createTime }}</div>
          </div>
        </div>
        <div class="detail-section">
          <h4>用户信息</h4>
          <div class="detail-grid">
            <div class="detail-item"><span class="label">用户姓名：</span>{{ currentOrder.userName }}</div>
            <div class="detail-item"><span class="label">联系电话：</span>{{ currentOrder.userPhone }}</div>
          </div>
        </div>
        <div class="detail-section">
          <h4>陪诊信息</h4>
          <div class="detail-grid">
            <div class="detail-item"><span class="label">陪诊师：</span>{{ currentOrder.companionName }}</div>
            <div class="detail-item"><span class="label">就诊医院：</span>{{ currentOrder.hospital }}</div>
            <div class="detail-item"><span class="label">就诊科室：</span>{{ currentOrder.department }}</div>
            <div class="detail-item"><span class="label">就诊时间：</span>{{ currentOrder.visitTime }}</div>
          </div>
        </div>
        <div class="detail-section">
          <h4>患者信息</h4>
          <div class="detail-grid">
            <div class="detail-item"><span class="label">患者姓名：</span>{{ currentOrder.patientName }}</div>
            <div class="detail-item"><span class="label">患者电话：</span>{{ currentOrder.patientPhone }}</div>
            <div class="detail-item" style="grid-column: 1 / -1"><span class="label">病情描述：</span>{{ currentOrder.remark || '无' }}</div>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { orderApi } from '@/services/api'

const searchKeyword = ref('')
const statusFilter = ref('')
const dateRange = ref([])
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const loading = ref(false)
const detailVisible = ref(false)
const currentOrder = ref(null)
const orders = ref([])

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

const getStatusType = (status) => {
  const types = {
    pending: 'warning',
    paid: 'primary',
    confirmed: 'primary',
    'in service': 'success',
    service: 'success',
    in_service: 'success',
    completed: 'info',
    cancelled: 'info'
  }
  return types[status] || ''
}

const loadOrders = async () => {
  loading.value = true
  try {
    const res = await orderApi.list({
      page: currentPage.value,
      pageSize: pageSize.value,
      status: statusFilter.value
    })
    
    if (res.success) {
      const rawOrders = res.data?.list || res.data || []
      orders.value = rawOrders.map(order => ({
        id: order.order_no,
        orderNo: order.order_no,
        orderId: order.id,
        serviceName: order.service_name || '服务',
        userName: order.user_name || '用户' + order.user_id,
        companionName: order.companion_name || '未分配',
        hospital: order.hospital_name || '医院',
        visitTime: order.appointment_date ? `${order.appointment_date} ${order.appointment_time || ''}` : '-',
        amount: order.total_price || 0,
        status: order.order_status,
        statusText: getStatusText(order.order_status),
        createTime: formatBeijingTime(order.create_time),
        userPhone: order.patient_phone,
        patientName: order.patient_name,
        patientPhone: order.patient_phone,
        department: '',
        remark: order.remark || order.disease_description || ''
      }))
      total.value = res.data?.pagination?.total || rawOrders.length || 0
    } else {
      ElMessage.error(res.message || '加载订单失败')
    }
  } catch (error) {
    console.error('Load orders error:', error)
    ElMessage.error('加载订单失败')
  } finally {
    loading.value = false
  }
}

const filteredOrders = computed(() => {
  let result = orders.value
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase()
    result = result.filter(o => 
      (o.id && o.id.toLowerCase().includes(keyword)) || 
      (o.userName && o.userName.toLowerCase().includes(keyword)) || 
      (o.companionName && o.companionName.toLowerCase().includes(keyword))
    )
  }
  if (statusFilter.value) {
    result = result.filter(o => o.status === statusFilter.value)
  }
  return result
})

const viewDetail = (order) => {
  currentOrder.value = order
  detailVisible.value = true
}

const handleAssign = (order) => {
  ElMessageBox.confirm('确认分配陪诊师？', '提示', { confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning' })
    .then(() => { ElMessage.success('分配成功') })
    .catch(() => {})
}

const handleComplete = (order) => {
  ElMessageBox.confirm('确认完成订单？', '提示', { confirmButtonText: '确定', cancelButtonText: '取消', type: 'success' })
    .then(async () => {
      try {
        await orderApi.updateStatus(order.orderId, { status: 'completed' })
        order.status = 'completed'
        order.statusText = '已完成'
        ElMessage.success('操作成功')
      } catch (error) {
        ElMessage.error('操作失败')
      }
    })
    .catch(() => {})
}

const handleCancel = (order) => {
  ElMessageBox.confirm('确认取消订单？', '提示', { confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning' })
    .then(async () => {
      try {
        await orderApi.updateStatus(order.orderId, { status: 'cancelled' })
        order.status = 'cancelled'
        order.statusText = '已取消'
        ElMessage.success('订单已取消')
      } catch (error) {
        ElMessage.error('操作失败')
      }
    })
    .catch(() => {})
}

watch([currentPage, pageSize, statusFilter], () => {
  loadOrders()
})

onMounted(() => {
  loadOrders()
})
</script>

<style lang="scss" scoped>
.admin-orders-page {
  .page-header {
    margin-bottom: 20px;

    h1 {
      font-size: 22px;
      color: #333;
    }
  }

  .filter-bar {
    display: flex;
    gap: 15px;
  }

  .action-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    align-items: center;

    .el-button {
      padding: 4px 8px;
    }
  }

  .order-detail {
    .detail-section {
      margin-bottom: 20px;

      h4 {
        font-size: 15px;
        color: #333;
        margin-bottom: 12px;
        padding-bottom: 8px;
        border-bottom: 1px solid #eee;
      }

      .detail-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 12px;

        .detail-item {
          font-size: 14px;
          color: #666;

          .label {
            color: #999;
          }
        }
      }
    }
  }
}
</style>