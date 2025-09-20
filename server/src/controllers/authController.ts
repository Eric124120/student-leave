import { Context } from 'koa'
import bcrypt from 'bcryptjs'
import pool from '../models/database'
import { generateToken } from '../middleware/auth'

export const login = async (ctx: Context) => {
  try {
    const { username, password } = ctx.request.body as { username: string; password: string }
    
    if (!username || !password) {
      ctx.status = 400
      ctx.body = { message: '用户名和密码不能为空' }
      return
    }
    
    // 查询用户
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE username = ?',
      [username]
    )
    
    const users = rows as any[]
    if (users.length === 0) {
      ctx.status = 401
      ctx.body = { message: '用户名或密码错误' }
      return
    }
    
    const user = users[0]
    
    // 验证密码
    const isValidPassword = await bcrypt.compare(password, user.password)
    if (!isValidPassword) {
      ctx.status = 401
      ctx.body = { message: '用户名或密码错误' }
      return
    }
    
    // 生成JWT令牌
    const token = generateToken(user.id, user.username)
    
    ctx.body = {
      message: '登录成功',
      token,
      user: {
        id: user.id,
        username: user.username
      }
    }
  } catch (error) {
    console.error('登录错误:', error)
    ctx.status = 500
    ctx.body = { message: '服务器内部错误' }
  }
}
