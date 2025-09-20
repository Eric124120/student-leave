import mysql from 'mysql2/promise'

// 数据库配置
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'password', // 请根据实际情况修改
  database: 'student_leave',
  port: 3306
}

// 创建连接池
const pool = mysql.createPool({
  ...dbConfig,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
})

export default pool

// 初始化数据库表
export const initDatabase = async () => {
  try {
    const connection = await pool.getConnection()
    
    // 创建数据库（如果不存在）
    await connection.execute('CREATE DATABASE IF NOT EXISTS student_leave')
    await connection.execute('USE student_leave')
    
    // 创建用户表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)
    
    // 创建学生表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS students (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(50) NOT NULL,
        age INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `)
    
    // 插入默认管理员账号
    const [existingAdmin] = await connection.execute(
      'SELECT id FROM users WHERE username = ?',
      ['admin']
    )
    
    if (!(existingAdmin as any[]).length) {
      const bcrypt = require('bcryptjs')
      const hashedPassword = await bcrypt.hash('admin', 10)
      await connection.execute(
        'INSERT INTO users (username, password) VALUES (?, ?)',
        ['admin', hashedPassword]
      )
      console.log('默认管理员账号已创建: admin/admin')
    }
    
    // 插入示例学生数据
    const [existingStudents] = await connection.execute('SELECT COUNT(*) as count FROM students')
    if ((existingStudents as any[])[0].count === 0) {
      await connection.execute(
        'INSERT INTO students (name, age) VALUES (?, ?), (?, ?), (?, ?)',
        ['张三', 20, '李四', 21, '王五', 19]
      )
      console.log('示例学生数据已插入')
    }
    
    connection.release()
    console.log('数据库初始化完成')
  } catch (error) {
    console.error('数据库初始化失败:', error)
  }
}
