#!/bin/bash

echo "🚀 启动学生请假系统..."

# 检查是否安装了必要的依赖
echo "📦 检查依赖..."

# 启动服务端
echo "🔧 启动服务端..."
cd server
if [ ! -d "node_modules" ]; then
    echo "安装服务端依赖..."
    npm install
fi
npm run dev &
SERVER_PID=$!
cd ..

# 等待服务端启动
sleep 3

# 启动PC端
echo "💻 启动PC端后台管理..."
cd pc
if [ ! -d "node_modules" ]; then
    echo "安装PC端依赖..."
    npm install
fi
npm run dev &
PC_PID=$!
cd ..

# 启动H5客户端
echo "📱 启动H5客户端..."
cd client
if [ ! -d "node_modules" ]; then
    echo "安装H5客户端依赖..."
    npm install
fi
npm run dev &
CLIENT_PID=$!
cd ..

echo ""
echo "✅ 所有服务已启动！"
echo ""
echo "🌐 访问地址："
echo "   H5客户端: http://localhost:5174"
echo "   PC端后台: http://localhost:5173"
echo "   服务端API: http://localhost:3000"
echo ""
echo "📝 默认登录账号："
echo "   用户名: admin"
echo "   密码: admin"
echo ""
echo "按 Ctrl+C 停止所有服务"

# 等待用户中断
trap "echo '🛑 正在停止所有服务...'; kill $SERVER_PID $PC_PID $CLIENT_PID; exit" INT
wait
