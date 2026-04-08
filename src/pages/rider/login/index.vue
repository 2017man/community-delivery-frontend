<template>
  <view class="container">
    <view class="login-card">
      <text class="title">🚴 配送员登录</text>

      <view class="form-group">
        <text class="label">手机号</text>
        <input class="input" v-model="phone" placeholder="请输入手机号" type="number" maxlength="11" />
      </view>

      <view class="form-group">
        <text class="label">密码</text>
        <input class="input" v-model="password" placeholder="请输入密码" password />
      </view>

      <button class="login-btn" @click="login" :loading="loading">登 录</button>
    </view>
  </view>
</template>

<script>
import { riderApi } from '../../utils/api.js'

export default {
  data() {
    return { phone: '', password: '', loading: false }
  },
  onLoad() {
    // 如果已登录，直接跳转
    const token = uni.getStorageSync('rider_token')
    if (token) {
      uni.redirectTo({ url: '/pages/rider/order-hall/index' })
    }
  },
  methods: {
    async login() {
      if (!this.phone || !this.password) {
        uni.showToast({ title: '请填写手机号和密码', icon: 'none' })
        return
      }
      this.loading = true
      try {
        const res = await riderApi.login({ phone: this.phone, password: this.password })
        uni.setStorageSync('rider_token', res.data.token)
        uni.setStorageSync('rider_info', JSON.stringify(res.data.rider))
        uni.showToast({ title: '登录成功', icon: 'success' })
        setTimeout(() => {
          uni.redirectTo({ url: '/pages/rider/order-hall/index' })
        }, 1000)
      } catch (e) {}
      this.loading = false
    },
  },
}
</script>

<style scoped>
.container { padding: 80rpx 32rpx; }
.login-card { background: #fff; border-radius: 20rpx; padding: 60rpx 40rpx; }
.title { font-size: 40rpx; font-weight: bold; display: block; text-align: center; margin-bottom: 60rpx; }
.form-group { margin-bottom: 36rpx; }
.label { font-size: 28rpx; color: #333; display: block; margin-bottom: 12rpx; }
.input {
  width: 100%; border: 1px solid #ddd; border-radius: 12rpx;
  padding: 24rpx 16rpx; font-size: 28rpx; box-sizing: border-box;
}
.login-btn {
  width: 100%; background: #52c41a; color: #fff; border: none;
  border-radius: 16rpx; font-size: 32rpx; padding: 24rpx 0; margin-top: 20rpx;
}
</style>
