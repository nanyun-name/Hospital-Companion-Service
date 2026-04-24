<template>
  <div class="companions-page">
    <div class="page-header">
      <div class="container">
        <h1>选择陪诊师</h1>
        <p>专业、贴心的陪诊服务，让就医更轻松</p>
      </div>
    </div>

    <div class="container">
      <div class="filter-bar">
        <el-select v-model="hospitalFilter" placeholder="选择医院" style="width: 200px" @change="handleFilter">
          <el-option label="全部医院" value="" />
          <el-option v-for="h in hospitals" :key="h.id" :label="h.name" :value="h.id" />
        </el-select>
        <el-select v-model="serviceFilter" placeholder="服务类型" style="width: 150px" @change="handleFilter">
          <el-option label="全部服务" value="" />
          <el-option v-for="s in services" :key="s.id" :label="s.name" :value="s.id" />
        </el-select>
        <el-select v-model="statusFilter" placeholder="陪诊师状态" style="width: 150px" @change="handleFilter">
          <el-option label="全部状态" value="" />
          <el-option label="可预约" value="available" />
          <el-option label="忙碌中" value="busy" />
        </el-select>
      </div>

      <div class="companions-grid">
        <div
          v-for="companion in filteredCompanions"
          :key="companion.id"
          class="companion-card"
          @click="goToBooking(companion)"
        >
          <div class="card-header">
            <div class="avatar-wrapper">
              <img :src="companion.avatar" :alt="companion.name" />
              <span class="status-badge" :class="companion.status">
                {{ companion.status === 'available' ? '可预约' : '忙碌中' }}
              </span>
            </div>
            <div class="basic-info">
              <h3>{{ companion.name }}</h3>
              <p class="age-gender">{{ companion.age }}岁 / {{ companion.gender }}</p>
              <p class="hospital">{{ companion.hospital }}</p>
            </div>
          </div>
          <div class="card-body">
            <div class="tags">
              <el-tag v-for="tag in companion.tags" :key="tag" size="small">{{ tag }}</el-tag>
            </div>
            <p class="experience">📋 {{ companion.experience }}</p>
            <div class="services">
              <span
                v-for="serviceId in companion.services"
                :key="serviceId"
                class="service-badge"
              >
                {{ getServiceName(serviceId) }}
              </span>
            </div>
          </div>
          <div class="card-footer">
            <div class="stats">
              <span class="rating">⭐ {{ companion.rating }}</span>
              <span class="orders">已接 {{ companion.orderCount }} 单</span>
            </div>
            <el-button type="primary" size="small" :disabled="companion.status !== 'available'">
              立即预约
            </el-button>
          </div>
        </div>
      </div>

      <el-empty v-if="filteredCompanions.length === 0" description="暂无符合条件的陪诊师" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { mockCompanions, mockHospitals, mockServices } from '@/data/mock'

const router = useRouter()
const companions = ref(mockCompanions)
const hospitals = ref(mockHospitals)
const services = ref(mockServices)
const hospitalFilter = ref('')
const serviceFilter = ref('')
const statusFilter = ref('')

const filteredCompanions = computed(() => {
  let result = companions.value
  if (hospitalFilter.value) {
    const hospital = hospitals.value.find(h => h.id === hospitalFilter.value)
    if (hospital) {
      result = result.filter(c => c.hospital === hospital.name)
    }
  }
  if (serviceFilter.value) {
    result = result.filter(c => c.services.includes(serviceFilter.value))
  }
  if (statusFilter.value) {
    result = result.filter(c => c.status === statusFilter.value)
  }
  return result
})

const getServiceName = (serviceId) => {
  const service = services.value.find(s => s.id === serviceId)
  return service ? service.name : ''
}

const handleFilter = () => {
}

const goToBooking = (companion) => {
  if (companion.status === 'available') {
    router.push(`/booking/${companion.id}`)
  }
}

onMounted(() => {
})
</script>

<style lang="scss" scoped>
.companions-page {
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

  .filter-bar {
    display: flex;
    gap: 15px;
    margin-bottom: 30px;
  }

  .companions-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;

    .companion-card {
      background: #fff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
      cursor: pointer;
      transition: all 0.3s;

      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
      }

      .card-header {
        padding: 25px 20px;
        text-align: center;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: #fff;

        .avatar-wrapper {
          position: relative;
          width: 80px;
          height: 80px;
          margin: 0 auto 15px;

          img {
            width: 100%;
            height: 100%;
            border-radius: 50%;
            object-fit: cover;
            border: 3px solid #fff;
          }

          .status-badge {
            position: absolute;
            bottom: -5px;
            left: 50%;
            transform: translateX(-50%);
            padding: 2px 10px;
            border-radius: 10px;
            font-size: 11px;
            white-space: nowrap;

            &.available {
              background: #67c23a;
            }

            &.busy {
              background: #e6a23c;
            }
          }
        }

        .basic-info {
          h3 {
            font-size: 18px;
            margin-bottom: 5px;
          }

          .age-gender {
            font-size: 13px;
            opacity: 0.85;
            margin-bottom: 3px;
          }

          .hospital {
            font-size: 12px;
            opacity: 0.75;
          }
        }
      }

      .card-body {
        padding: 15px 20px;

        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 5px;
          margin-bottom: 12px;
        }

        .experience {
          font-size: 13px;
          color: #666;
          margin-bottom: 12px;
        }

        .services {
          display: flex;
          flex-wrap: wrap;
          gap: 5px;

          .service-badge {
            padding: 2px 8px;
            background: #f0f2f5;
            border-radius: 4px;
            font-size: 12px;
            color: #666;
          }
        }
      }

      .card-footer {
        padding: 15px 20px;
        border-top: 1px solid #eee;
        display: flex;
        align-items: center;
        justify-content: space-between;

        .stats {
          .rating {
            color: #f56c6c;
            font-size: 14px;
            margin-right: 10px;
          }

          .orders {
            color: #999;
            font-size: 12px;
          }
        }
      }
    }
  }
}
</style>