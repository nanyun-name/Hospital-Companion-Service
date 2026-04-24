<template>
  <div class="admin-settings-page">
    <div class="page-header">
      <h1>系统设置</h1>
    </div>

    <div class="settings-content">
      <el-card class="settings-card">
        <template #header>
          <span>基本设置</span>
        </template>
        <el-form :model="basicSettings" label-width="120px">
          <el-form-item label="平台名称">
            <el-input v-model="basicSettings.platformName" />
          </el-form-item>
          <el-form-item label="平台Logo">
            <el-input v-model="basicSettings.logo" />
          </el-form-item>
          <el-form-item label="联系电话">
            <el-input v-model="basicSettings.hotline" />
          </el-form-item>
          <el-form-item label="平台地址">
            <el-input v-model="basicSettings.address" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="saveBasicSettings">保存设置</el-button>
          </el-form-item>
        </el-form>
      </el-card>

      <el-card class="settings-card">
        <template #header>
          <span>订单设置</span>
        </template>
        <el-form :model="orderSettings" label-width="120px">
          <el-form-item label="订单超时时间">
            <el-input-number v-model="orderSettings.timeout" :min="5" :max="60" />
            <span class="hint">分钟</span>
          </el-form-item>
          <el-form-item label="取消订单限制">
            <el-select v-model="orderSettings.cancelLimit">
              <el-option label="支付后不可取消" :value="0" />
              <el-option label="支付后30分钟内可取消" :value="30" />
              <el-option label="支付后1小时内可取消" :value="60" />
              <el-option label="随时可取消" :value="-1" />
            </el-select>
          </el-form-item>
          <el-form-item label="自动派单">
            <el-switch v-model="orderSettings.autoAssign" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="saveOrderSettings">保存设置</el-button>
          </el-form-item>
        </el-form>
      </el-card>

      <el-card class="settings-card">
        <template #header>
          <span>支付设置</span>
        </template>
        <el-form :model="paymentSettings" label-width="120px">
          <el-form-item label="微信支付">
            <el-switch v-model="paymentSettings.wechatEnabled" />
          </el-form-item>
          <el-form-item label="支付宝支付">
            <el-switch v-model="paymentSettings.alipayEnabled" />
          </el-form-item>
          <el-form-item label="押金金额">
            <el-input-number v-model="paymentSettings.depositAmount" :min="0" :step="10" />
            <span class="hint">元</span>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="savePaymentSettings">保存设置</el-button>
          </el-form-item>
        </el-form>
      </el-card>

      <el-card class="settings-card">
        <template #header>
          <span>通知设置</span>
        </template>
        <el-form :model="notificationSettings" label-width="120px">
          <el-form-item label="短信通知">
            <el-switch v-model="notificationSettings.smsEnabled" />
          </el-form-item>
          <el-form-item label="邮件通知">
            <el-switch v-model="notificationSettings.emailEnabled" />
          </el-form-item>
          <el-form-item label="新订单提醒">
            <el-switch v-model="notificationSettings.newOrderNotify" />
          </el-form-item>
          <el-form-item label="订单变更提醒">
            <el-switch v-model="notificationSettings.orderChangeNotify" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="saveNotificationSettings">保存设置</el-button>
          </el-form-item>
        </el-form>
      </el-card>

      <el-card class="settings-card">
        <template #header>
          <span>账号管理</span>
        </template>
        <div class="account-list">
          <div class="account-item" v-for="account in accounts" :key="account.id">
            <div class="account-info">
              <span class="username">{{ account.username }}</span>
              <el-tag :type="account.role === 'admin' ? 'danger' : 'primary'" size="small">{{ account.role === 'admin' ? '超级管理员' : '普通管理员' }}</el-tag>
            </div>
            <div class="account-actions">
              <el-button size="small" type="primary" text>编辑</el-button>
              <el-button size="small" type="danger" text :disabled="account.role === 'admin'">删除</el-button>
            </div>
          </div>
        </div>
        <el-button type="primary" plain style="margin-top: 15px">添加管理员</el-button>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const basicSettings = reactive({
  platformName: 'AI陪诊',
  logo: '',
  hotline: '400-888-8888',
  address: '北京市朝阳区'
})

const orderSettings = reactive({
  timeout: 30,
  cancelLimit: 30,
  autoAssign: true
})

const paymentSettings = reactive({
  wechatEnabled: true,
  alipayEnabled: true,
  depositAmount: 0
})

const notificationSettings = reactive({
  smsEnabled: true,
  emailEnabled: false,
  newOrderNotify: true,
  orderChangeNotify: true
})

const accounts = ref([
  { id: 1, username: 'admin', role: 'admin' },
  { id: 2, username: 'manager', role: 'manager' },
  { id: 3, username: 'operator', role: 'operator' }
])

const saveBasicSettings = () => ElMessage.success('基本设置已保存')
const saveOrderSettings = () => ElMessage.success('订单设置已保存')
const savePaymentSettings = () => ElMessage.success('支付设置已保存')
const saveNotificationSettings = () => ElMessage.success('通知设置已保存')
</script>

<style lang="scss" scoped>
.admin-settings-page {
  .page-header {
    margin-bottom: 20px;
    h1 { font-size: 22px; color: #333; }
  }

  .settings-content {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;

    .settings-card {
      .hint { margin-left: 10px; color: #999; font-size: 14px; }

      .account-list {
        .account-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 0;
          border-bottom: 1px solid #eee;

          &:last-child { border-bottom: none; }

          .account-info {
            display: flex;
            align-items: center;
            gap: 12px;
            .username { font-size: 14px; color: #333; }
          }
        }
      }
    }
  }
}
</style>