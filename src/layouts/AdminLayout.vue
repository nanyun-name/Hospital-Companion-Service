<template>
  <div class="admin-layout">
    <aside class="sidebar">
      <div class="logo">
        <span class="logo-icon">+</span>
        <span class="logo-text">AI陪诊</span>
        <span class="admin-tag">管理后台</span>
      </div>
      <nav class="menu">
        <router-link to="/admin" class="menu-item">
          <span class="icon">📊</span>
          <span>数据概览</span>
        </router-link>
        <router-link to="/admin/orders" class="menu-item">
          <span class="icon">📋</span>
          <span>订单管理</span>
        </router-link>
        <router-link to="/admin/companions" class="menu-item">
          <span class="icon">👩‍⚕️</span>
          <span>陪护师管理</span>
        </router-link>
        <router-link to="/admin/users" class="menu-item">
          <span class="icon">👥</span>
          <span>用户管理</span>
        </router-link>
        <router-link to="/admin/hospitals" class="menu-item">
          <span class="icon">🏥</span>
          <span>医院管理</span>
        </router-link>
        <router-link to="/admin/services" class="menu-item">
          <span class="icon">📦</span>
          <span>服务管理</span>
        </router-link>
        <router-link to="/admin/statistics" class="menu-item">
          <span class="icon">📈</span>
          <span>数据统计</span>
        </router-link>
        <router-link to="/admin/settings" class="menu-item">
          <span class="icon">⚙️</span>
          <span>系统设置</span>
        </router-link>
      </nav>
    </aside>
    <div class="main-wrapper">
      <header class="topbar">
        <div class="breadcrumb">
          <span>首页</span>
        </div>
        <div class="actions">
          <span class="admin-name">管理员</span>
          <el-button size="small" @click="handleLogout">退出</el-button>
        </div>
      </header>
      <main class="main-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const handleLogout = () => {
  localStorage.removeItem('adminToken')
  router.push('/admin/login')
}
</script>

<style lang="scss" scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
  background: #f0f2f5;

  .sidebar {
    width: 220px;
    background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
    padding: 20px 0;
    position: fixed;
    left: 0;
    top: 0;
    height: 100vh;
    overflow-y: auto;
    overflow-x: hidden;
    z-index: 1000;

    .logo {
      padding: 0 20px;
      margin-bottom: 30px;
      display: flex;
      align-items: center;
      flex-wrap: wrap;

      .logo-icon {
        width: 36px;
        height: 36px;
        background: #fff;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #667eea;
        font-size: 24px;
        font-weight: bold;
        margin-right: 10px;
      }

      .logo-text {
        color: #fff;
        font-size: 18px;
        font-weight: 600;
      }

      .admin-tag {
        width: 100%;
        color: rgba(255, 255, 255, 0.7);
        font-size: 12px;
        margin-top: 5px;
      }
    }

    .menu {
      .menu-item {
        display: flex;
        align-items: center;
        padding: 12px 20px;
        color: rgba(255, 255, 255, 0.85);
        text-decoration: none;
        transition: all 0.3s;
        font-size: 14px;

        .icon {
          margin-right: 10px;
          font-size: 16px;
        }

        &:hover,
        &.router-link-active {
          background: rgba(255, 255, 255, 0.15);
          color: #fff;
        }

        &.router-link-active {
          border-left: 3px solid #fff;
          padding-left: 17px;
        }
      }
    }
  }

  .main-wrapper {
    flex: 1;
    margin-left: 220px;

    .topbar {
      background: #fff;
      padding: 0 24px;
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);

      .breadcrumb {
        color: #666;
        font-size: 14px;
      }

      .actions {
        display: flex;
        align-items: center;
        gap: 15px;

        .admin-name {
          color: #333;
          font-size: 14px;
        }
      }
    }

    .main-content {
      padding: 24px;
    }
  }
}
</style>