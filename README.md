# server-search

基于 MCP (Model Context Protocol) SDK 实现的阿里云 DashScope WebSearch 服务。

## 项目简介

这个项目提供了一个 MCP 服务器，通过标准的 stdio 传输协议，让 LLM 能够调用阿里云 DashScope 的 WebSearch API 进行网络搜索。

## 功能特性

- 支持通过 MCP 协议调用阿里云 DashScope WebSearch 能力
- 使用标准 MCP SDK，易于集成到支持 MCP 的客户端
- 简洁的工具接口，只需传入查询参数即可获取搜索结果
- 完整的错误处理和响应格式化

## 环境要求

- Node.js 18+ (自带 fetch，无需额外 polyfill)
- pnpm (推荐) 或 npm

## 安装

使用 pnpm（推荐）：

```bash
pnpm install
```

或使用 npm：

```bash
npm install
```

## 环境变量

在运行项目前，需要设置以下环境变量：

```bash
export DASHSCOPE_KEY=your_dashscope_api_key
```

你可以通过以下方式设置：

1. 直接在终端导出：`export DASHSCOPE_KEY=your_key`
2. 创建 `.env` 文件（需要自行引入 dotenv）
3. 在启动命令中直接指定

## 使用方法

### 启动服务器

```bash
pnpm start
# 或
node server.js
```

### MCP 工具说明

服务器提供以下工具：

| 工具名 | 参数 | 描述 |
|--------|------|------|
| `websearch` | `query: string` | 执行网络搜索，返回搜索结果 |

### 使用示例

在支持 MCP 的客户端（如 Claude）中配置此服务器后，可以这样使用：

```
搜索一下最近的 AI 技术新闻
```

客户端会自动调用 `websearch` 工具，传入查询内容。

## 项目结构

```
server-search/
├── server.js          # MCP 服务器主文件
├── package.json       # 项目配置和依赖
├── .gitignore         # Git 忽略文件配置
├── README.md          # 项目说明文档
├── logs/              # 日志目录
└── node_modules/      # 依赖包
```

## 依赖

- `@modelcontextprotocol/sdk` - MCP SDK，用于构建 MCP 服务器

## 注意事项

1. 需要有效的阿里云 DashScope API 密钥才能使用搜索功能
2. API 调用配额和速率限制请参考阿里云官方文档
3. 搜索结果的格式和内容由 DashScope API 返回


### Claude code 使用

```ts
{
  "mcpServers": {
    "websearch": {
      "command": "node",
      "args": ["server.js"],
      "env": {
        "DASHSCOPE_KEY": "你的新key"
      }
    }
  }
}
```

## 相关资源

- [MCP SDK 文档](https://modelcontextprotocol.io/)
- [阿里云 DashScope 文档](https://help.aliyun.com/zh/dashscope/)
- [阿里云 DashScope WebSearch API](https://help.aliyun.com/zh/model-studio/dashscope-websearch-api)
