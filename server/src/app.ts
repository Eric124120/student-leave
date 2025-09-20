import Koa from 'koa'
import cors from 'koa-cors'
import bodyParser from 'koa-bodyparser'
import router from './routes'
import { initDatabase } from './models/database'

const app = new Koa()

// 中间件
app.use(cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization']
}))

app.use(bodyParser())

// 错误处理中间件
app.use(async (ctx, next) => {
  try {
    await next()
  } catch (error) {
    console.error('服务器错误:', error)
    ctx.status = 500
    ctx.body = { message: '服务器内部错误' }
  }
})

// 路由
app.use(router.routes())
app.use(router.allowedMethods())

// 启动服务器
const PORT = process.env.PORT || 3000

const startServer = async () => {
  try {
    // 初始化数据库
    await initDatabase()
    
    app.listen(PORT, () => {
      console.log(`服务器运行在 http://localhost:${PORT}`)
      console.log('API接口:')
      console.log('POST /api/auth/login - 登录')
      console.log('GET /api/students - 获取学生列表')
      console.log('POST /api/students - 创建学生')
      console.log('PUT /api/students/:id - 更新学生')
      console.log('DELETE /api/students/:id - 删除学生')
    })
  } catch (error) {
    console.error('启动服务器失败:', error)
  }
}

startServer()

export default app
