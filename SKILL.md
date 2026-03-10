# oh-social-crawler

社交媒体数据采集工具。支持多平台爬取和 AI 分析。

## 功能特性

- 🌐 多平台支持：Twitter、Reddit、微博、小红书
- 🤖 AI 分析：情感分析、内容摘要、关键词提取
- 📊 数据导出：JSON、CSV、Markdown
- 🔍 智能过滤：关键词、用户、话题标签
- ⚡ 速率限制：自动遵守平台限制
- 💾 本地存储：隐私优先

## 使用方法

### 爬取数据

```
爬取 Twitter 上关于 "OpenClaw" 的帖子，限制100条
```

### 分析数据

```
分析 data/twitter-results.json 的情感
```

### 导出数据

```
将 data/twitter-results.json 导出为 CSV
```

## 支持平台

- Twitter/X
- Reddit
- LinkedIn
- 微博
- 小红书

## 配置

在 `config.json` 中配置平台 API 密钥和分析选项。

## 隐私说明

- 遵守平台服务条款
- 仅本地存储
- 不收集个人隐私数据
- 支持匿名模式

## 依赖

- Node.js >= 18

## 许可证

MIT
