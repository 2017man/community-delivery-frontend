<template>
  <view class="container">
    <view class="header">
      <text class="greeting">你好，{{ riderName }}</text>
      <button class="logout-btn" @click="logout" size="mini">退出</button>
    </view>

    <view class="tab-bar">
      <text :class="['tab', tab === 'hall' ? 'active' : '']" @click="tab = 'hall'; loadAvailable()">待接订单</text>
      <text :class="['tab', tab === 'mine' ? 'active' : '']" @click="tab = 'mine'; loadMine()">我的配送</text>
    </view>

    <!-- 待接单列表 -->
    <view v-if="tab === 'hall'">
      <view v-if="availableOrders.length === 0" class="empty">暂无待接订单</view>
      <view v-for="order in availableOrders" :key="order.id" class="order-card">
        <view class="order-header">
          <text class="order-no">{{ order.order_no }}</text>
          <text class="amount">¥{{ order.amount }}</text>
        </view>
        <view class="order-body">
          <text>📍 取件：{{ order.sender_address }}</text>
          <text>🏠 送达：{{ order.receiver_address }}</text>
          <text>📦 取件码：{{ order.pickup_code }}</text>
          <text>⚖️ {{ order.weight }}kg</text>
        </view>
        <button class="accept-btn" @click="acceptOrder(order.id)">接单（赚¥{{ order.rider_fee }}）</button>
      </view>
    </view>

    <!-- 我的配送列表 -->
    <view v-if="tab === 'mine'">
      <view v-if="myOrders.length === 0" class="empty">暂无配送记录</view>
      <view v-for="order in myOrders" :key="order.id" class="order-card"
            @click="goDetail(order.id)">
        <view class="order-header">
          <text class="order-no">{{ order.order_no }}</text>
          <text :class="'status status-' + order.status">{{ statusMap[order.status] }}</text>
        </view>
        <view class="order-body">
          <text>📍 {{ order.sender_address }} → {{ order.receiver_address }}</text>
        </view>
        <view class="order-actions" v-if="order.status === 'accepted' || order.status === 'picked'">
          <button v-if="order.status === 'accepted'" class="action-btn pick-btn" @click.stop="updateStatus(order.id, 'picked')" size="mini">确认取件</button>
          <button v-if="order.status === 'picked'" class="action-btn deliver-btn" @click.stop="updateStatus(order.id, 'delivered')" size="mini">确认送达</button>
          <button class="action-btn abnormal-btn" @click.stop="showAbnormal(order.id)" size="mini">标记异常</button>
        </view>
      </view>
    </view>

    <!-- 异常弹窗 -->
    <uni-popup ref="abnormalPopup" type="dialog">
      <view class="popup-content">
        <text class="popup-title">标记异常</text>
        <textarea class="popup-textarea" v-model="abnormalReason" placeholder="请描述异常原因" />
        <view class="popup-actions">
          <button @click="closeAbnormal" size="mini">取消</button>
          <button class="confirm-btn" @click="submitAbnormal" size="mini">确认</button>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script>
import { riderApi } from '../../utils/api.js'

export default {
  data() {
    return {
      tab: 'hall',
      riderName: '',
      availableOrders: [],
      myOrders: [],
      abnormalOrderId: null,
      abnormalReason: '',
      statusMap: {
        pending: '待接单', accepted: '已接单', picked: '已取件',
        delivered: '已送达', completed: '已完成', abnormal: '异常', cancelled: '已取消',
      },
    }
  },
  onLoad() {
    const token = uni.getStorageSync('rider_token')
    if (!token) {
      uni.redirectTo({ url: '/pages/rider/login/index' })
      return
    }
    const info = JSON.parse(uni.getStorageSync('rider_info') || '{}')
    this.riderName = info.name || '配送员'
    this.loadAvailable()
  },
  methods: {
    async loadAvailable() {
      try {
        const res = await riderApi.getAvailableOrders()
        this.availableOrders = res.data.data || []
      } catch (e) {}
    },
    async loadMine() {
      try {
        const res = await riderApi.getMyOrders()
        this.myOrders = res.data.data || []
      } catch (e) {}
    },
    async acceptOrder(orderId) {
      try {
        await riderApi.acceptOrder(orderId)
        uni.showToast({ title: '接单成功！', icon: 'success' })
        this.loadAvailable()
        this.tab = 'mine'
        this.loadMine()
      } catch (e) {}
    },
    async updateStatus(orderId, action) {
      try {
        await riderApi.updateStatus(orderId, action)
        uni.showToast({ title: action === 'picked' ? '已取件' : '已送达', icon: 'success' })
        this.loadMine()
      } catch (e) {}
    },
    showAbnormal(orderId) {
      this.abnormalOrderId = orderId
      this.abnormalReason = ''
      // Simple prompt since uni-popup may not be available
      uni.showModal({
        title: '标记异常',
        editable: true,
        placeholderText: '请输入异常原因',
        success: async (res) => {
          if (res.confirm && res.content) {
            try {
              await riderApi.reportAbnormal(orderId, res.content)
              uni.showToast({ title: '已标记异常', icon: 'none' })
              this.loadMine()
            } catch (e) {}
          }
        },
      })
    },
    closeAbnormal() {
      this.abnormalOrderId = null
    },
    async submitAbnormal() {
      if (!this.abnormalReason) return
      try {
        await riderApi.reportAbnormal(this.abnormalOrderId, this.abnormalReason)
        uni.showToast({ title: '已标记异常', icon: 'none' })
        this.closeAbnormal()
        this.loadMine()
      } catch (e) {}
    },
    goDetail(id) {
      uni.navigateTo({ url: '/pages/rider/order-detail/index?id=' + id })
    },
    logout() {
      uni.removeStorageSync('rider_token')
      uni.removeStorageSync('rider_info')
      uni.redirectTo({ url: '/pages/rider/login/index' })
    },
  },
}
</script>

<style scoped>
.container { padding: 24rpx; }
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24rpx; }
.greeting { font-size: 32rpx; font-weight: bold; }
.logout-btn { background: #f5f5f5; color: #999; border: none; }

.tab-bar { display: flex; margin-bottom: 24rpx; background: #fff; border-radius: 12rpx; overflow: hidden; }
.tab { flex: 1; text-align: center; padding: 20rpx; font-size: 28rpx; color: #666; }
.tab.active { color: #1890ff; font-weight: bold; border-bottom: 4rpx solid #1890ff; }

.empty { text-align: center; color: #999; margin-top: 100rpx; font-size: 28rpx; }

.order-card {
  background: #fff; border-radius: 16rpx; padding: 28rpx;
  margin-bottom: 20rpx; box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.05);
}
.order-header { display: flex; justify-content: space-between; margin-bottom: 16rpx; }
.order-no { font-size: 24rpx; color: #999; }
.amount { font-size: 32rpx; font-weight: bold; color: #ff4d4f; }
.order-body text { font-size: 26rpx; color: #666; display: block; margin-bottom: 8rpx; }

.accept-btn { background: #52c41a; color: #fff; border: none; border-radius: 12rpx; margin-top: 16rpx; }

.order-actions { display: flex; gap: 12rpx; margin-top: 16rpx; }
.action-btn { border: none; border-radius: 8rpx; font-size: 24rpx; }
.pick-btn { background: #1890ff; color: #fff; }
.deliver-btn { background: #52c41a; color: #fff; }
.abnormal-btn { background: #fff2f0; color: #ff4d4f; }

.status { font-size: 24rpx; padding: 4rpx 16rpx; border-radius: 8rpx; }
.status-accepted { background: #e6f7ff; color: #1890ff; }
.status-picked { background: #e6fffb; color: #13c2c2; }
.status-completed, .status-delivered { background: #f6ffed; color: #52c41a; }
.status-abnormal { background: #fff2f0; color: #ff4d4f; }

.popup-content { background: #fff; padding: 40rpx; border-radius: 16rpx; }
.popup-title { font-size: 32rpx; font-weight: bold; display: block; margin-bottom: 24rpx; }
.popup-textarea { width: 100%; border: 1px solid #ddd; border-radius: 8rpx; padding: 16rpx; height: 200rpx; }
.popup-actions { display: flex; gap: 16rpx; margin-top: 24rpx; justify-content: flex-end; }
.confirm-btn { background: #ff4d4f; color: #fff; border: none; }
</style>
