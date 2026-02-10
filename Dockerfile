# 第一阶段：构建应用
FROM node AS builder
# 设置 Node.js 环境变量来优化构建过程
ENV NODE_OPTIONS="--max-old-space-size=4096"

ENV UV_THREADPOOL_SIZE=128

WORKDIR /usr/src/app

COPY package.json .npmrc ./

RUN npm i

COPY . .

RUN npm run build


# 第二阶段：部署应用
FROM nginx

ENV TZ=Asia/Shanghai
ENV SERVER_API_URL=cms-server:3000

# 从构建阶段复制构建产物
COPY --from=builder /usr/src/app/dist /usr/share/nginx/html
# 复制对应环境的 nginx 配置文件
COPY --from=builder /usr/src/app/nginx_conf/nginx.conf /etc/nginx/conf.d/default.template
RUN envsubst '${SERVER_API_URL}' < /etc/nginx/conf.d/default.template > /etc/nginx/conf.d/default.conf

CMD ["nginx", "-g", "daemon off;"]
EXPOSE 80
