import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('userToken') || '')
  const userInfo = ref(JSON.parse(localStorage.getItem('userInfo') || '{"id":0,"nickname":"","phone":"","avatar":""}'))

  const isLoggedIn = computed(() => !!token.value)

  const login = (userData) => {
    token.value = userData.token
    userInfo.value = userData.userInfo
    localStorage.setItem('userToken', userData.token)
    localStorage.setItem('userInfo', JSON.stringify(userData.userInfo))
  }

  const logout = () => {
    token.value = ''
    userInfo.value = { id: 0, nickname: '', phone: '', avatar: '' }
    localStorage.removeItem('userToken')
    localStorage.removeItem('userInfo')
  }

  const updateUserInfo = (info) => {
    userInfo.value = { ...userInfo.value, ...info }
    localStorage.setItem('userInfo', JSON.stringify(userInfo.value))
  }

  return {
    token,
    userInfo,
    isLoggedIn,
    login,
    logout,
    updateUserInfo
  }
})