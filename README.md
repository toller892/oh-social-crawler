# oh-social-crawler

[English](#english) | [中文](#中文)

---

## English

### Social Media Data Collection for OpenClaw

Intelligent social media crawler supporting multiple platforms with AI-powered content analysis.

#### Features

- 🌐 **Multi-Platform**: Twitter, Reddit, LinkedIn, Weibo, Xiaohongshu
- 🤖 **AI Analysis**: Automatic content summarization and sentiment analysis
- 📊 **Data Export**: JSON, CSV, Markdown formats
- 🔍 **Smart Filtering**: Keyword, hashtag, user-based filtering
- ⚡ **Rate Limiting**: Respect platform limits automatically
- 💾 **Local Storage**: Privacy-first, data stays on your machine

#### Quick Start

1. **Clone this repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/oh-social-crawler.git
   cd oh-social-crawler
   ```

2. **Configure platforms**
   ```bash
   cp config.example.json config.json
   # Edit config.json with your API keys
   ```

3. **Run a crawl**
   ```bash
   node index.js crawl twitter --query "OpenClaw" --limit 100
   ```

#### Usage Examples

**Crawl Twitter:**
```bash
node index.js crawl twitter --query "AI agents" --limit 50
```

**Analyze sentiment:**
```bash
node index.js analyze --file data/twitter-results.json
```

**Export to CSV:**
```bash
node index.js export --file data/twitter-results.json --format csv
```

#### Supported Platforms

- **Twitter/X**: Tweets, threads, user profiles
- **Reddit**: Posts, comments, subreddits
- **LinkedIn**: Posts, articles (limited)
- **Weibo**: Posts, comments, hot topics
- **Xiaohongshu**: Notes, user content

#### Configuration

```json
{
  "platforms": {
    "twitter": {
      "enabled": true,
      "apiKey": "your-key",
      "rateLimit": 100
    }
  },
  "analysis": {
    "sentiment": true,
    "summarize": true,
    "extractKeywords": true
  }
}
```

#### Privacy & Ethics

- Respects robots.txt and platform ToS
- Rate limiting to avoid overload
- No personal data collection without consent
- Local storage only, no external uploads

#### Requirements

- Node.js >= 18
- Platform API keys (optional, public data works without)

#### License

MIT

---

## 中文

### OpenClaw 社交媒体数据采集工具

支持多平台的智能社交媒体爬虫，带 AI 内容分析。

#### 功能特性

- 🌐 **多平台支持**：Twitter、Reddit、LinkedIn、微博、小红书
- 🤖 **AI 分析**：自动内容摘要和情感分析
- 📊 **数据导出**：JSON、CSV、Markdown 格式
- 🔍 **智能过滤**：关键词、话题标签、用户筛选
- ⚡ **速率限制**：自动遵守平台限制
- 💾 **本地存储**：隐私优先，数据保存在本地

#### 快速开始

1. **克隆仓库**
   ```bash
   git clone https://github.com/YOUR_USERNAME/oh-social-crawler.git
   cd oh-social-crawler
   ```

2. **配置平台**
   ```bash
   cp config.example.json config.json
   # 编辑 config.json 填入 API 密钥
   ```

3. **运行爬取**
   ```bash
   node index.js crawl twitter --query "OpenClaw" --limit 100
   ```

#### 使用示例

**爬取 Twitter：**
```bash
node index.js crawl twitter --query "AI agents" --limit 50
```

**分析情感：**
```bash
node index.js analyze --file data/twitter-results.json
```

**导出为 CSV：**
```bash
node index.js export --file data/twitter-results.json --format csv
```

#### 支持平台

- **Twitter/X**：推文、话题串、用户资料
- **Reddit**：帖子、评论、子版块
- **LinkedIn**：帖子、文章（有限）
- **微博**：帖子、评论、热门话题
- **小红书**：笔记、用户内容

#### 配置

```json
{
  "platforms": {
    "twitter": {
      "enabled": true,
      "apiKey": "your-key",
      "rateLimit": 100
    }
  },
  "analysis": {
    "sentiment": true,
    "summarize": true,
    "extractKeywords": true
  }
}
```

#### 隐私与道德

- 遵守 robots.txt 和平台服务条款
- 速率限制避免过载
- 未经同意不收集个人数据
- 仅本地存储，不上传外部

#### 依赖要求

- Node.js >= 18
- 平台 API 密钥（可选，公开数据无需密钥）

#### 许可证

MIT
