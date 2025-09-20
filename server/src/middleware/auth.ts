import jwt from 'jsonwebtoken'
import { Context, Next } from 'koa'

const JWT_SECRET = 'your-secret-key' // 生产环境应该使用环境变量

export const authMiddleware = async (ctx: Context, next: Next) => {
  try {
    const token = ctx.headers.authorization?.replace('Bearer ', '')
    
    if (!token) {
      ctx.status = 401
      ctx.body = { message: '未提供认证令牌' }
      return
    }
    
    const decoded = jwt.verify(token, JWT_SECRET) as any
    ctx.state.user = decoded
    await next()
  } catch (error) {
    ctx.status = 401
    ctx.body = { message: '无效的认证令牌' }
  }
}

export const generateToken = (userId: number, username: string) => {
  return jwt.sign(
    { userId, username },
    JWT_SECRET,
    { expiresIn: '24h' }
  )
}
