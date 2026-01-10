# Node.js 安装脚本
Write-Host "正在准备安装 Node.js LTS 版本..." -ForegroundColor Green

# 检查是否以管理员身份运行
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)

if (-not $isAdmin) {
    Write-Host "`n需要管理员权限才能安装 Node.js。" -ForegroundColor Yellow
    Write-Host "请右键点击 PowerShell 或 CMD，选择'以管理员身份运行'，然后重新执行此脚本。" -ForegroundColor Yellow
    Write-Host "`n或者，你可以手动下载安装：" -ForegroundColor Cyan
    Write-Host "1. 访问 https://nodejs.org/" -ForegroundColor Cyan
    Write-Host "2. 下载 LTS 版本（推荐）" -ForegroundColor Cyan
    Write-Host "3. 运行安装程序，保持默认选项" -ForegroundColor Cyan
    Write-Host "4. 安装完成后重启终端" -ForegroundColor Cyan
    pause
    exit
}

# 尝试使用 winget 安装
Write-Host "`n尝试使用 winget 安装 Node.js..." -ForegroundColor Cyan
try {
    winget install OpenJS.NodeJS.LTS --silent --accept-package-agreements --accept-source-agreements
    Write-Host "`n安装完成！" -ForegroundColor Green
    Write-Host "请关闭当前终端并重新打开，然后运行以下命令验证安装：" -ForegroundColor Yellow
    Write-Host "  node --version" -ForegroundColor White
    Write-Host "  npm --version" -ForegroundColor White
} catch {
    Write-Host "`nwinget 安装失败。请手动下载安装：" -ForegroundColor Red
    Write-Host "访问 https://nodejs.org/ 下载 LTS 版本" -ForegroundColor Cyan
    Start-Process "https://nodejs.org/"
}

pause
