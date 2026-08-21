/**
 * 获取系统信息（带缓存）
 */
let systemInfo: UniApp.GetSystemInfoResult | null = null

export function getSystemInfo(): UniApp.GetSystemInfoResult {
  if (!systemInfo) {
    systemInfo = uni.getSystemInfoSync()
  }
  return systemInfo
}

/**
 * 获取状态栏高度
 */
export function getStatusBarHeight(): number {
  return getSystemInfo().statusBarHeight || 0
}

/**
 * 获取导航栏高度
 */
export function getNavBarHeight(): number {
  // #ifdef MP-WEIXIN
  const menuButton = wx.getMenuButtonBoundingClientRect()
  const statusBar = getStatusBarHeight()
  return (menuButton.top - statusBar) * 2 + menuButton.height
  // #endif
  return 44
}

/**
 * 获取页面内容高度
 */
export function getContentHeight(): number {
  const sysInfo = getSystemInfo()
  const statusBar = getStatusBarHeight()
  const navBar = getNavBarHeight()
  return sysInfo.windowHeight - statusBar - navBar
}

/**
 * 判断是否为 iOS
 */
export function isIOS(): boolean {
  return getSystemInfo().platform === 'ios'
}

/**
 * 判断是否为 Android
 */
export function isAndroid(): boolean {
  return getSystemInfo().platform === 'android'
}

/**
 * 获取平台类型
 */
export function getPlatform(): string {
  // #ifdef APP-PLUS
  return 'app'
  // #endif
  // #ifdef H5
  return 'h5'
  // #endif
  // #ifdef MP-WEIXIN
  return 'mp-weixin'
  // #endif
  return 'unknown'
}

/**
 * 跳转到原生设置页
 */
export function openSystemSettings(): void {
  // #ifdef APP-PLUS
  uni.openSetting()
  // #endif
}
