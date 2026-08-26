import { ref } from 'vue'
import { getOrderList, getOrderDetail } from '@/services/order'
import { http } from '@/services/request'
import { parseOrderItems, getStatusText, getStatusColor } from '@/utils/format'
import type { Order } from '@/types'

export function useOrder() {
  const orderList = ref<Order[]>([])
  const currentOrder = ref<Order | null>(null)
  const loading = ref(false)
  
  async function fetchOrders() {
    loading.value = true
    try {
      orderList.value = await getOrderList()
    } catch (e) {
      console.error('获取订单列表失败', e)
    } finally {
      loading.value = false
    }
  }
  
  async function fetchOrderDetail(id: number) {
    loading.value = true
    try {
      currentOrder.value = await getOrderDetail(id)
    } catch (e) {
      console.error('获取订单详情失败', e)
    } finally {
      loading.value = false
    }
  }
  
  function payOrder(orderId: number, amount?: number) {
    const params = `orderId=${orderId}${amount ? '&amount=' + amount : ''}`
    uni.navigateTo({ url: `/pagesB/order/pay?${params}` })
  }
  
  function cancelOrder(orderId: number) {
    uni.showModal({
      title: '提示',
      content: '确定取消该订单吗？',
      success: (res) => {
        if (res.confirm) {
          http.post(`/order/cancel/${orderId}`).then(() => {
            fetchOrders()
            uni.showToast({ title: '订单已取消', icon: 'success' })
          }).catch(() => {
            uni.showToast({ title: '操作失败', icon: 'none' })
          })
        }
      },
    })
  }

  function confirmReceive(orderId: number) {
    uni.showModal({
      title: '提示',
      content: '确认收货吗？',
      success: (res) => {
        if (res.confirm) {
          // 调用确认收货接口，更新订单状态为 completed
          http.post(`/order/confirm/${orderId}`).then(() => {
            // 刷新订单列表
            fetchOrders()
            uni.showToast({ title: '已确认收货', icon: 'success' })
          }).catch(() => {
            uni.showToast({ title: '操作失败', icon: 'none' })
          })
        }
      },
    })
  }
  
  return {
    orderList,
    currentOrder,
    loading,
    fetchOrders,
    fetchOrderDetail,
    payOrder,
    cancelOrder,
    confirmReceive,
    parseOrderItems,
    getStatusText,
    getStatusColor,
  }
}
