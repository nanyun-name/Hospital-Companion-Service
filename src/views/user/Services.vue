<template>
  <div class="services-page">
    <div class="page-header">
      <div class="container">
        <h1>服务项目</h1>
        <p>选择最适合您的陪诊服务类型</p>
      </div>
    </div>

    <div class="container">
      <div class="services-grid">
        <div
          v-for="service in services"
          :key="service.id"
          class="service-card"
        >
          <div class="service-header">
            <span class="service-icon">{{ service.icon }}</span>
            <div class="service-title">
              <h3>{{ service.name }}</h3>
              <p>{{ service.duration }}</p>
            </div>
            <div class="service-price">
              <span class="price">¥{{ service.price }}</span>
              <span class="unit">/{{ service.unit }}</span>
            </div>
          </div>
          <p class="service-desc">{{ service.description }}</p>
          <ul class="service-features">
            <li v-for="(feature, idx) in service.features" :key="idx">
              <span class="check-icon">✓</span>
              {{ feature }}
            </li>
          </ul>
          <div class="service-actions">
            <el-button type="primary" @click="goToBooking(service)">立即预约</el-button>
            <el-button @click="showDetail(service)">了解更多</el-button>
          </div>
        </div>
      </div>

      <el-dialog v-model="detailVisible" :title="currentService?.name" width="600px">
        <div v-if="currentService">
          <p class="detail-desc">{{ currentService.description }}</p>
          <h4>服务内容</h4>
          <ul class="detail-features">
            <li v-for="(feature, idx) in currentService.features" :key="idx">{{ feature }}</li>
          </ul>
          <div class="detail-info">
            <div class="info-item">
              <span class="label">服务时长：</span>
              <span>{{ currentService.duration }}</span>
            </div>
            <div class="info-item">
              <span class="label">服务价格：</span>
              <span class="price">¥{{ currentService.price }}/{{ currentService.unit }}</span>
            </div>
          </div>
        </div>
        <template #footer>
          <el-button @click="detailVisible = false">关闭</el-button>
          <el-button type="primary" @click="goToBooking(currentService)">立即预约</el-button>
        </template>
      </el-dialog>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { mockServices } from '@/data/mock'

const router = useRouter()
const services = ref(mockServices)
const detailVisible = ref(false)
const currentService = ref(null)

const goToBooking = (service) => {
  router.push({ path: '/booking', query: { serviceId: service.id } })
}

const showDetail = (service) => {
  currentService.value = service
  detailVisible.value = true
}
</script>

<style lang="scss" scoped>
.services-page {
  .page-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 40px 0;
    color: #fff;

    h1 {
      font-size: 28px;
      margin-bottom: 8px;
    }

    p {
      font-size: 14px;
      opacity: 0.9;
    }
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 30px 20px;
  }

  .services-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 25px;

    .service-card {
      background: #fff;
      border-radius: 16px;
      padding: 30px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

      .service-header {
        display: flex;
        align-items: center;
        margin-bottom: 20px;

        .service-icon {
          font-size: 50px;
          margin-right: 20px;
        }

        .service-title {
          flex: 1;

          h3 {
            font-size: 22px;
            color: #333;
            margin-bottom: 5px;
          }

          p {
            font-size: 14px;
            color: #999;
          }
        }

        .service-price {
          text-align: right;

          .price {
            font-size: 28px;
            color: #f56c6c;
            font-weight: 600;
          }

          .unit {
            font-size: 14px;
            color: #999;
          }
        }
      }

      .service-desc {
        font-size: 14px;
        color: #666;
        line-height: 1.6;
        margin-bottom: 20px;
      }

      .service-features {
        list-style: none;
        margin-bottom: 25px;

        li {
          padding: 8px 0;
          font-size: 14px;
          color: #666;
          display: flex;
          align-items: center;

          .check-icon {
            color: #67c23a;
            margin-right: 10px;
            font-weight: bold;
          }
        }
      }

      .service-actions {
        display: flex;
        gap: 15px;

        .el-button {
          flex: 1;
        }
      }
    }
  }

  .detail-desc {
    font-size: 14px;
    color: #666;
    line-height: 1.6;
    margin-bottom: 20px;
  }

  h4 {
    font-size: 16px;
    color: #333;
    margin-bottom: 15px;
  }

  .detail-features {
    list-style: none;
    margin-bottom: 20px;

    li {
      padding: 8px 0;
      font-size: 14px;
      color: #666;

      &::before {
        content: '•';
        color: #667eea;
        margin-right: 10px;
      }
    }
  }

  .detail-info {
    background: #f5f7fa;
    padding: 15px;
    border-radius: 8px;

    .info-item {
      display: flex;
      padding: 8px 0;

      .label {
        color: #999;
        width: 100px;
      }

      .price {
        color: #f56c6c;
        font-weight: 600;
      }
    }
  }
}
</style>