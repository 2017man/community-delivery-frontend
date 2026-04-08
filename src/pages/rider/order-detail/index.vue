<template>
  <view class="container" v-if="order">
    <view class="status-banner" :class="'banner-' + order.status">
      <text class="status-text">{{ statusMap[order.status] }}</text>
    </view>

    <view class="info-card">
      <view class="card-title">📦 寄件信息</view>
      <view class="info-row"><text class="label">订单编号</text><text>{{ order.order_no }}</text></view>
      <view class="info-row"><text class="label">寄件人</text><text>{{ order.sender_name }}</text></view>
      <view class="info-row"><text class="label">电话</text><text>{{ order.sender_phone }}</text></view>
      <view class="info-row"><text class="label">取件地址</text><text>{{ order.sender_address }}</text></view>
      <view class="info-row"><text class="label">取件码</text><text class="highlight">{{ order.pickup_code }}</text></view>
      <view class="info-row"><text class="label">送达地址</text><text>{{ order.receiver_address }}</text></view>
      <view class="info-row"><text class="label">重量</text><text>{{ order.weight }}kg</text></view>
      <view class="info-row" v-if="order.remark"><text class="label">备注</text><text>{{ order.remark }}</text></view>
      <view class="info-row"><text class="label">我的收入</text><text class="price">¥{{ order.rider_fee }}</text></view>
    </view>

    <view class="info-card" v-if="order.abnormal_reason">
      <view class="card-title">⚠️ 异常信息</view>
      <text class="danger">{{ order.abnormal_reason }}</text>
    </view>

    <view class="info-card" v-if="order.logs && order.logs.length">
      <view class="card-title">📝 操作记录</view>
      <view class="log-item" v-for="log in order.logs" :key="log.id">
        <text class="log-time">{{ log.created_at }}</text>
        <text class="log-detail">{{ log.detail }}</text>
      </view>
    </view>

    <view class="bottom-actions" v-if="order.status === 'accepted' || order.status === 'picked'">
      <button v-if="order.status === 'accepted'" class="action-btn pick-btn" @click="updateStatus('picked')">确认取件</button>
      <button v-if="order.status === 'picked'" class="action-btn deliver-btn" @click="updateStatus('delivered')">确认送达</button>
    </view>
  </view>
</template>

<script>
import { riderApi, userApi } from '../../utils/api.js'

export default {
  data() {
    return {
      order: null,
      orderId: null,
      statusMap: {
        pending: '待接单', accepted: '已接单', picked: '已取件',
        delivered: '已送达', completed: '已完成', abnormal: '异常', cancelled: '已取消',
      },
    }
  },
  onLoad(options) {
    this.orderId = options.id
    this.loadOrder()
  },
  methods: {
    async loadOrder() {
      try {
        const res = await userApi.getOrderDetail(this.orderId)
        this.order = res.data
      } catch (e) {}
    },
    async updateStatus(action) {
      try {
        await riderApi.updateStatus(this.orderId, action)
        uni.showToast({ title: action === 'picked' ? '已取件' : '已送达', icon: 'success' })
        this.loadOrder()
      } catch (e) {}
    },
  },
}
</script>

<style scoped>
.container { padding: 0; padding-bottom: 120rpx; }
.status-banner { padding: 40rpx; text-align: center; }
.status-text { font-size: 36rpx; font-weight: bold; color: #fff; }
.banner-accepted { background: #1890ff; }
.banner-picked { background: #13c2c2; }
.banner-completed, .banner-delivered { background: #52c41a; }
.banner-abnormal { background: #ff4d4f; }
.info-card { background: #fff; margin: 20rpx 24rpx; border-radius: 16rpx; padding: 28rpx; }
.card-title { font-size: 30rpx; font-weight: bold; margin-bottom: 20rpx; }
.info-row { display: flex; justify-content: space-between; padding: 12rpx 0; font-size: 26rpx; }
.label { color: #999; min-width: 140rpx; }
.highlight { color: #1890ff; font-weight: bold; }
.price { color: #52c41a; font-weight: bold; }
.danger { color: #ff4d4f; }
.log-item { padding: 12rpx 0; border-bottom: 1px solid #f5f5f5; }
.log-time { font-size: 22rpx; color: #bbb; display: block; }
.log-detail { font-size: 26rpx; color: #666; }
.bottom-actions { position: fixed; bottom: 0; left: 0; right: 0; padding: 24rpx; background: #fff; box-shadow: 0 -4rpx 12rpx rgba(0,0,0,0.05); }
.action-btn { width: 100%; border: none; border-radius: 12rpx; font-size: 32rpx; padding: 24rpx; color: #fff; }
.pick-btn { background: #1890ff; }
.deliver-btn { background: #52c41a; }
</style>
