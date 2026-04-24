<template>
  <div class="hospital-detail-page">
    <div class="hospital-banner">
      <img :src="hospital.image" :alt="hospital.name" />
      <div class="banner-overlay">
        <div class="container">
          <h1>{{ hospital.name }}</h1>
          <div class="banner-tags">
            <el-tag type="success">{{ hospital.level }}</el-tag>
            <el-tag v-for="tag in hospital.tags" :key="tag">{{ tag }}</el-tag>
          </div>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="content-wrapper">
        <div class="main-content">
          <el-card class="info-card">
            <template #header>
              <span>医院简介</span>
            </template>
            <p>{{ hospital.description || '北京协和医院是集医疗、教学、科研于一体的大型三级甲等综合医院，是国家卫生健康委指定的全国疑难重症诊治指导中心。' }}</p>
          </el-card>

          <el-card class="info-card">
            <template #header>
              <span>科室信息</span>
            </template>
            <div class="departments-grid">
              <div v-for="dept in departments" :key="dept" class="department-item">
                {{ dept }}
              </div>
            </div>
          </el-card>

          <el-card class="info-card">
            <template #header>
              <span>推荐陪诊师</span>
            </template>
            <div class="companions-list">
              <div
                v-for="companion in companions"
                :key="companion.id"
                class="companion-item"
                @click="goToBooking(companion)"
              >
                <img :src="companion.avatar" :alt="companion.name" />
                <div class="companion-info">
                  <h4>{{ companion.name }}</h4>
                  <p>{{ companion.experience }}</p>
                  <div class="companion-tags">
                    <el-tag v-for="tag in companion.tags.slice(0, 2)" :key="tag" size="small">{{ tag }}</el-tag>
                  </div>
                </div>
                <div class="companion-action">
                  <span class="rating">⭐ {{ companion.rating }}</span>
                  <el-button type="primary" size="small">预约</el-button>
                </div>
              </div>
            </div>
          </el-card>
        </div>

        <div class="sidebar">
          <el-card class="service-card">
            <template #header>
              <span>选择服务</span>
            </template>
            <div class="services-list">
              <div
                v-for="service in services"
                :key="service.id"
                class="service-item"
                :class="{ active: selectedService === service.id }"
                @click="selectedService = service.id"
              >
                <div class="service-icon">{{ service.icon }}</div>
                <div class="service-info">
                  <h4>{{ service.name }}</h4>
                  <p class="service-price">¥{{ service.price }}/{{ service.unit }}</p>
                </div>
              </div>
            </div>
            <div class="service-action">
              <el-button type="primary" size="large" @click="goToBooking">立即预约</el-button>
            </div>
          </el-card>

          <el-card class="contact-card">
            <template #header>
              <span>联系方式</span>
            </template>
            <div class="contact-item">
              <span class="label">地址：</span>
              <span>{{ hospital.address }}</span>
            </div>
            <div class="contact-item">
              <span class="label">电话：</span>
              <span>{{ hospital.phone }}</span>
            </div>
          </el-card>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { mockHospitals, mockServices, mockCompanions } from '@/data/mock'

const router = useRouter()
const route = useRoute()
const hospital = ref({})
const services = ref(mockServices)
const companions = ref(mockCompanions)
const selectedService = ref(1)
const departments = ref([
  '内科', '外科', '儿科', '妇产科', '骨科', '眼科', '耳鼻喉科', '口腔科',
  '皮肤科', '神经内科', '神经外科', '心血管内科', '呼吸内科', '消化内科',
  '肿瘤科', '中医科', '康复医学科', '麻醉科', '医学影像科', '检验科'
])

onMounted(() => {
  const id = parseInt(route.params.id)
  hospital.value = mockHospitals.find(h => h.id === id) || mockHospitals[0]
})

const goToBooking = (companion) => {
  if (companion) {
    router.push(`/booking/${companion.id}?serviceId=${selectedService.value}`)
  } else {
    router.push(`/booking?serviceId=${selectedService.value}`)
  }
}
</script>

<style lang="scss" scoped>
.hospital-detail-page {
  .hospital-banner {
    position: relative;
    height: 300px;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .banner-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7));
      display: flex;
      align-items: flex-end;
      padding-bottom: 40px;

      .container {
        color: #fff;

        h1 {
          font-size: 32px;
          margin-bottom: 15px;
        }

        .banner-tags {
          display: flex;
          gap: 10px;
        }
      }
    }
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 30px 20px;
  }

  .content-wrapper {
    display: flex;
    gap: 30px;

    .main-content {
      flex: 1;

      .info-card {
        margin-bottom: 20px;

        p {
          line-height: 1.8;
          color: #666;
        }

        .departments-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 10px;

          .department-item {
            padding: 10px;
            background: #f5f7fa;
            border-radius: 6px;
            text-align: center;
            font-size: 14px;
            color: #666;
          }
        }

        .companions-list {
          .companion-item {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 15px;
            border-bottom: 1px solid #eee;
            cursor: pointer;
            transition: background 0.3s;

            &:hover {
              background: #f5f7fa;
            }

            &:last-child {
              border-bottom: none;
            }

            img {
              width: 60px;
              height: 60px;
              border-radius: 50%;
              object-fit: cover;
            }

            .companion-info {
              flex: 1;

              h4 {
                font-size: 16px;
                color: #333;
                margin-bottom: 5px;
              }

              p {
                font-size: 13px;
                color: #999;
                margin-bottom: 5px;
              }

              .companion-tags {
                display: flex;
                gap: 5px;
              }
            }

            .companion-action {
              text-align: right;

              .rating {
                display: block;
                color: #f56c6c;
                margin-bottom: 10px;
              }
            }
          }
        }
      }
    }

    .sidebar {
      width: 350px;

      .service-card {
        margin-bottom: 20px;

        .services-list {
          .service-item {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 15px;
            border: 1px solid #eee;
            border-radius: 8px;
            margin-bottom: 10px;
            cursor: pointer;
            transition: all 0.3s;

            &.active,
            &:hover {
              border-color: #667eea;
              background: #f5f7fa;
            }

            .service-icon {
              font-size: 30px;
            }

            .service-info {
              flex: 1;

              h4 {
                font-size: 15px;
                color: #333;
                margin-bottom: 5px;
              }

              .service-price {
                color: #f56c6c;
                font-size: 14px;
              }
            }
          }
        }

        .service-action {
          margin-top: 20px;

          .el-button {
            width: 100%;
          }
        }
      }

      .contact-card {
        .contact-item {
          display: flex;
          padding: 10px 0;
          font-size: 14px;

          .label {
            color: #999;
            width: 50px;
          }

          span:last-child {
            color: #666;
          }
        }
      }
    }
  }
}
</style>