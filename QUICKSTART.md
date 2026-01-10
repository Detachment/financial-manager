# 快速开始指南

## 🚀 第一步：安装依赖

确保你已经安装了 Node.js（版本 18+），然后运行：

```bash
# 使用 pnpm（推荐，更快）
pnpm install

# 或使用 npm
npm install
```

## 📱 第二步：安装 Capacitor（用于 iOS 打包）

```bash
# 使用 pnpm
pnpm add @capacitor/core @capacitor/cli @capacitor/ios @capacitor/app @capacitor/haptics @capacitor/status-bar

# 或使用 npm
npm install @capacitor/core @capacitor/cli @capacitor/ios @capacitor/app @capacitor/haptics @capacitor/status-bar
```

## 🛠️ 第三步：初始化 iOS 项目（需要 macOS）

⚠️ **注意**: 这一步必须在 macOS 上运行，因为需要 Xcode。

```bash
# 添加 iOS 平台
npx cap add ios

# 构建并同步到 iOS
pnpm build:ios
```

## 🎨 第四步：开始开发

### 在浏览器中开发（推荐用于快速迭代）

```bash
pnpm dev
```

然后在浏览器中打开 http://localhost:3000

使用浏览器开发者工具的移动设备模拟器测试界面。

### 在 iOS 模拟器中运行（需要 macOS + Xcode）

```bash
# 构建应用
pnpm build

# 同步到 iOS 项目
npx cap sync ios

# 打开 Xcode
npx cap open ios

# 在 Xcode 中：
# 1. 选择一个模拟器（如 iPhone 15 Pro）
# 2. 点击运行按钮 ▶️
```

## 🔥 使用热重载开发（最快的方式）

如果你想在 iOS 模拟器中实时看到代码更改：

1. **启动开发服务器**（监听所有网络接口）：
   ```bash
   pnpm dev --hostname 0.0.0.0
   ```

2. **查找你的 Mac IP 地址**：
   ```bash
   ifconfig | grep "inet " | grep -v 127.0.0.1
   ```
   例如输出：`inet 192.168.1.100`

3. **编辑 `capacitor.config.ts`**，取消注释并设置：
   ```typescript
   server: {
     url: 'http://192.168.1.100:3000',  // 使用你的 IP
     cleartext: true
   }
   ```

4. **同步配置**：
   ```bash
   npx cap sync ios
   ```

5. **在 Xcode 中运行**：
   ```bash
   npx cap open ios
   ```

现在每次你修改代码，iOS 应用会自动刷新！

## 📦 构建用于发布

```bash
# 构建静态版本
pnpm build

# 同步到 iOS
npx cap sync ios

# 在 Xcode 中打开并打包
npx cap open ios

# 在 Xcode 中：
# Product -> Archive -> Distribute App
```

## 🎯 常用命令

```bash
# 开发模式
pnpm dev

# 构建应用
pnpm build

# 构建并同步到 iOS
pnpm build:ios

# 打开 iOS 项目
pnpm ios:open

# 仅同步（不重新构建）
pnpm ios:sync
```

## ❓ 常见问题

### Q: 我没有 macOS，可以开发吗？

A: 可以！你可以：
- 在 Windows/Linux 上使用浏览器开发
- 使用 Chrome DevTools 的移动设备模拟器
- 定期在 macOS 上测试 iOS 版本

### Q: 需要付费的 Apple Developer 账号吗？

A: 开发和测试不需要。只有在发布到 App Store 时才需要（$99/年）。

### Q: 构建时出现错误怎么办？

A: 
1. 确保已安装所有依赖：`pnpm install`
2. 确保 Node.js 版本 >= 18
3. 清理并重新安装：删除 `node_modules` 和 `.next` 文件夹，然后重新运行 `pnpm install`

## 📚 更多信息

查看完整的 [iOS 设置指南](./IOS_SETUP_GUIDE.md) 了解详细信息。

祝你开发顺利！🎉
