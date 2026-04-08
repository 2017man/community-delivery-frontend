<template>
  <view class="container">
    <view class="header">
      <text class="title">📦 小区代送</text>
      <text class="subtitle">快递最后100米，帮您送到家门口</text>
    </view>

    <view class="card-group">
      <view class="card user-card" @click="goTo('/pages/user/order-create/index')">
        <text class="card-icon">📮</text>
        <text class="card-title">我要寄件</text>
        <text class="card-desc">填写信息，一键下单</text>
      </view>

      <view class="card user-card" @click="goTo('/pages/user/order-list/index')">
        <text class="card-icon">📋</text>
        <text class="card-title">我的订单</text>
        <text class="card-desc">查看配送进度</text>
      </view>
    </view>

    <view class="divider">
      <text class="divider-text">—— 配送员入口 ——</text>
    </view>

    <view class="card rider-card" @click="goTo('/pages/rider/login/index')">
      <text class="card-icon">🚴</text>
      <text class="card-title">配送员登录</text>
      <text class="card-desc">接单配送，赚取收入</text>
    </view>

    <view class="info-box">
      <text class="info-title">📌 服务时段</text>
      <text class="info-item">工作日：19:00 - 21:00</text>
      <text class="info-item">周末：13:00 - 14:00 / 19:00 - 21:00</text>
      <text class="info-item">配送费：2元/单</text>
    </view>
  </view>
</template>

<script>
export default {
  methods: {
    goTo(url) {
      uni.navigateTo({ url })
    },
  },
}
</script>

<style scoped>
.container { padding: 40rpx 32rpx; }
.header { text-align: center; margin-bottom: 60rpx; }
.title { font-size: 48rpx; font-weight: bold; display: block; }
.subtitle { font-size: 28rpx; color: #888; margin-top: 12rpx; display: block; }

.card-group { display: flex; gap: 24rpx; margin-bottom: 32rpx; }
.card {
  flex: 1; background: #fff; border-radius: 20rpx; padding: 40rpx 24rpx;
  text-align: center; box-shadow: 0 4rpx 16rpx rgba(0,0,0,0.06);
}
.card-icon { font-size: 56rpx; display: block; margin-bottom: 16rpx; }
.card-title { font-size: 32rpx; font-weight: bold; display: block; }
.card-desc { font-size: 24rpx; color: #999; margin-top: 8rpx; display: block; }

.rider-card { background: #e6f7ff; margin-bottom: 40rpx; }

.divider { text-align: center; margin: 32rpx 0; }
.divider-text { font-size: 24rpx; color: #ccc; }

.info-box {
  background: #fffbe6; border-radius: 16rpx; padding: 32rpx;
  border-left: 6rpx solid #faad14;
}
.info-title { font-size: 28rpx; font-weight: bold; display: block; margin-bottom: 16rpx; }
.info-item { font-size: 26rpx; color: #666; display: block; margin-bottom: 8rpx; }
</style>
