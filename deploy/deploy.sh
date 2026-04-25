#!/bin/bash
# LexiFlow 一键部署脚本
# 使用方法: bash deploy.sh <服务器IP> <用户名>

SERVER_IP=${1:-"你的服务器IP"}
SERVER_USER=${2:-"root"}
REMOTE_PATH="/var/www/lexiflow"
NGINX_CONF="lexiflow.conf"

echo "🚀 LexiFlow 部署开始..."
echo "服务器: $SERVER_USER@$SERVER_IP"
echo ""

# 1. 上传构建文件
echo "📦 上传 build 文件到服务器..."
ssh $SERVER_USER@$SERVER_IP "mkdir -p $REMOTE_PATH"
scp -r build/* $SERVER_USER@$SERVER_IP:$REMOTE_PATH/

# 2. 上传 Nginx 配置
echo "⚙️ 上传 Nginx 配置..."
scp deploy/$NGINX_CONF $SERVER_USER@$SERVER_IP:/etc/nginx/sites-available/lexiflow.conf

# 3. 启用站点 & 重载 Nginx
echo "🔗 启用 Nginx 站点..."
ssh $SERVER_USER@$SERVER_IP << 'ENDSSH'
# 创建软链接（如果不存在）
ln -sf /etc/nginx/sites-available/lexiflow.conf /etc/nginx/sites-enabled/lexiflow.conf

# 测试 Nginx 配置
nginx -t

# 重载 Nginx
systemctl reload nginx

# 设置文件权限
chown -R www-data:www-data /var/www/lexiflow
chmod -R 755 /var/www/lexiflow

echo "✅ Nginx 配置完成！"
ENDSSH

echo ""
echo "🎉 部署完成！"
echo "🌐 访问: http://lexiflow.ccwu.cc"
echo ""
echo "⚠️ 下一步："
echo "  1. DNS 配置: A 记录 lexiflow.ccwu.cc → $SERVER_IP"
echo "  2. HTTPS 证书: ssh $SERVER_USER@$SERVER_IP 然后运行:"
echo "     certbot --nginx -d lexiflow.ccwu.cc"
