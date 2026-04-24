<template>
  <div class="profile-page">
    <div class="page-header">
      <div class="container">
        <div class="profile-header">
          <div class="avatar">
            <img :src="userInfo?.avatar || defaultAvatar" alt="头像" />
          </div>
          <div class="profile-info">
            <h1>{{ userInfo?.nickname || '未登录' }}</h1>
            <p>手机号：{{ userInfo?.phone || '-' }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="content-wrapper">
        <div class="main-content">
          <el-card class="info-card">
            <template #header>
              <span>个人信息</span>
            </template>
            <el-form :model="form" label-width="80px">
              <el-form-item label="昵称">
                <el-input v-model="form.nickname" />
              </el-form-item>
              <el-form-item label="手机号">
                <el-input v-model="form.phone" />
              </el-form-item>
              <el-form-item label="性别">
                <el-radio-group v-model="form.gender">
                  <el-radio label="male">男</el-radio>
                  <el-radio label="female">女</el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="生日">
                <el-date-picker v-model="form.birthday" type="date" placeholder="选择日期" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleSave">保存修改</el-button>
              </el-form-item>
            </el-form>
          </el-card>

          <el-card class="info-card">
            <template #header>
              <span>修改密码</span>
            </template>
            <el-form :model="passwordForm" label-width="100px">
              <el-form-item label="原密码">
                <el-input v-model="passwordForm.oldPassword" type="password" show-password />
              </el-form-item>
              <el-form-item label="新密码">
                <el-input v-model="passwordForm.newPassword" type="password" show-password />
              </el-form-item>
              <el-form-item label="确认密码">
                <el-input v-model="passwordForm.confirmPassword" type="password" show-password />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleChangePassword">修改密码</el-button>
              </el-form-item>
            </el-form>
          </el-card>
        </div>

        <div class="sidebar">
          <el-card class="stats-card">
            <template #header>
              <span>使用统计</span>
            </template>
            <div class="stats-list">
              <div class="stat-item">
                <span class="value">5</span>
                <span class="label">总订单数</span>
              </div>
              <div class="stat-item">
                <span class="value">3</span>
                <span class="label">已完成</span>
              </div>
              <div class="stat-item">
                <span class="value">2</span>
                <span class="label">进行中</span>
              </div>
            </div>
          </el-card>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const defaultAvatar = 'https://picsum.photos/100/100?random=100'

const userInfo = computed(() => userStore.userInfo)

const form = reactive({
  nickname: userInfo.value?.nickname || '',
  phone: userInfo.value?.phone || '',
  gender: 'male',
  birthday: ''
})

const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const handleSave = () => {
  userStore.updateUserInfo({
    nickname: form.nickname,
    phone: form.phone
  })
  ElMessage.success('保存成功')
}

const handleChangePassword = () => {
  if (passwordForm.newPassword !== passwordForm.confirmPassword) {
    ElMessage.error('两次密码输入不一致')
    return
  }
  ElMessage.success('密码修改成功')
  passwordForm.oldPassword = ''
  passwordForm.newPassword = ''
  passwordForm.confirmPassword = ''
}
</script>

<style lang="scss" scoped>
.profile-page {
  .page-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 40px 0;

    .profile-header {
      display: flex;
      align-items: center;
      color: #fff;

      .avatar {
        width: 80px;
        height: 80px;
        border-radius: 50%;
        overflow: hidden;
        border: 3px solid #fff;
        margin-right: 20px;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .profile-info {
        h1 {
          font-size: 24px;
          margin-bottom: 5px;
        }

        p {
          font-size: 14px;
          opacity: 0.9;
        }
      }
    }
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }

  .content-wrapper {
    display: flex;
    gap: 20px;
    margin-top: -30px;

    .main-content {
      flex: 1;

      .info-card {
        margin-bottom: 20px;
      }
    }

    .sidebar {
      width: 300px;

      .stats-card {
        .stats-list {
          display: flex;
          flex-direction: column;
          gap: 15px;

          .stat-item {
            display: flex;
            justify-content: space-between;
            padding: 10px;
            background: #f5f7fa;
            border-radius: 8px;

            .value {
              font-size: 20px;
              font-weight: 600;
              color: #667eea;
            }

            .label {
              color: #666;
              line-height: 20px;
            }
          }
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .profile-page {
    .content-wrapper {
      flex-direction: column;

      .sidebar {
        width: 100%;
      }
    }
  }
}
</style>