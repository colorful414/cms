// src/api/auth.js
import request from '@/utils/request'

// 用户登录
export const login = (data) => {
  return request({
    url: '/auth/login',
    method: 'post',
    data
  })
}

// 获取用户信息（基础版本）
export const getUserInfo = () => {
  return request({
    url: '/auth/userInfo',
    method: 'get'
  })
}


// 退出登录
export const logout = () => {
  return request({
    url: '/auth/logout',
    method: 'post'
  })
}

// 修改密码
export const changePassword = (data) => {
  return request({
    url: '/auth/change-password',
    method: 'post',
    data
  })
}

// 刷新token
export const refreshToken = (data) => {
  return request({
    url: '/auth/refresh',
    method: 'post',
    data
  })
}

// 用户注册
export const register = (data) => {
  return request({
    url: '/auth/register',
    method: 'post',
    data
  })
}