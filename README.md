# Web3 Wallet Dashboard

一个使用 React、Vite、wagmi v2、RainbowKit 和 Tailwind CSS 构建的 Web3 钱包仪表盘 DApp。

## 功能

- 使用 RainbowKit 连接钱包
- 支持 Ethereum Mainnet 和 Sepolia 测试网
- 显示当前钱包地址
- 显示 ETH 余额，保留 4 位小数
- 支持断开钱包连接
- 深色 Tailwind CSS 仪表盘界面

## 技术栈

- React
- Vite
- wagmi v2
- RainbowKit
- Tailwind CSS

## 本地运行

安装依赖：

```bash
npm install
```

启动开发服务器：

```bash
npm run dev
```

构建生产版本：

```bash
npm run build
```

预览生产构建：

```bash
npm run preview
```

## 钱包配置

项目使用 RainbowKit 的 `getDefaultConfig`：

- `projectId`: `demo`
- Chains: Ethereum Mainnet、Sepolia
