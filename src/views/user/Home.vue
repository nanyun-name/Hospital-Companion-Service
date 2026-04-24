<template>
  <div class="home-page">
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">专业的医院陪诊服务</h1>
        <p class="hero-subtitle">为您的就医之旅提供全程陪伴与帮助</p>
        <div class="search-box">
          <el-input
            v-model="searchKeyword"
            placeholder="搜索医院、科室或服务"
            size="large"
            @keyup.enter="handleSearch"
          >
            <template #append>
              <el-button @click="handleSearch">搜索</el-button>
            </template>
          </el-input>
        </div>
        <div class="hero-actions">
          <el-button type="primary" size="large" @click="$router.push('/ai-chat')">
            🤖 咨询AI助手
          </el-button>
        </div>
        <div class="quick-stats">
          <div class="stat-item">
            <span class="stat-value">1000+</span>
            <span class="stat-label">合作医院</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">5000+</span>
            <span class="stat-label">专业陪诊师</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">50万+</span>
            <span class="stat-label">服务用户</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">98%</span>
            <span class="stat-label">好评率</span>
          </div>
        </div>
      </div>
    </section>

    <section class="services-section">
      <div class="container">
        <div class="section-header">
          <h2>热门服务</h2>
          <p>选择最适合您的陪诊服务</p>
        </div>
        <div class="services-grid">
          <div
            v-for="service in services"
            :key="service.id"
            class="service-card"
            @click="goToBooking(service)"
          >
            <div class="service-icon">{{ service.icon }}</div>
            <h3>{{ service.name }}</h3>
            <p class="service-desc">{{ service.description }}</p>
            <div class="service-price">
              <span class="price">¥{{ service.price }}</span>
              <span class="unit">/{{ service.unit }}</span>
            </div>
            <ul class="service-features">
              <li v-for="(feature, idx) in service.features" :key="idx">{{ feature }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="hospitals-section">
      <div class="container">
        <div class="section-header">
          <h2>推荐医院</h2>
          <router-link to="/hospitals" class="more-link">查看更多 &gt;</router-link>
        </div>
        <div class="hospitals-grid">
          <div
            v-for="hospital in hospitals"
            :key="hospital.id"
            class="hospital-card"
            @click="goToHospital(hospital)"
          >
            <div class="hospital-image">
              <img :src="hospital.image" :alt="hospital.name" />
            </div>
            <div class="hospital-info">
              <h3>{{ hospital.name }}</h3>
              <div class="hospital-tags">
                <el-tag size="small" type="success">{{ hospital.level }}</el-tag>
                <el-tag v-for="tag in hospital.tags.slice(0, 2)" :key="tag" size="small">{{ tag }}</el-tag>
              </div>
              <p class="hospital-address">{{ hospital.address }}</p>
              <div class="hospital-stats">
                <span>科室: {{ hospital.departmentCount }}个</span>
                <span>评分: {{ hospital.rating }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="companions-section">
      <div class="container">
        <div class="section-header">
          <h2>明星陪诊师</h2>
          <router-link to="/companions" class="more-link">查看更多 &gt;</router-link>
        </div>
        <div class="companions-grid">
          <div
            v-for="companion in companions"
            :key="companion.id"
            class="companion-card"
            @click="goToBooking(companion)"
          >
            <div class="companion-avatar">
              <img :src="companion.avatar" :alt="companion.name" />
              <span class="companion-status" :class="companion.status"></span>
            </div>
            <div class="companion-info">
              <h3>{{ companion.name }}</h3>
              <p class="companion-exp">{{ companion.experience }}</p>
              <div class="companion-tags">
                <el-tag v-for="tag in companion.tags.slice(0, 2)" :key="tag" size="small">{{ tag }}</el-tag>
              </div>
              <div class="companion-stats">
                <span class="rating">⭐ {{ companion.rating }}</span>
                <span class="orders">已接 {{ companion.orderCount }} 单</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="process-section">
      <div class="container">
        <div class="section-header">
          <h2>服务流程</h2>
          <p>简单四步，轻松预约陪诊服务</p>
        </div>
        <div class="process-steps">
          <div class="step">
            <div class="step-icon">1</div>
            <h4>选择服务</h4>
            <p>浏览服务类型，选择适合您的陪诊服务</p>
          </div>
          <div class="step">
            <div class="step-icon">2</div>
            <h4>预约陪诊师</h4>
            <p>选择医院和时间，预约专业陪诊师</p>
          </div>
          <div class="step">
            <div class="step-icon">3</div>
            <h4>下单支付</h4>
            <p>确认订单信息，完成支付</p>
          </div>
          <div class="step">
            <div class="step-icon">4</div>
            <h4>享受服务</h4>
            <p>陪诊师全程陪伴，安心就医</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { mockServices, mockHospitals, mockCompanions } from '@/data/mock'

const router = useRouter()
const searchKeyword = ref('')
const services = ref(mockServices)
const hospitals = ref(mockHospitals.slice(0, 4))
const companions = ref(mockCompanions.slice(0, 4))

const handleSearch = () => {
  if (searchKeyword.value) {
    router.push({ path: '/hospitals', query: { keyword: searchKeyword.value } })
  }
}

const goToBooking = (item) => {
  if (item.services) {
    router.push({ path: `/booking/${item.id}`, query: { type: 'companion' } })
  } else {
    router.push({ path: '/booking', query: { serviceId: item.id } })
  }
}

const goToHospital = (hospital) => {
  router.push(`/hospital/${hospital.id}`)
}

onMounted(() => {
})
</script>

<style lang="scss" scoped>
.home-page {
  .hero {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 80px 0;
    color: #fff;
    text-align: center;

    .hero-content {
      max-width: 800px;
      margin: 0 auto;
      padding: 0 20px;
    }

    .hero-title {
      font-size: 42px;
      font-weight: 700;
      margin-bottom: 15px;
    }

    .hero-subtitle {
      font-size: 18px;
      opacity: 0.9;
      margin-bottom: 40px;
    }

    .search-box {
          max-width: 500px;
          margin: 0 auto 30px;
        }

        .hero-actions {
          margin-bottom: 30px;
        }

    .quick-stats {
      display: flex;
      justify-content: center;
      gap: 60px;

      .stat-item {
        text-align: center;

        .stat-value {
          display: block;
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 5px;
        }

        .stat-label {
          font-size: 14px;
          opacity: 0.85;
        }
      }
    }
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;

    h2 {
      font-size: 26px;
      color: #333;
    }

    p {
      color: #666;
      margin-top: 5px;
    }

    .more-link {
      color: #667eea;
      font-size: 14px;

      &:hover {
        text-decoration: underline;
      }
    }
  }

  .services-section,
  .hospitals-section,
  .companions-section,
  .process-section {
    padding: 60px 0;
  }

  .services-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;

    .service-card {
      background: #fff;
      border-radius: 12px;
      padding: 25px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
      cursor: pointer;
      transition: all 0.3s;

      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
      }

      .service-icon {
        font-size: 40px;
        margin-bottom: 15px;
      }

      h3 {
        font-size: 18px;
        color: #333;
        margin-bottom: 10px;
      }

      .service-desc {
        font-size: 13px;
        color: #666;
        margin-bottom: 15px;
        line-height: 1.5;
      }

      .service-price {
        margin-bottom: 15px;

        .price {
          font-size: 24px;
          color: #f56c6c;
          font-weight: 600;
        }

        .unit {
          font-size: 14px;
          color: #999;
        }
      }

      .service-features {
        list-style: none;

        li {
          font-size: 13px;
          color: #666;
          padding: 4px 0;
          position: relative;
          padding-left: 15px;

          &::before {
            content: '✓';
            position: absolute;
            left: 0;
            color: #67c23a;
          }
        }
      }
    }
  }

  .hospitals-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;

    .hospital-card {
      background: #fff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
      cursor: pointer;
      transition: all 0.3s;
      display: flex;

      &:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
      }

      .hospital-image {
        width: 180px;
        height: 150px;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .hospital-info {
        flex: 1;
        padding: 20px;

        h3 {
          font-size: 18px;
          color: #333;
          margin-bottom: 10px;
        }

        .hospital-tags {
          display: flex;
          gap: 8px;
          margin-bottom: 10px;
        }

        .hospital-address {
          font-size: 13px;
          color: #666;
          margin-bottom: 10px;
        }

        .hospital-stats {
          display: flex;
          gap: 20px;
          font-size: 13px;
          color: #999;
        }
      }
    }
  }

  .companions-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;

    .companion-card {
      background: #fff;
      border-radius: 12px;
      padding: 25px 20px;
      text-align: center;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
      cursor: pointer;
      transition: all 0.3s;

      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
      }

      .companion-avatar {
        position: relative;
        width: 80px;
        height: 80px;
        margin: 0 auto 15px;

        img {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
        }

        .companion-status {
          position: absolute;
          bottom: 0;
          right: 0;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          border: 2px solid #fff;

          &.available {
            background: #67c23a;
          }

          &.busy {
            background: #e6a23c;
          }

          &.offline {
            background: #909399;
          }
        }
      }

      .companion-info {
        h3 {
          font-size: 16px;
          color: #333;
          margin-bottom: 5px;
        }

        .companion-exp {
          font-size: 13px;
          color: #999;
          margin-bottom: 10px;
        }

        .companion-tags {
          display: flex;
          justify-content: center;
          gap: 5px;
          margin-bottom: 10px;
        }

        .companion-stats {
          display: flex;
          justify-content: center;
          gap: 15px;
          font-size: 13px;

          .rating {
            color: #f56c6c;
          }

          .orders {
            color: #666;
          }
        }
      }
    }
  }

  .process-steps {
    display: flex;
    justify-content: space-between;
    position: relative;

    &::before {
      content: '';
      position: absolute;
      top: 35px;
      left: 80px;
      right: 80px;
      height: 2px;
      background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
    }

    .step {
      text-align: center;
      position: relative;
      z-index: 1;

      .step-icon {
        width: 70px;
        height: 70px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        font-size: 24px;
        font-weight: 600;
        margin: 0 auto 20px;
      }

      h4 {
        font-size: 16px;
        color: #333;
        margin-bottom: 8px;
      }

      p {
        font-size: 13px;
        color: #666;
        max-width: 150px;
        margin: 0 auto;
      }
    }
  }
}
</style>