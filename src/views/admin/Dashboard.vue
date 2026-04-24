<template>
  <div class="dashboard-page">
    <div class="dashboard-header">
      <h1>数据概览</h1>
      <p>欢迎使用AI陪诊管理后台系统</p>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
          📋
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.todayOrders }}</span>
          <span class="stat-label">今日订单</span>
        </div>
        <div class="stat-trend up">
          ↑ 12%
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
          💰
        </div>
        <div class="stat-info">
          <span class="stat-value">¥{{ stats.todayRevenue }}</span>
          <span class="stat-label">今日收入</span>
        </div>
        <div class="stat-trend up">
          ↑ 8%
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
          👥
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.totalUsers }}</span>
          <span class="stat-label">总用户数</span>
        </div>
        <div class="stat-trend up">
          ↑ 15%
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
          👩‍⚕️
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.totalCompanions }}</span>
          <span class="stat-label">陪诊师数量</span>
        </div>
        <div class="stat-trend">
          持平
        </div>
      </div>
    </div>

    <div class="charts-row">
      <el-card class="chart-card">
        <template #header>
          <span>订单趋势</span>
        </template>
        <div class="chart-placeholder">
          <div class="chart-bars">
            <div class="bar" v-for="(value, index) in orderTrend" :key="index" :style="{ height: value + '%' }">
              <span class="bar-label">{{ value }}</span>
            </div>
          </div>
          <div class="chart-x-axis">
            <span v-for="(day, index) in weekDays" :key="index">{{ day }}</span>
          </div>
        </div>
      </el-card>

      <el-card class="chart-card">
        <template #header>
          <span>收入统计</span>
        </template>
        <div class="revenue-list">
          <div class="revenue-item" v-for="service in serviceRevenue" :key="service.name">
            <span class="service-name">{{ service.name }}</span>
            <div class="revenue-bar-wrapper">
              <div class="revenue-bar" :style="{ width: service.percent + '%' }"></div>
            </div>
            <span class="revenue-value">¥{{ service.amount }}</span>
          </div>
        </div>
      </el-card>
    </div>

    <div class="data-row">
      <el-card class="data-card">
        <template #header>
          <div class="card-header">
            <span>待处理订单</span>
            <el-button type="primary" size="small" text @click="$router.push('/admin/orders')">查看全部</el-button>
          </div>
        </template>
        <el-table :data="pendingOrders" style="width: 100%">
          <el-table-column prop="id" label="订单号" width="150" />
          <el-table-column prop="service" label="服务" width="100" />
          <el-table-column prop="user" label="用户" width="100" />
          <el-table-column prop="companion" label="陪诊师" width="100" />
          <el-table-column prop="amount" label="金额" width="80">
            <template #default="{ row }">
              ¥{{ row.amount }}
            </template>
          </el-table-column>
          <el-table-column prop="status" label="状态" width="80">
            <template #default="{ row }">
              <el-tag :type="row.statusType" size="small">{{ row.status }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作">
            <template #default="{ row }">
              <el-button size="small" type="primary" text>处理</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card>

      <el-card class="data-card">
        <template #header>
          <div class="card-header">
            <span>陪诊师状态</span>
            <el-button type="primary" size="small" text @click="$router.push('/admin/companions')">查看全部</el-button>
          </div>
        </template>
        <div class="companion-status-list">
          <div class="companion-item" v-for="companion in companionStatus" :key="companion.name">
            <img :src="companion.avatar" :alt="companion.name" />
            <div class="companion-info">
              <span class="name">{{ companion.name }}</span>
              <span class="today-orders">今日接单: {{ companion.todayOrders }}</span>
            </div>
            <el-tag :type="companion.statusType" size="small">{{ companion.status }}</el-tag>
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const stats = ref({
  todayOrders: 156,
  todayRevenue: 28450,
  totalUsers: 12580,
  totalCompanions: 86
})

const weekDays = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
const orderTrend = [65, 78, 52, 88, 94, 76, 85]

const serviceRevenue = ref([
  { name: '全程陪诊', amount: 15200, percent: 85 },
  { name: 'VIP陪诊', amount: 8500, percent: 60 },
  { name: '代跑腿', amount: 3200, percent: 25 },
  { name: '夜间陪诊', amount: 1550, percent: 12 }
])

const pendingOrders = ref([
  { id: 'DD20240419001', service: '全程陪诊', user: '张三', companion: '李护士', amount: 199, status: '待支付', statusType: 'warning' },
  { id: 'DD20240419002', service: 'VIP陪诊', user: '李四', companion: '张老师', amount: 399, status: '待确认', statusType: 'info' },
  { id: 'DD20240419003', service: '代跑腿', user: '王五', companion: '刘姐', amount: 99, status: '待支付', statusType: 'warning' }
])

const companionStatus = ref([
  { name: '李护士', avatar: 'https://picsum.photos/40/40?random=20', todayOrders: 5, status: '服务中', statusType: 'success' },
  { name: '王阿姨', avatar: 'https://picsum.photos/40/40?random=21', todayOrders: 3, status: '可接单', statusType: 'primary' },
  { name: '张老师', avatar: 'https://picsum.photos/40/40?random=22', todayOrders: 4, status: '服务中', statusType: 'success' },
  { name: '刘姐', avatar: 'https://picsum.photos/40/40?random=23', todayOrders: 2, status: '休息中', statusType: 'info' }
])
</script>

<style lang="scss" scoped>
.dashboard-page {
  .dashboard-header {
    margin-bottom: 30px;

    h1 {
      font-size: 26px;
      color: #333;
      margin-bottom: 8px;
    }

    p {
      font-size: 14px;
      color: #999;
    }
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    margin-bottom: 30px;

    .stat-card {
      background: #fff;
      border-radius: 12px;
      padding: 25px;
      display: flex;
      align-items: center;
      position: relative;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

      .stat-icon {
        width: 60px;
        height: 60px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 28px;
        margin-right: 20px;
      }

      .stat-info {
        flex: 1;

        .stat-value {
          display: block;
          font-size: 28px;
          font-weight: 600;
          color: #333;
        }

        .stat-label {
          font-size: 14px;
          color: #999;
        }
      }

      .stat-trend {
        position: absolute;
        top: 20px;
        right: 20px;
        font-size: 13px;
        color: #999;

        &.up {
          color: #67c23a;
        }

        &.down {
          color: #f56c6c;
        }
      }
    }
  }

  .charts-row {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 20px;
    margin-bottom: 20px;

    .chart-card {
      .chart-placeholder {
        height: 250px;
        padding: 20px 0;

        .chart-bars {
          display: flex;
          align-items: flex-end;
          justify-content: space-around;
          height: 200px;
          padding-bottom: 30px;

          .bar {
            width: 40px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 6px 6px 0 0;
            position: relative;
            transition: height 0.5s ease;

            .bar-label {
              position: absolute;
              top: -25px;
              left: 50%;
              transform: translateX(-50%);
              font-size: 12px;
              color: #666;
            }
          }
        }

        .chart-x-axis {
          display: flex;
          justify-content: space-around;

          span {
            font-size: 12px;
            color: #999;
          }
        }
      }

      .revenue-list {
        .revenue-item {
          display: flex;
          align-items: center;
          padding: 15px 0;
          border-bottom: 1px solid #eee;

          &:last-child {
            border-bottom: none;
          }

          .service-name {
            width: 80px;
            font-size: 14px;
            color: #333;
          }

          .revenue-bar-wrapper {
            flex: 1;
            height: 8px;
            background: #f0f2f5;
            border-radius: 4px;
            margin: 0 15px;
            overflow: hidden;

            .revenue-bar {
              height: 100%;
              background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
              border-radius: 4px;
            }
          }

          .revenue-value {
            width: 80px;
            text-align: right;
            font-size: 14px;
            color: #666;
          }
        }
      }
    }
  }

  .data-row {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 20px;

    .data-card {
      .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .companion-status-list {
        .companion-item {
          display: flex;
          align-items: center;
          padding: 12px 0;
          border-bottom: 1px solid #eee;

          &:last-child {
            border-bottom: none;
          }

          img {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            object-fit: cover;
            margin-right: 15px;
          }

          .companion-info {
            flex: 1;

            .name {
              display: block;
              font-size: 14px;
              color: #333;
              margin-bottom: 3px;
            }

            .today-orders {
              font-size: 12px;
              color: #999;
            }
          }
        }
      }
    }
  }
}
</style>