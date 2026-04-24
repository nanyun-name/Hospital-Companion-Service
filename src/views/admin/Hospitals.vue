<template>
  <div class="admin-hospitals-page">
    <div class="page-header">
      <h1>医院管理</h1>
      <el-button type="primary" @click="showAddDialog">添加医院</el-button>
    </div>

    <el-card>
      <div class="filter-bar">
        <el-input v-model="searchKeyword" placeholder="搜索医院名称" style="width: 200px" />
        <el-select v-model="levelFilter" placeholder="医院等级" style="width: 150px">
          <el-option label="全部" value="" />
          <el-option label="三级甲等" value="三级甲等" />
          <el-option label="三级医院" value="三级医院" />
          <el-option label="二级医院" value="二级医院" />
        </el-select>
      </div>

      <el-table :data="filteredHospitals" v-loading="loading" style="width: 100%; margin-top: 20px">
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column label="医院信息" width="250">
          <template #default="{ row }">
            <div class="hospital-cell">
              <img :src="row.image" class="image" />
              <div class="info">
                <span class="name">{{ row.name }}</span>
                <el-tag :type="row.level === '三级甲等' ? 'success' : 'primary'" size="small">{{ row.level }}</el-tag>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="address" label="地址" />
        <el-table-column prop="phone" label="电话" width="130" />
        <el-table-column prop="departmentCount" label="科室数" width="80" />
        <el-table-column prop="rating" label="评分" width="80">
          <template #default="{ row }">
            <span style="color: #f56c6c">⭐ {{ row.rating }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="right" width="180">
          <template #default="{ row }">
            <el-button size="small" type="primary" text @click="editHospital(row)">编辑</el-button>
            <el-button size="small" type="danger" text @click="deleteHospital(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑医院' : '添加医院'" width="600px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="医院名称">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="医院等级">
          <el-select v-model="form.level" style="width: 100%">
            <el-option label="三级甲等" value="三级甲等" />
            <el-option label="三级医院" value="三级医院" />
            <el-option label="二级医院" value="二级医院" />
          </el-select>
        </el-form-item>
        <el-form-item label="地址">
          <el-input v-model="form.address" />
        </el-form-item>
        <el-form-item label="电话">
          <el-input v-model="form.phone" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveHospital">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { mockHospitals } from '@/data/mock'

const searchKeyword = ref('')
const levelFilter = ref('')
const loading = ref(false)
const dialogVisible = ref(false)
const isEdit = ref(false)

const hospitals = ref(mockHospitals.map(h => ({ ...h })))

const form = reactive({ id: null, name: '', level: '', address: '', phone: '' })

const filteredHospitals = computed(() => {
  let result = hospitals.value
  if (searchKeyword.value) {
    result = result.filter(h => h.name.includes(searchKeyword.value))
  }
  if (levelFilter.value) {
    result = result.filter(h => h.level === levelFilter.value)
  }
  return result
})

const showAddDialog = () => {
  isEdit.value = false
  Object.assign(form, { id: null, name: '', level: '', address: '', phone: '' })
  dialogVisible.value = true
}

const editHospital = (row) => {
  isEdit.value = true
  Object.assign(form, row)
  dialogVisible.value = true
}

const saveHospital = () => {
  if (!form.name || !form.level) { ElMessage.error('请填写必填项'); return }
  ElMessage.success(isEdit.value ? '编辑成功' : '添加成功')
  dialogVisible.value = false
}

const deleteHospital = (row) => {
  ElMessageBox.confirm(`确定删除医院 ${row.name}？`, '提示', { confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning' })
    .then(() => { hospitals.value = hospitals.value.filter(h => h.id !== row.id); ElMessage.success('删除成功') })
    .catch(() => {})
}
</script>

<style lang="scss" scoped>
.admin-hospitals-page {
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    h1 { font-size: 22px; color: #333; }
  }
  .filter-bar { display: flex; gap: 15px; }
  .hospital-cell {
    display: flex;
    align-items: center;
    .image { width: 60px; height: 45px; border-radius: 6px; object-fit: cover; margin-right: 12px; }
    .info {
      display: flex;
      flex-direction: column;
      .name { font-size: 14px; color: #333; margin-bottom: 5px; }
    }
  }
}
</style>