import { get, post } from './request'

export const login = (data) => post('/user/login', data)
export const getProfile = () => get('/user/profile')
