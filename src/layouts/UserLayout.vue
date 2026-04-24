<template>
  <div class="user-layout">
    <header class="header">
      <div class="header-content">
        <div class="logo" @click="$router.push('/')">
          <span class="logo-icon">+</span>
          <span class="logo-text">AI陪诊</span>
        </div>
        <nav class="nav">
          <router-link to="/hospitals">医院</router-link>
          <router-link to="/services">服务</router-link>
          <router-link to="/companions">陪诊师</router-link>
          <router-link to="/ai-chat">AI助手</router-link>
          <router-link to="/orders">我的订单</router-link>
        </nav>
        <div class="user-actions">
          <template v-if="userStore.isLoggedIn">
            <el-dropdown @command="handleCommand">
              <span class="user-info">
                <span class="avatar">{{ userStore.userInfo.nickname?.charAt(0) || 'U' }}</span>
                <span class="username">{{ userStore.userInfo.nickname || '用户' }}</span>
                <span class="arrow">▼</span>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="profile">
                    <span>👤 个人中心</span>
                  </el-dropdown-item>
                  <el-dropdown-item command="orders">
                    <span>📋 我的订单</span>
                  </el-dropdown-item>
                  <el-dropdown-item command="ai-chat">
                    <span>🤖 AI助手</span>
                  </el-dropdown-item>
                  <el-dropdown-item divided command="logout">
                    <span>🚪 退出登录</span>
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </template>
          <template v-else>
            <el-button type="primary" size="small" @click="$router.push('/login')">
              登录 / 注册
            </el-button>
          </template>
        </div>
      </div>
    </header>
    <main class="main-content">
      <router-view />
    </main>
    <footer class="footer">
      <div class="footer-content">
        <p>&copy; 2024 AI陪诊 - 专业的医院陪诊服务平台</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const userStore = useUserStore()
const router = useRouter()

const handleCommand = (command) => {
  switch (command) {
    case 'profile':
      router.push('/user/profile')
      break
    case 'orders':
      router.push('/orders')
      break
    case 'ai-chat':
      router.push('/ai-chat')
      break
    case 'logout':
      userStore.logout()
      ElMessage.success('已退出登录')
      router.push('/')
      break
  }
}
</script>

<style lang="scss" scoped>
.user-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  .header {
    background: #fff;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    position: sticky;
    top: 0;
    z-index: 100;

    .header-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .logo {
      display: flex;
      align-items: center;
      cursor: pointer;

      .logo-icon {
        width: 36px;
        height: 36px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        font-size: 24px;
        font-weight: bold;
        margin-right: 10px;
      }

      .logo-text {
        font-size: 20px;
        font-weight: 600;
        color: #333;
      }
    }

    .nav {
      display: flex;
      gap: 30px;

      a {
        color: #666;
        text-decoration: none;
        font-size: 15px;
        transition: color 0.3s;

        &:hover,
        &.router-link-active {
          color: #667eea;
        }
      }
    }

    .user-actions {
      .user-info {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        padding: 5px 10px;
        border-radius: 20px;
        transition: background 0.3s;

        &:hover {
          background: #f5f7fa;
        }

        .avatar {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 14px;
          font-weight: 600;
        }

        .username {
          color: #333;
          font-size: 14px;
        }

        .arrow {
          color: #999;
          font-size: 10px;
        }
      }
    }
  }

  .main-content {
    flex: 1;
  }

  .footer {
    background: #fff;
    padding: 20px 0;
    text-align: center;
    color: #999;
    font-size: 14px;
    margin-top: 40px;
    border-top: 1px solid #eee;
  }
}
</style>