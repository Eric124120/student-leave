import Router from 'koa-router'
import { login } from '../controllers/authController'
import { getStudents, createStudent, updateStudent, deleteStudent } from '../controllers/studentController'
import { authMiddleware } from '../middleware/auth'

const router = new Router()

// 认证路由
router.post('/api/auth/login', login)

// 学生管理路由（需要认证）
router.get('/api/students', authMiddleware, getStudents)
router.post('/api/students', authMiddleware, createStudent)
router.put('/api/students/:id', authMiddleware, updateStudent)
router.delete('/api/students/:id', authMiddleware, deleteStudent)

export default router
