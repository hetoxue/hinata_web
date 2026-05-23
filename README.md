# AIME 远程登录

基于 Vue 3 + Vite + TypeScript + Naive UI 的 Web 工具，用于向 `https://aime-ws.neri.moe/{endpoint}` 发送 AIME 卡号登录请求。

## 快速开始

```bash
cd C:\Users\Ancer\Projects\aime-remote-login
npm install
npm run dev
```

浏览器打开终端显示的本地地址（通常为 `http://localhost:5173`）。

生产构建与预览：

```bash
npm run build
npm run preview
```

构建产物在 `dist/` 目录。

## 功能说明

### 顶栏与主题

- 首页标题：**Aime在线刷卡**
- 顶栏可切换 **跟随系统 / 浅色 / 深色**（`localStorage` 键 `aime-color-mode`）
- **设置** 进入二级页面配置端点

### 配置端点（设置页）

修改路径后缀（默认 `aime_test111`），预览完整 URL：`https://aime-ws.neri.moe/...`

### 卡片记录

- 首页第三部分展示卡片；手机 **一行一张**，宽屏 **多列**。
- 纯 **渐变色** 卡面，添加/编辑时可选择 6 种配色预设。
- 点击卡面选中；点击 **编辑** 修改卡号、备注、配色或删除。
- 数据键名 `aime-remote-login-v2`（自动迁移 v1）。

### 发送刷卡

1. 第二部分选中卡片后点击「发送刷卡请求」。
2. 结果通过 **Naive UI Message** 提示（含状态码与响应摘要），不再占用页面区域。
3. 请求体：`{"type":"aime","value":"<卡号>","once":false}`。
4. 请求头包含 `User-Agent`、`Content-Type`、`Origin`、`Referer`、`sec-ch-ua` 等，与常见浏览器/curl 一致。
5. 界面显示 HTTP 状态、成功/失败标签与响应正文。

## CORS 与代理

| 环境 | 实际请求 URL |
|------|----------------|
| `npm run dev` | `http://localhost:5173/aime-ws/{endpoint}`（Vite 代理到远程） |
| `npm run build` 后静态部署 | `https://aime-ws.neri.moe/{endpoint}`（直连，可能 CORS 失败） |

**开发环境**：`vite.config.ts` 将 `/aime-ws` 代理到 `https://aime-ws.neri.moe`，无需目标站配置 CORS。

**生产环境**若浏览器报 CORS 错误，可选：

1. 在 Nginx/Caddy 等反向代理下，将 `/aime-ws` 转发到 `https://aime-ws.neri.moe`，并把前端与 API 部署为同源；
2. 由远程服务端添加允许您域名的 `Access-Control-Allow-Origin`（需对方配合）。

## 数据结构

```json
{
  "settings": { "endpoint": "aime_test111" },
  "cards": [
    {
      "id": "...",
      "value": "11111111111111111111",
      "note": "主力",
      "presetId": "ocean",
      "createdAt": 0
    }
  ]
}
```

## 隐私

卡号由用户自行输入，仅存于本机 localStorage，仓库内无硬编码真实卡号。

## 技术栈

Vue 3、Vite 6、TypeScript、Naive UI（中文 locale）、`fetch`
