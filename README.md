# 学生请假系统

这是一个完整的学生请假管理系统，包含H5客户端、PC端后台管理和服务端。

## 项目结构

```
student-leave/
├── client/          # H5客户端 (Vue3 + TypeScript)
├── pc/              # PC端后台管理 (Vue3 + Element Plus)
├── server/          # 服务端 (Koa2 + MySQL)
└── README.md
```

## 技术栈

### H5客户端 (client/)
- Vue 3 + TypeScript
- Vue Router 4
- Pinia
- PostCSS px转vw移动端适配

### PC端后台管理 (pc/)
- Vue 3 + TypeScript
- Element Plus
- Vue Router 4
- Pinia
- Axios

### 服务端 (server/)
- Koa 2
- TypeScript
- MySQL
- JWT认证
- bcryptjs密码加密

## 快速开始

### 1. 安装依赖

```bash
# 安装H5客户端依赖
cd client
npm install

# 安装PC端依赖
cd ../pc
npm install

# 安装服务端依赖
cd ../server
npm install
```

### 2. 配置数据库

1. 安装MySQL数据库
2. 创建数据库用户和密码
3. 修改 `server/src/models/database.ts` 中的数据库配置：

```typescript
const dbConfig = {
  host: 'localhost',
  user: 'your_username',      // 修改为你的数据库用户名
  password: 'your_password',  // 修改为你的数据库密码
  database: 'student_leave',
  port: 3306
}
```

### 3. 启动服务

#### 启动服务端
```bash
cd server
npm run dev
```
服务端将在 http://localhost:3000 启动

#### 启动PC端后台管理
```bash
cd pc
npm run dev
```
PC端将在 http://localhost:5173 启动

#### 启动H5客户端
```bash
cd client
npm run dev
```
H5客户端将在 http://localhost:5174 启动

## 功能说明

### H5客户端功能
1. **Hello World页面** - 系统介绍和导航
2. **详情页面** - 显示学生请假详情和审批流程

### PC端后台管理功能
1. **登录页面** - 管理员登录（用户名: admin, 密码: admin）
2. **学生列表页面** - 学生信息的增删改查功能

### 服务端API接口
1. **POST /api/auth/login** - 用户登录
2. **GET /api/students** - 获取学生列表
3. **POST /api/students** - 创建学生
4. **PUT /api/students/:id** - 更新学生
5. **DELETE /api/students/:id** - 删除学生

## 默认账号

- 用户名: `admin`
- 密码: `admin`

## 移动端适配

H5客户端使用 `postcss-px-to-viewport-8-plugin` 进行移动端适配，设计稿宽度为375px，自动将px转换为vw单位。

## 注意事项

1. 确保MySQL服务已启动
2. 首次运行服务端时会自动创建数据库表和默认管理员账号
3. 服务端使用JWT进行身份认证，令牌有效期为24小时
4. 所有API请求都需要在Header中携带认证令牌（除了登录接口）

## 开发说明

- 服务端使用TypeScript开发，需要先编译再运行
- 前端项目支持热重载，修改代码后自动刷新
- 数据库连接使用连接池，支持高并发访问
