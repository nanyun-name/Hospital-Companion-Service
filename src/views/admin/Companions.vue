<template>
  <div class="admin-companions-page">
    <div class="page-header">
      <h1>陪护师管理</h1>
      <el-button type="primary" @click="showAddDialog">添加陪护师</el-button>
    </div>

    <el-card>
      <div class="filter-bar">
        <el-input v-model="searchKeyword" placeholder="搜索姓名/医院" style="width: 200px" />
        <el-select v-model="statusFilter" placeholder="状态" style="width: 120px">
          <el-option label="全部" value="" />
          <el-option label="可预约" value="available" />
          <el-option label="忙碌中" value="busy" />
          <el-option label="休息中" value="offline" />
        </el-select>
      </div>

      <el-table :data="filteredCompanions" v-loading="loading" style="width: 100%; margin-top: 20px">
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column label="陪护师" width="180">
          <template #default="{ row }">
            <div class="companion-cell">
              <img :src="row.avatar" class="avatar" />
              <div class="info">
                <span class="name">{{ row.name }}</span>
                <span class="age">{{ row.age }}岁 / {{ row.gender }}</span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="hospital" label="所属医院" width="180" />
        <el-table-column prop="services" label="服务类型" width="200">
          <template #default="{ row }">
            <el-tag v-for="s in row.services" :key="s" size="small" style="margin-right: 5px">{{ getServiceName(s) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="rating" label="评分" width="80">
          <template #default="{ row }">
            <span style="color: #f56c6c">⭐ {{ row.rating }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="orderCount" label="接单数" width="80" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small">{{ row.statusText }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="right" width="200">
          <template #default="{ row }">
            <el-button size="small" type="primary" text @click="editCompanion(row)">编辑</el-button>
            <el-button size="small" type="success" text @click="viewOrders(row)">订单</el-button>
            <el-button size="small" type="danger" text @click="deleteCompanion(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑陪护师' : '添加陪护师'" width="600px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="姓名">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="性别">
          <el-radio-group v-model="form.gender">
            <el-radio label="女">女</el-radio>
            <el-radio label="男">男</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="年龄">
          <el-input-number v-model="form.age" :min="18" :max="60" />
        </el-form-item>
        <el-form-item label="所属医院">
          <el-select v-model="form.hospital" style="width: 100%">
            <el-option v-for="h in hospitals" :key="h" :label="h" :value="h" />
          </el-select>
        </el-form-item>
        <el-form-item label="服务类型">
          <el-checkbox-group v-model="form.services">
            <el-checkbox v-for="s in allServices" :key="s.id" :label="s.id">{{ s.name }}</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="从业经验">
          <el-input v-model="form.experience" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status" style="width: 100%">
            <el-option label="可预约" value="available" />
            <el-option label="忙碌中" value="busy" />
            <el-option label="休息中" value="offline" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveCompanion">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { mockHospitals, mockServices } from '@/data/mock'

const searchKeyword = ref('')
const statusFilter = ref('')
const loading = ref(false)
const dialogVisible = ref(false)
const isEdit = ref(false)

const hospitals = mockHospitals.map(h => h.name)
const allServices = mockServices

const companions = ref([
  { id: 1, name: '李护士', avatar: 'https://picsum.photos/60/60?random=10', age: 35, gender: '女', hospital: '北京协和医院', services: [1, 3], rating: 4.9, orderCount: 328, status: 'available', statusText: '可预约', experience: '10年护理经验' },
  { id: 2, name: '王阿姨', avatar: 'https://picsum.photos/60/60?random=11', age: 42, gender: '女', hospital: '北京协和医院', services: [1, 2, 4], rating: 4.8, orderCount: 256, status: 'busy', statusText: '忙碌中', experience: '5年陪诊经验' },
  { id: 3, name: '张老师', avatar: 'https://picsum.photos/60/60?random=12', age: 38, gender: '男', hospital: '中国人民解放军总医院', services: [1, 3], rating: 4.9, orderCount: 412, status: 'available', statusText: '可预约', experience: '8年陪诊经验' },
  { id: 4, name: '刘姐', avatar: 'https://picsum.photos/60/60?random=13', age: 40, gender: '女', hospital: '复旦大学附属华山医院', services: [1, 2, 3, 4], rating: 4.7, orderCount: 189, status: 'offline', statusText: '休息中', experience: '6年陪诊经验' }
])

const form = reactive({
  id: null, name: '', gender: '女', age: 30, hospital: '', services: [], experience: '', status: 'available'
})

const filteredCompanions = computed(() => {
  let result = companions.value
  if (searchKeyword.value) {
    result = result.filter(c => c.name.includes(searchKeyword.value) || c.hospital.includes(searchKeyword.value))
  }
  if (statusFilter.value) {
    result = result.filter(c => c.status === statusFilter.value)
  }
  return result
})

const getServiceName = (id) => allServices.find(s => s.id === id)?.name || ''
const getStatusType = (status) => ({ available: 'success', busy: 'warning', offline: 'info' }[status] || '')

const showAddDialog = () => {
  isEdit.value = false
  Object.assign(form, { id: null, name: '', gender: '女', age: 30, hospital: '', services: [], experience: '', status: 'available' })
  dialogVisible.value = true
}

const editCompanion = (row) => {
  isEdit.value = true
  Object.assign(form, row)
  dialogVisible.value = true
}

const saveCompanion = () => {
  if (!form.name || !form.hospital) {
    ElMessage.error('请填写必填项')
    return
  }
  ElMessage.success(isEdit.value ? '编辑成功' : '添加成功')
  dialogVisible.value = false
}

const viewOrders = (row) => {
  ElMessage.info(`查看 ${row.name} 的订单`)
}

const deleteCompanion = (row) => {
  ElMessageBox.confirm(`确定删除陪护师 ${row.name}？`, '提示', { confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning' })
    .then(() => { companions.value = companions.value.filter(c => c.id !== row.id); ElMessage.success('删除成功') })
    .catch(() => {})
}
</script>

<style lang="scss" scoped>
.admin-companions-page {
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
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

  .companion-cell {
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

      .age {
        font-size: 12px;
        color: #999;
      }
    }
  }
}
</style>