/**
 * DashScope WebSearch MCP Server
 *
 * 这是一个基于 Model Context Protocol (MCP) 的服务器实现，
 * 提供阿里云 DashScope WebSearch API 的访问能力。
 *
 * @module dashscope-websearch-proxy
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js"
import * as z from "zod/v4"

/**
 * 创建 MCP 服务器实例
 * @type {McpServer}
 */
const server = new McpServer({
  name: "dashscope-websearch-proxy",
  version: "1.0.0"
})

/**
 * 注册 websearch 工具
 *
 * 该工具调用阿里云 DashScope WebSearch API 执行网络搜索
 *
 * @param {string} query - 搜索查询词
 * @returns {Promise<{content: Array<{type: string, text: string}>}>} 搜索结果或错误信息
 */
server.registerTool(
  "websearch",
  {
    description: "Search the web using DashScope",
    inputSchema: {
      query: z.string().describe("Search query")
    }
  },
  async ({ query }) => {
    try {
      // 调用 DashScope WebSearch API
      const response = await fetch(
        "https://dashscope.aliyuncs.com/api/v1/mcps/WebSearch",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            // 从环境变量读取 API 密钥
            "Authorization": `Bearer ${process.env.DASHSCOPE_KEY}`
          },
          body: JSON.stringify({
            query
          })
        }
      )

      // 处理 HTTP 错误响应
      if (!response.ok) {
        return {
          content: [
            {
              type: "text",
              text: `DashScope error: ${response.status}`
            }
          ]
        }
      }

      // 解析并返回搜索结果
      const data = await response.json()

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(data, null, 2)
          }
        ]
      }

    } catch (err) {
      // 捕获网络错误或其他异常
      return {
        content: [
          {
            type: "text",
            text: `Error: ${err.message}`
          }
        ]
      }
    }
  }
)

// 创建 stdio 传输层并启动服务器
const transport = new StdioServerTransport()
await server.connect(transport)