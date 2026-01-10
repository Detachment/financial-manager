# 家庭资产管理 iOS 应用

这是一个使用 Next.js 和 React 构建的家庭资产管理应用，可以通过 Capacitor 打包为 iOS 原生应用。

## 🚀 快速开始

### 第一步：安装依赖

```bash
pnpm install
# 或
npm install
```

### 第二步：安装 Capacitor（用于 iOS 打包）

```bash
pnpm add @capacitor/core @capacitor/cli @capacitor/ios @capacitor/app @capacitor/haptics @capacitor/status-bar
```

### 第三步：开发模式

在浏览器中开发和预览：

```bash
pnpm dev
```

访问 http://localhost:3000 查看应用。

## 📱 iOS 开发（需要 macOS）

### 初始化 iOS 项目

```bash
# 添加 iOS 平台
npx cap add ios

# 构建并同步到 iOS
pnpm build:ios
```

### 在 iOS 模拟器中运行

```bash
# 打开 Xcode 项目
npx cap open ios

# 在 Xcode 中：
# 1. 选择一个模拟器（如 iPhone 15 Pro）
# 2. 点击运行按钮 ▶️
```

### 在真实设备上运行

1. 用 USB 连接你的 iPhone 到 Mac
2. 在 Xcode 中选择你的设备
3. 选择你的开发团队（Team）
4. 点击运行按钮

## 🔥 热重载开发

使用 Live Reload 可以在代码更改时自动刷新 iOS 应用：

1. 启动开发服务器：
   ```bash
   pnpm dev --hostname 0.0.0.0
   ```

2. 编辑 `capacitor.config.ts`，设置你的 Mac IP：
   ```typescript
   server: {
     url: 'http://192.168.1.100:3000',  // 你的 Mac IP
     cleartext: true
   }
   ```

3. 同步配置：
   ```bash
   npx cap sync ios
   ```

4. 在 Xcode 中运行应用

## 📦 构建和发布

### 构建用于测试

```bash
pnpm build
npx cap sync ios
npx cap open ios
```

在 Xcode 中：Product -> Archive -> Distribute App

### 发布到 App Store

1. 在 Xcode 中配置 App ID 和 Provisioning Profile
2. Product -> Archive
3. 选择 "Distribute App" -> "App Store Connect"
4. 上传到 App Store Connect
5. 在 App Store Connect 中提交审核

## 📚 文档

- [快速开始指南](./QUICKSTART.md) - 快速上手指南
- [iOS 详细设置指南](./IOS_SETUP_GUIDE.md) - 完整的 iOS 开发指南

## 🛠️ 技术栈

- **框架**: Next.js 16 (静态导出)
- **UI 库**: React 19 + Radix UI
- **样式**: Tailwind CSS
- **原生打包**: Capacitor 6
- **语言**: TypeScript

## 📁 项目结构

```
financial-manager/
├── app/              # Next.js 应用代码
├── components/       # React 组件
│   ├── pages/       # 页面组件
│   └── ui/          # UI 组件库
├── public/          # 静态资源
├── ios/             # iOS 原生项目（由 Capacitor 生成）
├── capacitor.config.ts  # Capacitor 配置
└── next.config.mjs  # Next.js 配置
```

## 🎯 主要功能

- 🏠 首页概览
- 💼 资产管理
- 📊 数据分析
- 💵 现金管理
- 💱 外汇管理
- ⚙️ 设置

## ⚠️ 注意事项

1. **iOS 开发需要 macOS**: 你必须在 macOS 系统上才能开发、构建和调试 iOS 应用
2. **Xcode 必需**: 需要安装 Xcode 和 Xcode Command Line Tools
3. **Apple Developer 账号**: 
   - 开发和测试：不需要（免费）
   - 发布到 App Store：需要（$99/年）

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT
