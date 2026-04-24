<template>
  <div class="admin-services-page">
    <div class="page-header">
      <h1>服务管理</h1>
      <el-button type="primary" @click="showAddDialog">添加服务</el-button>
    </div>

    <el-card>
      <el-table :data="services" v-loading="loading" style="width: 100%">
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column label="服务信息" width="300">
          <template #default="{ row }">
            <div class="service-cell">
              <span class="icon">{{ row.icon }}</span>
              <div class="info">
                <span class="name">{{ row.name }}</span>
                <span class="desc">{{ row.description }}</span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="price" label="价格" width="120">
          <template #default="{ row }">
            <span style="color: #f56c6c; font-weight: 600">¥{{ row.price }}/{{ row.unit }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="duration" label="服务时长" width="100" />
        <el-table-column label="服务特点" min-width="200">
          <template #default="{ row }">
            <el-tag v-for="f in row.features" :key="f" size="small" style="margin-right: 5px">{{ f }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="orderCount" label="订单数" width="80" />
        <el-table-column label="操作" fixed="right" width="180">
          <template #default="{ row }">
            <el-button size="small" type="primary" text @click="editService(row)">编辑</el-button>
            <el-button size="small" type="danger" text @click="deleteService(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑服务' : '添加服务'" width="600px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="服务名称">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="服务图标">
          <el-input v-model="form.icon" placeholder="请输入emoji图标" />
        </el-form-item>
        <el-form-item label="服务描述">
          <el-input v-model="form.description" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="服务价格">
          <el-input-number v-model="form.price" :min="0" :step="10" />
        </el-form-item>
        <el-form-item label="服务时长">
          <el-input v-model="form.duration" placeholder="如：4小时" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveService">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { mockServices } from '@/data/mock'

const loading = ref(false)
const dialogVisible = ref(false)
const isEdit = ref(false)

const services = ref(mockServices.map(s => ({ ...s, orderCount: Math.floor(Math.random() * 500) })))

const form = reactive({
  id: null, name: '', icon: '', description: '', price: 0, duration: '', unit: '次'
})

const showAddDialog = () => {
  isEdit.value = false
  Object.assign(form, { id: null, name: '', icon: '', description: '', price: 0, duration: '', unit: '次' })
  dialogVisible.value = true
}

const editService = (row) => {
  isEdit.value = true
  Object.assign(form, row)
  dialogVisible.value = true
}

const saveService = () => {
  if (!form.name || !form.price) { ElMessage.error('请填写必填项'); return }
  ElMessage.success(isEdit.value ? '编辑成功' : '添加成功')
  dialogVisible.value = false
}

const deleteService = (row) => {
  ElMessageBox.confirm(`确定删除服务 ${row.name}？`, '提示', { confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning' })
    .then(() => { services.value = services.value.filter(s => s.id !== row.id); ElMessage.success('删除成功') })
    .catch(() => {})
}
</script>

<style lang="scss" scoped>
.admin-services-page {
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    h1 { font-size: 22px; color: #333; }
  }
  .service-cell {
    display: flex;
    align-items: center;
    .icon { font-size: 36px; margin-right: 15px; }
    .info {
      display: flex;
      flex-direction: column;
      .name { font-size: 15px; color: #333; margin-bottom: 5px; }
      .desc { font-size: 12px; color: #999; }
    }
  }
}
</style>