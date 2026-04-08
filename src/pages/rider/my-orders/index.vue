<template>
  <view class="container">
    <text>配送员-我的配送</text>
    <!-- 复用 order-hall 中 tab=mine 的逻辑，此页面为独立入口 -->
  </view>
</template>

<script>
export default {
  onLoad() {
    // 直接跳到接单大厅并切换到"我的配送"tab
    uni.redirectTo({ url: '/pages/rider/order-hall/index?tab=mine' })
  },
}
</script>
