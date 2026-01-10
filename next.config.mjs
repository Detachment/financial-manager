/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // 配置静态导出以支持 Capacitor
  output: 'export',
  // 禁用需要服务器端的功能
  trailingSlash: true,
  // 配置基础路径（如果需要）
  basePath: '',
  // 配置资源路径
  assetPrefix: '',
}

export default nextConfig
