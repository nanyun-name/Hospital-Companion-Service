<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-box">
        <div class="login-header">
          <div class="logo">
            <span class="logo-icon">+</span>
            <span class="logo-text">AI陪诊</span>
          </div>
          <p class="login-subtitle">专业的医院陪诊服务平台</p>
        </div>

        <el-tabs v-model="activeTab" class="login-tabs">
          <el-tab-pane label="登录" name="login">
            <el-form :model="loginForm" :rules="loginRules" ref="loginFormRef" label-width="0">
              <el-form-item prop="phone">
                <el-input
                  v-model="loginForm.phone"
                  placeholder="请输入手机号"
                  size="large"
                  prefix-icon="Phone"
                />
              </el-form-item>
              <el-form-item prop="password">
                <el-input
                  v-model="loginForm.password"
                  type="password"
                  placeholder="请输入密码"
                  size="large"
                  prefix-icon="Lock"
                  show-password
                  @keyup.enter="handleLogin"
                />
              </el-form-item>
              <el-form-item>
                <div class="forgot-password">
                  <el-checkbox v-model="loginForm.remember">记住我</el-checkbox>
                  <span class="forgot-link">忘记密码？</span>
                </div>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" size="large" :loading="loginLoading" @click="handleLogin" style="width: 100%">
                  登录
                </el-button>
              </el-form-item>
            </el-form>
          </el-tab-pane>

          <el-tab-pane label="注册" name="register">
            <el-form :model="registerForm" :rules="registerRules" ref="registerFormRef" label-width="0">
              <el-form-item prop="nickname">
                <el-input
                  v-model="registerForm.nickname"
                  placeholder="请输入昵称"
                  size="large"
                  prefix-icon="User"
                />
              </el-form-item>
              <el-form-item prop="phone">
                <el-input
                  v-model="registerForm.phone"
                  placeholder="请输入手机号"
                  size="large"
                  prefix-icon="Phone"
                />
              </el-form-item>
              <el-form-item prop="password">
                <el-input
                  v-model="registerForm.password"
                  type="password"
                  placeholder="请输入密码（6位以上）"
                  size="large"
                  prefix-icon="Lock"
                  show-password
                />
              </el-form-item>
              <el-form-item prop="confirmPassword">
                <el-input
                  v-model="registerForm.confirmPassword"
                  type="password"
                  placeholder="请再次输入密码"
                  size="large"
                  prefix-icon="Lock"
                  show-password
                />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" size="large" :loading="registerLoading" @click="handleRegister" style="width: 100%">
                  注册
                </el-button>
              </el-form-item>
            </el-form>
          </el-tab-pane>
        </el-tabs>

        <div class="login-footer">
          <p>登录即表示同意<span class="link">《用户协议》</span>和<span class="link">《隐私政策》</span></p>
          <div class="admin-switch" @click="switchToAdmin">
            <el-icon><Setting /></el-icon>
            <span>管理员登录</span>
          </div>
        </div>
      </div>

      <div class="login-decoration">
        <div class="decoration-content">
          <h2>欢迎使用AI陪诊</h2>
          <p>为您的就医之旅提供全程陪伴与帮助</p>
          <div class="features">
            <div class="feature-item">
              <span class="feature-icon">🏥</span>
              <span>合作医院</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">👩‍⚕️</span>
              <span>专业陪诊师</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">💰</span>
              <span>透明价格</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Setting } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { authApi } from '@/services/api'

const router = useRouter()
const userStore = useUserStore()
const activeTab = ref('login')
const loginLoading = ref(false)
const registerLoading = ref(false)

const loginFormRef = ref(null)
const registerFormRef = ref(null)

const loginForm = reactive({
  phone: '',
  password: '',
  remember: false
})

const registerForm = reactive({
  nickname: '',
  phone: '',
  password: '',
  confirmPassword: ''
})

const validateConfirmPassword = (rule, value, callback) => {
  if (value !== registerForm.password) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

const loginRules = {
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ]
}

const registerRules = {
  nickname: [
    { required: true, message: '请输入昵称', trigger: 'blur' },
    { min: 2, max: 20, message: '昵称长度在 2 到 20 个字符', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请再次输入密码', trigger: 'blur' },
    { validator: validateConfirmPassword, trigger: 'blur' }
  ]
}

const handleLogin = async () => {
  if (!loginFormRef.value) return

  await loginFormRef.value.validate(async (valid) => {
    if (valid) {
      loginLoading.value = true
      try {
        const res = await authApi.login({
          phone: loginForm.phone,
          password: loginForm.password
        })

        if (res.success) {
          userStore.login({
            token: res.data.token,
            userInfo: res.data.userInfo
          })

          ElMessage.success('登录成功！')

          const redirect = router.currentRoute.value.query.redirect || '/'
          router.push(redirect)
        } else {
          ElMessage.error(res.message || '登录失败')
        }
      } catch (error) {
        ElMessage.error(error.response?.data?.message || '登录失败，请稍后重试')
      } finally {
        loginLoading.value = false
      }
    }
  })
}

const handleRegister = async () => {
  if (!registerFormRef.value) return

  await registerFormRef.value.validate(async (valid) => {
    if (valid) {
      registerLoading.value = true
      try {
        const res = await authApi.register({
          nickname: registerForm.nickname,
          phone: registerForm.phone,
          password: registerForm.password
        })

        if (res.success) {
          userStore.login({
            token: res.data.token,
            userInfo: res.data.userInfo
          })

          ElMessage.success('注册成功！')
          router.push('/')
        } else {
          ElMessage.error(res.message || '注册失败')
        }
      } catch (error) {
        ElMessage.error(error.response?.data?.message || '注册失败，请稍后重试')
      } finally {
        registerLoading.value = false
      }
    }
  })
}

const switchToAdmin = () => {
  router.push('/admin/login')
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;

  .login-container {
    display: flex;
    width: 900px;
    max-width: 100%;
    background: #fff;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  }

  .login-box {
    width: 450px;
    padding: 50px 40px;

    .login-header {
      text-align: center;
      margin-bottom: 30px;

      .logo {
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 15px;

        .logo-icon {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 28px;
          font-weight: bold;
          margin-right: 12px;
        }

        .logo-text {
          font-size: 28px;
          font-weight: 600;
          color: #333;
        }
      }

      .login-subtitle {
        font-size: 14px;
        color: #999;
      }
    }

    .login-tabs {
      :deep(.el-tabs__header) {
        margin-bottom: 30px;
      }

      :deep(.el-tabs__nav-wrap::after) {
        height: 1px;
      }

      :deep(.el-tabs__active-bar) {
        height: 3px;
        border-radius: 3px;
      }

      :deep(.el-tabs__item) {
        font-size: 16px;
        height: 45px;
        line-height: 45px;

        &.is-active {
          color: #667eea;
        }
      }
    }

    .forgot-password {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;

      .forgot-link {
        color: #667eea;
        font-size: 14px;
        cursor: pointer;

        &:hover {
          text-decoration: underline;
        }
      }
    }

    .login-footer {
      margin-top: 30px;
      text-align: center;
      font-size: 12px;
      color: #999;

      .link {
        color: #667eea;
        cursor: pointer;

        &:hover {
          text-decoration: underline;
        }
      }

      .admin-switch {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        margin-top: 15px;
        color: #667eea;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.3s;

        &:hover {
          color: #764ba2;
          text-decoration: underline;
        }
      }
    }
  }

  .login-decoration {
    flex: 1;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px;

    .decoration-content {
      text-align: center;
      color: #fff;

      h2 {
        font-size: 32px;
        margin-bottom: 15px;
      }

      p {
        font-size: 16px;
        opacity: 0.9;
        margin-bottom: 40px;
      }

      .features {
        display: flex;
        gap: 30px;
        justify-content: center;

        .feature-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;

          .feature-icon {
            font-size: 40px;
          }

          span {
            font-size: 14px;
          }
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .login-container {
    flex-direction: column;

    .login-box {
      width: 100%;
      padding: 30px 20px;
    }

    .login-decoration {
      display: none;
    }
  }
}
</style>