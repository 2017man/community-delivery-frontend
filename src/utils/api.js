// API 配置
const BASE_URL = '/api/v1'

/**
 * 通用请求封装
 */
export function request(options) {
  const token = uni.getStorageSync('rider_token')
  
  return new Promise((resolve, reject) => {
    uni.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        ...(options.header || {}),
      },
      success: (res) => {
        if (res.statusCode === 200 && res.data.code === 200) {
          resolve(res.data)
        } else if (res.statusCode === 401) {
          uni.removeStorageSync('rider_token')
          uni.showToast({ title: '请重新登录', icon: 'none' })
          reject(res.data)
        } else {
          uni.showToast({
            title: res.data.message || '请求失败',
            icon: 'none',
          })
          reject(res.data)
        }
      },
      fail: (err) => {
        uni.showToast({ title: '网络错误', icon: 'none' })
        reject(err)
      },
    })
  })
}

// ===== 用户端 API =====
export const userApi = {
  // 获取服务时段
  getServiceTime: () => request({ url: '/service-time' }),
  // 下单
  createOrder: (data) => request({ url: '/user/orders', method: 'POST', data }),
  // 查询订单列表
  getOrders: (phone) => request({ url: '/user/orders', data: { phone } }),
  // 查询订单详情
  getOrderDetail: (id) => request({ url: `/user/orders/${id}` }),
}

// ===== 配送员 API =====
export const riderApi = {
  // 登录
  login: (data) => request({ url: '/rider/login', method: 'POST', data }),
  // 个人信息
  getProfile: () => request({ url: '/rider/profile' }),
  // 可接单列表
  getAvailableOrders: () => request({ url: '/rider/available-orders' }),
  // 我的订单
  getMyOrders: () => request({ url: '/rider/my-orders' }),
  // 接单
  acceptOrder: (orderId) => request({ url: `/rider/orders/${orderId}/accept`, method: 'POST' }),
  // 更新状态
  updateStatus: (orderId, action) => request({ url: `/rider/orders/${orderId}/status`, method: 'POST', data: { action } }),
  // 标记异常
  reportAbnormal: (orderId, reason) => request({ url: `/rider/orders/${orderId}/abnormal`, method: 'POST', data: { reason } }),
}
