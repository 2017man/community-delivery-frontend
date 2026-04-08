<template>
  <view class="container">
    <view class="search-bar">
      <input class="input" v-model="phone" placeholder="输入手机号查询订单" type="number" maxlength="11" />
      <button class="search-btn" @click="loadOrders" size="mini">查询</button>
    </view>

    <view v-if="orders.length === 0 && !loading" class="empty">
      <text>暂无订单记录</text>
    </view>

    <view v-for="order in orders" :key="order.id" class="order-card" @click="goDetail(order.id)">
      <view class="order-header">
        <text class="order-no">{{ order.order_no }}</text>
        <text :class="'status status-' + order.status">{{ statusMap[order.status] }}</text>
      </view>
      <view class="order-info">
        <text>取件码：{{ order.pickup_code }}</text>
        <text>送达：{{ order.receiver_address }}</text>
      </view>
      <view class="order-footer">
        <text class="time">{{ order.created_at }}</text>
        <text class="amount">¥{{ order.amount }}</text>
      </view>
    </view>
  </view>
</template>

<script>
import { userApi } from '../../utils/api.js'

export default {
  data() {
    return {
      phone: '',
      orders: [],
      loading: false,
      statusMap: {
        pending: '待接单', accepted: '已接单', picked: '已取件',
        delivered: '已送达', completed: '已完成', abnormal: '异常', cancelled: '已取消',
      },
    }
  },
  onLoad(options) {
    if (options.phone) {
      this.phone = options.phone
      this.loadOrders()
    }
  },
  methods: {
    async loadOrders() {
      if (!this.phone) {
        uni.showToast({ title: '请输入手机号', icon: 'none' })
        return
      }
      this.loading = true
      try {
        const res = await userApi.getOrders(this.phone)
        this.orders = res.data.data || []
      } catch (e) {}
      this.loading = false
    },
    goDetail(id) {
      uni.navigateTo({ url: '/pages/user/order-detail/index?id=' + id })
    },
  },
}
</script>

<style scoped>
.container { padding: 24rpx; }
.search-bar { display: flex; gap: 16rpx; margin-bottom: 24rpx; }
.search-bar .input {
  flex: 1; border: 1px solid #ddd; border-radius: 12rpx;
  padding: 16rpx; font-size: 28rpx;
}
.search-btn { background: #1890ff; color: #fff; border: none; border-radius: 12rpx; }
.empty { text-align: center; margin-top: 120rpx; color: #999; font-size: 28rpx; }
.order-card {
  background: #fff; border-radius: 16rpx; padding: 28rpx;
  margin-bottom: 20rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.05);
}
.order-header { display: flex; justify-content: space-between; margin-bottom: 16rpx; }
.order-no { font-size: 24rpx; color: #999; }
.status { font-size: 24rpx; padding: 4rpx 16rpx; border-radius: 8rpx; }
.status-pending { background: #fff7e6; color: #fa8c16; }
.status-accepted { background: #e6f7ff; color: #1890ff; }
.status-picked { background: #e6fffb; color: #13c2c2; }
.status-completed, .status-delivered { background: #f6ffed; color: #52c41a; }
.status-abnormal { background: #fff2f0; color: #ff4d4f; }
.order-info text { font-size: 26rpx; color: #666; display: block; margin-bottom: 8rpx; }
.order-footer { display: flex; justify-content: space-between; margin-top: 12rpx; }
.time { font-size: 24rpx; color: #bbb; }
.amount { font-size: 32rpx; font-weight: bold; color: #ff4d4f; }
</style>
