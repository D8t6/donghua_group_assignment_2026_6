/**
 * 验证手机号
 */
export function validatePhone(phone: string): boolean {
  return /^1[3-9]\d{9}$/.test(phone)
}

/**
 * 验证必填字段
 */
export function validateRequired(value: any, fieldName: string): string | null {
  if (value === null || value === undefined) {
    return `${fieldName}不能为空`
  }
  if (typeof value === 'string' && value.trim() === '') {
    return `${fieldName}不能为空`
  }
  return null
}

/**
 * 验证用户名
 */
export function validateUsername(username: string): string | null {
  if (!username || username.trim() === '') {
    return '用户名不能为空'
  }
  if (username.length < 3) {
    return '用户名至少3个字符'
  }
  if (username.length > 20) {
    return '用户名最多20个字符'
  }
  return null
}

/**
 * 验证密码
 */
export function validatePassword(password: string): string | null {
  if (!password || password.trim() === '') {
    return '密码不能为空'
  }
  if (password.length < 6) {
    return '密码至少6个字符'
  }
  return null
}
