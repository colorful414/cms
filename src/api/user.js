// src/api/user.js
import request from '@/utils/request'

// 获取用户完整信息（包含角色权限）
export const getUserWithPermissions = () => {
  return request({
    url: '/user/profile', // 或者创建新的接口
    method: 'get'
  })
}

// 获取用户列表
export const getUserList = (params) => {
  return request({
    url: '/user',
    method: 'get',
    params
  })
}

// 获取用户详情
export const getUserDetail = (id) => {
  return request({
    url: `/user/${id}`,
    method: 'get'
  })
}

// 创建用户
export const createUser = (data) => {
  return request({
    url: '/user',
    method: 'post',
    data
  })
}

// 更新用户
export const updateUser = (id, data) => {
  return request({
    url: `/user/${id}`,
    method: 'put',
    data
  })
}

// 删除用户
export const deleteUser = (id) => {
  return request({
    url: `/user/${id}`,
    method: 'delete'
  })
}

// 重置用户密码
export const resetUserPassword = (id, data) => {
  return request({
    url: `/user/${id}/reset-password`,
    method: 'post',
    data
  })
}

// 更新用户状态
export const updateUserStatus = (id, status) => {
  return request({
    url: `/user/${id}/status`,
    method: 'put',
    data: { status }
  })
}