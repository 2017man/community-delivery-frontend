<template>
  <view class="container">
    <view class="form-card">
      <view class="form-title">📮 填写寄件信息</view>

      <view class="form-group">
        <text class="label">姓名 <text class="required">*</text></text>
        <input class="input" v-model="form.sender_name" placeholder="请输入姓名" />
      </view>

      <view class="form-group">
        <text class="label">手机号 <text class="required">*</text></text>
        <input class="input" v-model="form.sender_phone" placeholder="请输入手机号" type="number" maxlength="11" />
      </view>

      <view class="form-group">
        <text class="label">取件地址 <text class="required">*</text></text>
        <input class="input" v-model="form.sender_address" placeholder="如：菜鸟驿站/丰巢柜XX号" />
      </view>

      <view class="form-group">
        <text class="label">取件码 <text class="required">*</text></text>
        <input class="input" v-model="form.pickup_code" placeholder="短信里的取件码" />
      </view>

      <view class="form-group">
        <text class="label">送达地址 <text class="required">*</text></text>
        <input class="input" v-model="form.receiver_address" placeholder="如：3栋2单元502" />
      </view>

      <view class="form-group">
        <text class="label">重量(kg)</text>
        <input class="input" v-model="form.weight" placeholder="默认1kg" type="digit" />
      </view>

      <view class="form-group">
        <text class="label">备注</text>
        <textarea class="textarea" v-model="form.remark" placeholder="有什么需要注意的？(选填)" />
      </view>

      <view class="price-info">
        <text>配送费：</text>
        <text class="price">¥2.00</text>
      </view>

      <button class="submit-btn" @click="submitOrder" :loading="loading">
        确认下单
      </button>
    </view>
  </view>
</template>

<script>
import { userApi } from '../../utils/api.js'

export default {
  data() {
    return {
      loading: false,
      form: {
        sender_name: '',
        sender_phone: '',
        sender_address: '',
        pickup_code: '',
        receiver_address: '',
        weight: '',
        remark: '',
      },
    }
  },
  methods: {
    async submitOrder() {
      const { sender_name, sender_phone, sender_address, pickup_code, receiver_address } = this.form
      if (!sender_name || !sender_phone || !sender_address || !pickup_code || !receiver_address) {
        uni.showToast({ title: '请填写必填项', icon: 'none' })
        return
      }
      if (!/^1\d{10}$/.test(sender_phone)) {
        uni.showToast({ title: '请输入正确手机号', icon: 'none' })
        return
      }

      this.loading = true
      try {
        const res = await userApi.createOrder({
          ...this.form,
          weight: this.form.weight || 1,
        })
        uni.showToast({ title: '下单成功！', icon: 'success' })
        setTimeout(() => {
          uni.redirectTo({ url: '/pages/user/order-list/index?phone=' + sender_phone })
        }, 1500)
      } catch (e) {
        // toast already handled in request
      } finally {
        this.loading = false
      }
    },
  },
}
</script>

<style scoped>
.container { padding: 24rpx; }
.form-card { background: #fff; border-radius: 20rpx; padding: 40rpx 32rpx; }
.form-title { font-size: 36rpx; font-weight: bold; margin-bottom: 32rpx; }
.form-group { margin-bottom: 28rpx; }
.label { font-size: 28rpx; color: #333; display: block; margin-bottom: 8rpx; }
.required { color: #ff4d4f; }
.input {
  width: 100%; border: 1px solid #ddd; border-radius: 12rpx;
  padding: 20rpx 16rpx; font-size: 28rpx; box-sizing: border-box;
}
.textarea {
  width: 100%; border: 1px solid #ddd; border-radius: 12rpx;
  padding: 20rpx 16rpx; font-size: 28rpx; height: 150rpx; box-sizing: border-box;
}
.price-info {
  text-align: center; margin: 32rpx 0; font-size: 28rpx;
}
.price { font-size: 40rpx; font-weight: bold; color: #ff4d4f; }
.submit-btn {
  width: 100%; background: #1890ff; color: #fff; border: none;
  border-radius: 16rpx; font-size: 32rpx; padding: 24rpx 0;
}
</style>
