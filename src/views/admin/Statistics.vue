<template>
  <div class="admin-statistics-page">
    <div class="page-header">
      <h1>数据统计</h1>
      <el-radio-group v-model="timeRange" @change="handleTimeChange">
        <el-radio-button label="today">今日</el-radio-button>
        <el-radio-button label="week">本周</el-radio-button>
        <el-radio-button label="month">本月</el-radio-button>
        <el-radio-button label="year">本年</el-radio-button>
      </el-radio-group>
    </div>

    <div class="stats-overview">
      <el-card class="stat-card">
        <div class="stat-header">
          <span class="label">订单总数</span>
          <span class="icon">📋</span>
        </div>
        <div class="stat-value">{{ stats.totalOrders }}</div>
        <div class="stat-trend up">↑ 12% 较上期</div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-header">
          <span class="label">总收入</span>
          <span class="icon">💰</span>
        </div>
        <div class="stat-value">¥{{ stats.totalRevenue.toLocaleString() }}</div>
        <div class="stat-trend up">↑ 8% 较上期</div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-header">
          <span class="label">用户总数</span>
          <span class="icon">👥</span>
        </div>
        <div class="stat-value">{{ stats.totalUsers.toLocaleString() }}</div>
        <div class="stat-trend up">↑ 15% 较上期</div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-header">
          <span class="label">陪诊师总数</span>
          <span class="icon">👩‍⚕️</span>
        </div>
        <div class="stat-value">{{ stats.totalCompanions }}</div>
        <div class="stat-trend">持平</div>
      </el-card>
    </div>

    <div class="charts-grid">
      <el-card class="chart-card">
        <template #header>
          <span>订单趋势</span>
        </template>
        <div class="chart">
          <div class="chart-bars">
            <div v-for="(value, idx) in orderData" :key="idx" class="bar-group">
              <div class="bar" :style="{ height: (value / maxOrderValue * 100) + '%' }"></div>
              <span class="bar-label">{{ orderLabels[idx] }}</span>
            </div>
          </div>
        </div>
      </el-card>

      <el-card class="chart-card">
        <template #header>
          <span>服务类型占比</span>
        </template>
        <div class="pie-chart">
          <div v-for="(item, idx) in serviceDistribution" :key="idx" class="pie-item">
            <div class="pie-color" :style="{ background: item.color }"></div>
            <span class="pie-label">{{ item.name }}</span>
            <span class="pie-value">{{ item.percent }}%</span>
          </div>
        </div>
      </el-card>

      <el-card class="chart-card wide">
        <template #header>
          <span>医院订单排名</span>
        </template>
        <el-table :data="hospitalRanking" style="width: 100%">
          <el-table-column type="index" label="排名" width="60" />
          <el-table-column prop="name" label="医院名称" />
          <el-table-column prop="orderCount" label="订单数" width="100" />
          <el-table-column prop="revenue" label="收入" width="120">
            <template #default="{ row }">
              ¥{{ row.revenue.toLocaleString() }}
            </template>
          </el-table-column>
          <el-table-column label="趋势" width="150">
            <template #default="{ row }">
              <div class="trend-bar">
                <div class="trend-fill" :style="{ width: (row.revenue / maxRevenue * 100) + '%', background: row.color }"></div>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </div>

    <el-card class="table-card">
      <template #header>
        <span>陪诊师业绩排行</span>
      </template>
      <el-table :data="companionRanking">
        <el-table-column type="index" label="排名" width="60" />
        <el-table-column label="陪诊师" width="180">
          <template #default="{ row }">
            <div class="companion-cell">
              <img :src="row.avatar" class="avatar" />
              <span>{{ row.name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="hospital" label="所属医院" />
        <el-table-column prop="orderCount" label="完成订单" />
        <el-table-column prop="rating" label="评分">
          <template #default="{ row }">
            ⭐ {{ row.rating }}
          </template>
        </el-table-column>
        <el-table-column prop="revenue" label="创造收入">
          <template #default="{ row }">
            <span style="color: #f56c6c">¥{{ row.revenue.toLocaleString() }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const timeRange = ref('month')

const stats = ref({
  totalOrders: 12580,
  totalRevenue: 2568000,
  totalUsers: 52800,
  totalCompanions: 86
})

const orderLabels = ['1月', '2月', '3月', '4月', '5月', '6月']
const orderData = [1200, 1580, 1890, 2100, 2350, 2680]
const maxOrderValue = computed(() => Math.max(...orderData))

const serviceDistribution = ref([
  { name: '全程陪诊', percent: 45, color: '#667eea' },
  { name: 'VIP陪诊', percent: 25, color: '#764ba2' },
  { name: '代跑腿', percent: 20, color: '#f093fb' },
  { name: '夜间陪诊', percent: 10, color: '#4facfe' }
])

const hospitalRanking = ref([
  { name: '北京协和医院', orderCount: 2560, revenue: 512000, color: '#667eea' },
  { name: '中国人民解放军总医院', orderCount: 1980, revenue: 396000, color: '#764ba2' },
  { name: '复旦大学附属华山医院', orderCount: 1650, revenue: 330000, color: '#f093fb' },
  { name: '上海交通大学医学院附属瑞金医院', orderCount: 1420, revenue: 284000, color: '#4facfe' },
  { name: '中山大学附属第一医院', orderCount: 1180, revenue: 236000, color: '#43e97b' }
])
const maxRevenue = computed(() => Math.max(...hospitalRanking.value.map(h => h.revenue)))

const companionRanking = ref([
  { name: '李护士', avatar: 'https://picsum.photos/40/40?random=40', hospital: '北京协和医院', orderCount: 328, rating: 4.9, revenue: 65600 },
  { name: '张老师', avatar: 'https://picsum.photos/40/40?random=41', hospital: '中国人民解放军总医院', orderCount: 412, rating: 4.9, revenue: 82400 },
  { name: '王阿姨', avatar: 'https://picsum.photos/40/40?random=42', hospital: '北京协和医院', orderCount: 256, rating: 4.8, revenue: 51200 },
  { name: '刘姐', avatar: 'https://picsum.photos/40/40?random=43', hospital: '复旦大学附属华山医院', orderCount: 189, rating: 4.7, revenue: 37800 }
])

const handleTimeChange = () => {
}
</script>

<style lang="scss" scoped>
.admin-statistics-page {
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    h1 { font-size: 22px; color: #333; }
  }

  .stats-overview {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    margin-bottom: 20px;

    .stat-card {
      .stat-header {
        display: flex;
        justify-content: space-between;
        .label { font-size: 14px; color: #999; }
        .icon { font-size: 24px; }
      }
      .stat-value { font-size: 28px; font-weight: 600; color: #333; margin: 15px 0; }
      .stat-trend { font-size: 13px; &.up { color: #67c23a; } }
    }
  }

  .charts-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
    margin-bottom: 20px;

    .chart-card {
      &.wide { grid-column: 1 / -1; }
      .chart {
        height: 250px;
        .chart-bars {
          display: flex;
          align-items: flex-end;
          justify-content: space-around;
          height: 100%;
          padding-top: 50px;
          .bar-group {
            display: flex;
            flex-direction: column;
            align-items: center;
            height: 100%;
            justify-content: flex-end;
            .bar {
              width: 50px;
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              border-radius: 6px 6px 0 0;
              transition: height 0.5s;
            }
            .bar-label { margin-top: 10px; font-size: 12px; color: #999; }
          }
        }
      }
      .pie-chart {
        .pie-item {
          display: flex;
          align-items: center;
          padding: 10px 0;
          .pie-color { width: 16px; height: 16px; border-radius: 4px; margin-right: 12px; }
          .pie-label { flex: 1; font-size: 14px; color: #333; }
          .pie-value { font-size: 14px; color: #666; }
        }
      }
      .trend-bar {
        width: 100px;
        height: 8px;
        background: #f0f2f5;
        border-radius: 4px;
        overflow: hidden;
        .trend-fill { height: 100%; border-radius: 4px; }
      }
    }
  }

  .table-card {
    .companion-cell {
      display: flex;
      align-items: center;
      .avatar { width: 35px; height: 35px; border-radius: 50%; margin-right: 10px; }
    }
  }
}
</style>