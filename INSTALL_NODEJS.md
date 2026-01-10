# Node.js 安装指南

## 方法一：使用 winget（推荐，需要管理员权限）

### 步骤：

1. **以管理员身份打开 PowerShell**：
   - 按 `Win + X`
   - 选择 "Windows PowerShell (管理员)" 或 "终端 (管理员)"

2. **运行安装命令**：
   ```powershell
   winget install OpenJS.NodeJS.LTS --accept-package-agreements --accept-source-agreements
   ```

3. **如果 winget 源有问题，先重置**：
   ```powershell
   winget source reset --force
   ```

4. **安装完成后，关闭并重新打开终端**

5. **验证安装**：
   ```powershell
   node --version
   npm --version
   ```

## 方法二：手动下载安装（最简单）

### 步骤：

1. **访问 Node.js 官网**：
   - 打开浏览器，访问：https://nodejs.org/

2. **下载 LTS 版本**：
   - 点击绿色的 "LTS" 按钮下载（推荐版本，更稳定）
   - 或者直接访问：https://nodejs.org/dist/v20.11.0/node-v20.11.0-x64.msi

3. **运行安装程序**：
   - 双击下载的 `.msi` 文件
   - 点击 "Next" 继续
   - **重要**：确保勾选 "Automatically install the necessary tools" 选项
   - 保持默认安装路径（通常是 `C:\Program Files\nodejs\`）
   - 点击 "Install"，可能需要输入管理员密码
   - 等待安装完成

4. **验证安装**：
   - 关闭当前所有终端窗口
   - **重新打开 PowerShell 或 CMD**（这是关键步骤！）
   - 运行以下命令：
     ```powershell
     node --version
     npm --version
     ```
   - 如果显示版本号（如 `v20.11.0`），说明安装成功！

## 方法三：使用 Chocolatey（如果已安装）

如果你已经安装了 Chocolatey 包管理器：

```powershell
choco install nodejs-lts -y
```

## 安装完成后继续项目开发

安装好 Node.js 后，运行以下命令：

```powershell
# 1. 安装项目依赖
npm install
# 或使用 pnpm（如果已安装）
pnpm install

# 2. 启动开发服务器
npm run dev
# 或
pnpm dev

# 3. 在浏览器中打开
# http://localhost:3000
```

## 常见问题

### Q: 安装后命令还是找不到？

A: **必须关闭并重新打开终端**，环境变量才会生效。如果还是不行：
- 检查 Node.js 是否安装在 `C:\Program Files\nodejs\`
- 检查系统环境变量 PATH 中是否包含该路径
- 重启电脑（最保险的方法）

### Q: 需要安装 pnpm 吗？

A: 不需要。项目可以用 npm 运行。如果想使用 pnpm（更快）：
```powershell
npm install -g pnpm
```

### Q: 哪个版本好？

A: 推荐 LTS（长期支持）版本，通常是偶数版本号（如 18.x, 20.x）。

## 验证安装成功的标志

运行以下命令都应该显示版本号：

```powershell
node --version   # 应该显示 v20.x.x 或 v18.x.x
npm --version    # 应该显示 10.x.x 或 9.x.x
```

安装完成后，告诉我，我会帮你继续设置项目！
