<template>
  <div class="login-page">
    <div class="login-box">
      <div class="login-header">
        <div class="logo">
          <span class="logo-icon">+</span>
          <span class="logo-text">AI陪诊</span>
        </div>
        <h2>管理后台登录</h2>
      </div>
      <el-form :model="form" class="login-form">
        <el-form-item>
          <el-input v-model="form.username" placeholder="请输入管理员账号" prefix-icon="User" />
        </el-form-item>
        <el-form-item>
          <el-input v-model="form.password" type="password" placeholder="请输入密码" prefix-icon="Lock" @keyup.enter="handleLogin" />
        </el-form-item>
        <el-form-item>
          <el-checkbox v-model="form.remember">记住密码</el-checkbox>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" size="large" :loading="loading" @click="handleLogin" style="width: 100%">
            登录
          </el-button>
        </el-form-item>
      </el-form>
      <div class="switch-login">
        <el-button type="text" @click="router.push('/login')">
          <span class="icon">👤</span>
          用户登录
        </el-button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()
const loading = ref(false)
const form = reactive({
  username: '',
  password: '',
  remember: false
})

const handleLogin = () => {
  if (!form.username || !form.password) {
    ElMessage.error('请输入账号和密码')
    return
  }

  if (form.username === 'admin' && form.password === 'admin123') {
    loading.value = true
    setTimeout(() => {
      loading.value = false
      localStorage.setItem('adminToken', 'mock_token_' + Date.now())
      ElMessage.success('登录成功')
      router.push('/admin')
    }, 1000)
  } else {
    ElMessage.error('账号或密码错误')
  }
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

  .login-box {
    width: 400px;
    background: #fff;
    border-radius: 16px;
    padding: 40px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);

    .login-header {
      text-align: center;
      margin-bottom: 30px;

      .logo {
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 20px;

        .logo-icon {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 30px;
          font-weight: bold;
          margin-right: 12px;
        }

        .logo-text {
          font-size: 28px;
          font-weight: 600;
          color: #333;
        }
      }

      h2 {
        font-size: 20px;
        color: #333;
      }
    }

    .switch-login {
      display: flex;
      justify-content: center;
      margin-top: 10px;

      .el-button {
        color: #667eea;

        .icon {
          margin-right: 5px;
        }

        &:hover {
          color: #764ba2;
        }
      }
    }


  }
}
</style>