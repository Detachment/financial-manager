# iOS 应用开发指南

本指南将帮助你将 Next.js 应用打包为 iOS 原生应用。

## 前置要求

### 1. 安装 Node.js 和包管理器

- **Node.js**: 版本 18 或更高
  - 下载: https://nodejs.org/
  - 验证安装: `node --version`

- **包管理器**: 推荐使用 pnpm 或 npm
  - 安装 pnpm: `npm install -g pnpm`
  - 验证安装: `pnpm --version`

### 2. 安装 Xcode（仅限 macOS）

⚠️ **重要**: 你必须在 macOS 系统上才能开发和构建 iOS 应用。

- **Xcode**: 从 App Store 安装最新版本
- **Xcode Command Line Tools**: 
  ```bash
  xcode-select --install
  ```
- **CocoaPods**: iOS 依赖管理器
  ```bash
  sudo gem install cocoapods
  ```

## 项目设置步骤

### 第一步：安装项目依赖

```bash
# 使用 pnpm（推荐）
pnpm install

# 或使用 npm
npm install
```

### 第二步：安装 Capacitor iOS 平台

```bash
# 使用 pnpm
pnpm add @capacitor/core @capacitor/cli @capacitor/ios @capacitor/app @capacitor/haptics @capacitor/status-bar

# 或使用 npm
npm install @capacitor/core @capacitor/cli @capacitor/ios @capacitor/app @capacitor/haptics @capacitor/status-bar
```

### 第三步：初始化 Capacitor iOS 项目

```bash
# 添加 iOS 平台
npx cap add ios

# 同步 Web 资源到 iOS 项目
npx cap sync ios
```

### 第四步：构建 Next.js 应用

```bash
# 构建静态版本
pnpm build

# 同步到 iOS 项目
npx cap sync ios
```

## 开发和调试

### 方式一：在浏览器中开发（推荐用于快速迭代）

```bash
# 启动开发服务器
pnpm dev

# 在浏览器中打开 http://localhost:3000
# 使用 Chrome DevTools 的移动设备模拟器测试
```

### 方式二：在 iOS 模拟器中运行

```bash
# 1. 确保已构建最新版本
pnpm build

# 2. 同步到 iOS 项目
npx cap sync ios

# 3. 打开 Xcode 项目
npx cap open ios

# 4. 在 Xcode 中：
#    - 选择一个 iOS 模拟器（如 iPhone 15 Pro）
#    - 点击运行按钮（▶️）或按 Cmd+R
```

### 方式三：在真实 iOS 设备上调试（需要 Apple Developer 账号）

1. **连接 iOS 设备**：使用 USB 线连接到 Mac
2. **在 Xcode 中**：
   - 打开项目: `npx cap open ios`
   - 在顶部选择你的设备
   - 选择你的开发团队（Team）
   - 如果没有团队，需要：
     - 注册 Apple Developer 账号（免费）
     - 在 Xcode -> Preferences -> Accounts 中添加
3. **运行应用**：点击运行按钮

### 方式四：使用 Capacitor Live Reload（热重载）

这是最快的开发方式，允许你在代码更改时实时看到效果：

```bash
# 1. 启动 Next.js 开发服务器（监听所有网络接口）
pnpm dev --hostname 0.0.0.0

# 2. 查找你的 Mac 的本地 IP 地址
# macOS: ifconfig | grep "inet " | grep -v 127.0.0.1
# 例如: 192.168.1.100

# 3. 编辑 capacitor.config.ts，取消注释并设置 server.url:
# server: {
#   url: 'http://192.168.1.100:3000',
#   cleartext: true
# }

# 4. 同步配置
npx cap sync ios

# 5. 打开 Xcode 并运行
npx cap open ios
```

## 构建和发布

### 开发构建（用于测试）

1. **构建应用**：
   ```bash
   pnpm build
   npx cap sync ios
   ```

2. **在 Xcode 中**：
   - 打开项目: `npx cap open ios`
   - Product -> Archive
   - 等待构建完成
   - 在 Organizer 窗口中选择 "Distribute App"
   - 选择 "Development" 或 "Ad Hoc" 分发方式
   - 生成 .ipa 文件

### 发布到 App Store

1. **准备应用信息**：
   - 应用图标（1024x1024 PNG）
   - 应用截图
   - 应用描述
   - 隐私政策 URL（如需要）

2. **配置应用标识**：
   - 在 Xcode 中设置 Bundle Identifier
   - 配置 App ID 和 Provisioning Profile
   - 需要 Apple Developer 账号（$99/年）

3. **构建和提交**：
   - 在 Xcode 中选择 "Any iOS Device"
   - Product -> Archive
   - 在 Organizer 中选择 "Distribute App"
   - 选择 "App Store Connect"
   - 上传到 App Store Connect
   - 在 App Store Connect 中提交审核

## 常见问题

### Q: 我可以只在 Windows 上开发吗？

A: 不可以。iOS 应用的开发、构建和调试必须在 macOS 上进行。但是：
- 你可以在 Windows 上进行大部分前端开发
- 使用浏览器和开发工具测试 UI
- 定期在 macOS 上构建和测试 iOS 版本

### Q: 需要付费的 Apple Developer 账号吗？

A: 不需要，除非你要：
- 发布到 App Store
- 使用某些高级功能（如 Push Notifications）
- 使用某些 Apple 服务

对于开发和测试，可以使用免费的开发者账号。

### Q: 如何更新应用代码？

A: 
1. 修改 React/Next.js 代码
2. 运行 `pnpm build`
3. 运行 `npx cap sync ios`
4. 在 Xcode 中重新运行

使用 Live Reload 模式可以跳过步骤 2-3。

### Q: 可以使用 iOS 原生功能吗？

A: 是的！Capacitor 提供了许多插件来访问原生功能：
- 相机、相册
- 文件系统
- 网络状态
- 设备信息
- 通知
- 等等

查看所有插件: https://capacitorjs.com/docs/plugins

## 有用的命令

```bash
# 构建并同步到 iOS
pnpm build:ios

# 打开 iOS 项目
pnpm ios:open

# 仅同步（不构建）
pnpm ios:sync

# 清理构建
rm -rf .next out ios/App/Pods
pnpm install
```

## 项目结构

```
financial-manager/
├── app/                    # Next.js 应用代码
├── components/             # React 组件
├── public/                 # 静态资源
├── ios/                    # iOS 原生项目（由 Capacitor 生成）
│   └── App/               # iOS 应用主目录
│       ├── App.xcodeproj  # Xcode 项目文件
│       └── App/           # 源代码
├── capacitor.config.ts     # Capacitor 配置
├── next.config.mjs        # Next.js 配置
└── package.json           # 项目依赖
```

## 下一步

1. ✅ 完成项目设置
2. 🔄 在浏览器中开发和完善功能
3. 📱 在 iOS 模拟器中测试
4. 🔧 添加原生功能（如需要）
5. 🚀 准备发布到 App Store

祝你开发顺利！
