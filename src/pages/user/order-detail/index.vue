<template>
  <view class="container" v-if="order">
    <view class="status-banner" :class="'banner-' + order.status">
      <text class="status-text">{{ statusMap[order.status] }}</text>
    </view>

    <view class="info-card">
      <view class="card-title">📦 寄件信息</view>
      <view class="info-row"><text class="label">订单编号</text><text>{{ order.order_no }}</text></view>
      <view class="info-row"><text class="label">寄件人</text><text>{{ order.sender_name }}</text></view>
      <view class="info-row"><text class="label">手机号</text><text>{{ order.sender_phone }}</text></view>
      <view class="info-row"><text class="label">取件地址</text><text>{{ order.sender_address }}</text></view>
      <view class="info-row"><text class="label">取件码</text><text>{{ order.pickup_code }}</text></view>
      <view class="info-row"><text class="label">送达地址</text><text>{{ order.receiver_address }}</text></view>
      <view class="info-row"><text class="label">重量</text><text>{{ order.weight }}kg</text></view>
      <view class="info-row" v-if="order.remark"><text class="label">备注</text><text>{{ order.remark }}</text></view>
      <view class="info-row"><text class="label">配送费</text><text class="price">¥{{ order.amount }}</text></view>
    </view>

    <view class="info-card" v-if="order.rider">
      <view class="card-title">🚴 配送员信息</view>
      <view class="info-row"><text class="label">姓名</text><text>{{ order.rider.name }}</text></view>
      <view class="info-row"><text class="label">电话</text><text>{{ order.rider.phone }}</text></view>
    </view>

    <view class="info-card" v-if="order.abnormal_reason">
      <view class="card-title">⚠️ 异常信息</view>
      <view class="info-row"><text class="label">原因</text><text class="danger">{{ order.abnormal_reason }}</text></view>
      <view class="info-row" v-if="order.compensation > 0"><text class="label">赔付</text><text>¥{{ order.compensation }}</text></view>
    </view>

    <view class="info-card" v-if="order.logs && order.logs.length">
      <view class="card-title">📝 操作记录</view>
      <view class="log-item" v-for="log in order.logs" :key="log.id">
        <text class="log-time">{{ log.created_at }}</text>
        <text class="log-detail">{{ log.detail }} ({{ log.operator_name || log.operator_type }})</text>
      </view>
    </view>
  </view>
</template>

<script>
import { userApi } from '../../utils/api.js'

export default {
  data() {
    return {
      order: null,
      statusMap: {
        pending: '待接单', accepted: '已接单', picked: '已取件',
        delivered: '已送达', completed: '已完成', abnormal: '异常', cancelled: '已取消',
      },
    }
  },
  onLoad(options) {
    if (options.id) this.loadOrder(options.id)
  },
  methods: {
    async loadOrder(id) {
      try {
        const res = await userApi.getOrderDetail(id)
        this.order = res.data
      } catch (e) {}
    },
  },
}
</script>

<style scoped>
.container { padding: 0; }
.status-banner { padding: 40rpx; text-align: center; }
.status-text { font-size: 36rpx; font-weight: bold; color: #fff; }
.banner-pending { background: #fa8c16; }
.banner-accepted { background: #1890ff; }
.banner-picked { background: #13c2c2; }
.banner-delivered, .banner-completed { background: #52c41a; }
.banner-abnormal { background: #ff4d4f; }
.banner-cancelled { background: #999; }
.info-card { background: #fff; margin: 20rpx 24rpx; border-radius: 16rpx; padding: 28rpx; }
.card-title { font-size: 30rpx; font-weight: bold; margin-bottom: 20rpx; }
.info-row { display: flex; justify-content: space-between; padding: 12rpx 0; font-size: 26rpx; }
.label { color: #999; }
.price { color: #ff4d4f; font-weight: bold; }
.danger { color: #ff4d4f; }
.log-item { padding: 12rpx 0; border-bottom: 1px solid #f5f5f5; }
.log-time { font-size: 22rpx; color: #bbb; display: block; }
.log-detail { font-size: 26rpx; color: #666; }
</style>
