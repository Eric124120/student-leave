import { Context } from 'koa'
import pool from '../models/database'

export const getStudents = async (ctx: Context) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM students ORDER BY id DESC')
    ctx.body = {
      message: '获取成功',
      data: rows
    }
  } catch (error) {
    console.error('获取学生列表错误:', error)
    ctx.status = 500
    ctx.body = { message: '服务器内部错误' }
  }
}

export const createStudent = async (ctx: Context) => {
  try {
    const { name, age } = ctx.request.body as { name: string; age: number }
    
    if (!name || !age) {
      ctx.status = 400
      ctx.body = { message: '姓名和年龄不能为空' }
      return
    }
    
    const [result] = await pool.execute(
      'INSERT INTO students (name, age) VALUES (?, ?)',
      [name, age]
    )
    
    const insertResult = result as any
    ctx.body = {
      message: '创建成功',
      data: {
        id: insertResult.insertId,
        name,
        age
      }
    }
  } catch (error) {
    console.error('创建学生错误:', error)
    ctx.status = 500
    ctx.body = { message: '服务器内部错误' }
  }
}

export const updateStudent = async (ctx: Context) => {
  try {
    const { id } = ctx.params
    const { name, age } = ctx.request.body as { name: string; age: number }
    
    if (!name || !age) {
      ctx.status = 400
      ctx.body = { message: '姓名和年龄不能为空' }
      return
    }
    
    const [result] = await pool.execute(
      'UPDATE students SET name = ?, age = ? WHERE id = ?',
      [name, age, id]
    )
    
    const updateResult = result as any
    if (updateResult.affectedRows === 0) {
      ctx.status = 404
      ctx.body = { message: '学生不存在' }
      return
    }
    
    ctx.body = {
      message: '更新成功',
      data: {
        id: parseInt(id),
        name,
        age
      }
    }
  } catch (error) {
    console.error('更新学生错误:', error)
    ctx.status = 500
    ctx.body = { message: '服务器内部错误' }
  }
}

export const deleteStudent = async (ctx: Context) => {
  try {
    const { id } = ctx.params
    
    const [result] = await pool.execute(
      'DELETE FROM students WHERE id = ?',
      [id]
    )
    
    const deleteResult = result as any
    if (deleteResult.affectedRows === 0) {
      ctx.status = 404
      ctx.body = { message: '学生不存在' }
      return
    }
    
    ctx.body = {
      message: '删除成功'
    }
  } catch (error) {
    console.error('删除学生错误:', error)
    ctx.status = 500
    ctx.body = { message: '服务器内部错误' }
  }
}
