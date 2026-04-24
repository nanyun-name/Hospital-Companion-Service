<template>
  <div class="hospitals-page">
    <div class="page-header">
      <div class="container">
        <h1>选择医院</h1>
        <p>浏览合作医院，选择您需要的陪诊服务</p>
      </div>
    </div>

    <div class="container">
      <div class="filter-bar">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索医院名称"
          style="width: 300px"
          @change="handleSearch"
        />
        <el-select v-model="levelFilter" placeholder="医院等级" style="width: 150px" @change="handleFilter">
          <el-option label="全部" value="" />
          <el-option label="三级甲等" value="三级甲等" />
          <el-option label="三级医院" value="三级医院" />
          <el-option label="二级医院" value="二级医院" />
        </el-select>
      </div>

      <div class="hospitals-list">
        <div
          v-for="hospital in filteredHospitals"
          :key="hospital.id"
          class="hospital-item"
          @click="goToDetail(hospital)"
        >
          <div class="hospital-image">
            <img :src="hospital.image" :alt="hospital.name" />
          </div>
          <div class="hospital-content">
            <div class="hospital-header">
              <h3>{{ hospital.name }}</h3>
              <el-tag type="success" size="small">{{ hospital.level }}</el-tag>
            </div>
            <div class="hospital-tags">
              <el-tag v-for="tag in hospital.tags" :key="tag" size="small" type="info">{{ tag }}</el-tag>
            </div>
            <p class="hospital-address">📍 {{ hospital.address }}</p>
            <p class="hospital-phone">📞 {{ hospital.phone }}</p>
            <div class="hospital-footer">
              <span class="rating">⭐ {{ hospital.rating }}</span>
              <span class="departments">🏥 {{ hospital.departmentCount }} 个科室</span>
              <el-button type="primary" size="small">预约陪诊</el-button>
            </div>
          </div>
        </div>
      </div>

      <el-empty v-if="filteredHospitals.length === 0" description="暂无医院数据" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { mockHospitals } from '@/data/mock'

const router = useRouter()
const route = useRoute()
const searchKeyword = ref('')
const levelFilter = ref('')
const hospitals = ref(mockHospitals)

const filteredHospitals = computed(() => {
  let result = hospitals.value
  if (searchKeyword.value) {
    result = result.filter(h =>
      h.name.includes(searchKeyword.value) ||
      h.address.includes(searchKeyword.value)
    )
  }
  if (levelFilter.value) {
    result = result.filter(h => h.level === levelFilter.value)
  }
  return result
})

const handleSearch = () => {
}

const handleFilter = () => {
}

const goToDetail = (hospital) => {
  router.push(`/hospital/${hospital.id}`)
}

onMounted(() => {
  if (route.query.keyword) {
    searchKeyword.value = route.query.keyword
  }
})
</script>

<style lang="scss" scoped>
.hospitals-page {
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

  .hospitals-list {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .hospital-item {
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
      width: 200px;
      height: 180px;
      overflow: hidden;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    .hospital-content {
      flex: 1;
      padding: 20px;

      .hospital-header {
        display: flex;
        align-items: center;
        gap: 15px;
        margin-bottom: 12px;

        h3 {
          font-size: 20px;
          color: #333;
        }
      }

      .hospital-tags {
        display: flex;
        gap: 8px;
        margin-bottom: 12px;
      }

      .hospital-address,
      .hospital-phone {
        font-size: 14px;
        color: #666;
        margin-bottom: 8px;
      }

      .hospital-footer {
        display: flex;
        align-items: center;
        gap: 20px;
        margin-top: 15px;

        .rating {
          color: #f56c6c;
          font-size: 14px;
        }

        .departments {
          color: #666;
          font-size: 14px;
        }

        .el-button {
          margin-left: auto;
        }
      }
    }
  }
}
</style>