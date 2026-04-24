<template>
  <div class="admin-users-page">
    <div class="page-header">
      <h1>用户管理</h1>
    </div>

    <el-card>
      <div class="filter-bar">
        <el-input v-model="searchKeyword" placeholder="搜索用户/手机号" style="width: 200px" />
        <el-select v-model="statusFilter" placeholder="状态" style="width: 120px">
          <el-option label="全部" value="" />
          <el-option label="正常" value="active" />
          <el-option label="禁用" value="disabled" />
        </el-select>
      </div>

      <el-table :data="filteredUsers" v-loading="loading" style="width: 100%; margin-top: 20px">
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column label="用户信息" width="200">
          <template #default="{ row }">
            <div class="user-cell">
              <img :src="row.avatar" class="avatar" />
              <div class="info">
                <span class="name">{{ row.nickname }}</span>
                <span class="phone">{{ row.phone }}</span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="orderCount" label="订单数" width="100" />
        <el-table-column prop="totalAmount" label="消费金额" width="120">
          <template #default="{ row }">
            <span style="color: #f56c6c">¥{{ row.totalAmount }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="lastOrderTime" label="最近下单" width="180" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'active' ? 'success' : 'danger'" size="small">
              {{ row.status === 'active' ? '正常' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="注册时间" width="180" />
        <el-table-column label="操作" fixed="right" width="180">
          <template #default="{ row }">
            <el-button size="small" type="primary" text @click="viewOrders(row)">订单</el-button>
            <el-button size="small" :type="row.status === 'active' ? 'warning' : 'success'" text @click="toggleStatus(row)">
              {{ row.status === 'active' ? '禁用' : '启用' }}
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :total="total"
        :page-sizes="[10, 20, 50]"
        layout="total, sizes, prev, pager, next"
        style="margin-top: 20px; text-align: right"
      />
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'

const searchKeyword = ref('')
const statusFilter = ref('')
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(100)
const loading = ref(false)

const users = ref([
  { id: 1, nickname: '张三', phone: '13800138000', avatar: 'https://picsum.photos/50/50?random=30', orderCount: 5, totalAmount: 996, lastOrderTime: '2024-04-19 10:30', status: 'active', createTime: '2024-01-15 08:00' },
  { id: 2, nickname: '李四', phone: '13900139000', avatar: 'https://picsum.photos/50/50?random=31', orderCount: 8, totalAmount: 2156, lastOrderTime: '2024-04-18 14:20', status: 'active', createTime: '2024-01-20 10:30' },
  { id: 3, nickname: '王五', phone: '13700137000', avatar: 'https://picsum.photos/50/50?random=32', orderCount: 3, totalAmount: 497, lastOrderTime: '2024-04-17 08:00', status: 'active', createTime: '2024-02-10 15:20' },
  { id: 4, nickname: '赵六', phone: '13600136000', avatar: 'https://picsum.photos/50/50?random=33', orderCount: 12, totalAmount: 3588, lastOrderTime: '2024-04-16 16:00', status: 'disabled', createTime: '2024-02-25 09:40' }
])

const filteredUsers = computed(() => {
  let result = users.value
  if (searchKeyword.value) {
    result = result.filter(u => u.nickname.includes(searchKeyword.value) || u.phone.includes(searchKeyword.value))
  }
  if (statusFilter.value) {
    result = result.filter(u => u.status === statusFilter.value)
  }
  return result
})

const viewOrders = (user) => {
  ElMessage.info(`查看 ${user.nickname} 的订单`)
}

const toggleStatus = (user) => {
  user.status = user.status === 'active' ? 'disabled' : 'active'
  ElMessage.success(`${user.nickname} 已${user.status === 'active' ? '启用' : '禁用'}`)
}
</script>

<style lang="scss" scoped>
.admin-users-page {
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

  .user-cell {
    display: flex;
    align-items: center;

    .avatar {
      width: 45px;
      height: 45px;
      border-radius: 50%;
      object-fit: cover;
      margin-right: 12px;
    }

    .info {
      display: flex;
      flex-direction: column;

      .name {
        font-size: 14px;
        color: #333;
      }

      .phone {
        font-size: 12px;
        color: #999;
      }
    }
  }
}
</style>