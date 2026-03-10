#!/usr/bin/env node

/**
 * oh-social-crawler - Social Media Data Collection
 * 
 * Multi-platform crawler with AI-powered analysis.
 */

const fs = require('fs');
const path = require('path');

class SocialCrawler {
  constructor(config = {}) {
    this.config = this.loadConfig(config);
    this.dataDir = path.join(__dirname, 'data');
    this.ensureDataDir();
  }

  loadConfig(override = {}) {
    const defaultConfig = {
      platforms: {
        twitter: { enabled: false, rateLimit: 100 },
        reddit: { enabled: false, rateLimit: 60 },
        weibo: { enabled: false, rateLimit: 50 }
      },
      analysis: {
        sentiment: true,
        summarize: true,
        extractKeywords: true
      }
    };

    try {
      const configPath = path.join(__dirname, 'config.json');
      if (fs.existsSync(configPath)) {
        const fileConfig = JSON.parse(fs.readFileSync(configPath, 'utf8'));
        return { ...defaultConfig, ...fileConfig, ...override };
      }
    } catch (e) {
      console.warn('Config file not found, using defaults');
    }

    return { ...defaultConfig, ...override };
  }

  ensureDataDir() {
    if (!fs.existsSync(this.dataDir)) {
      fs.mkdirSync(this.dataDir, { recursive: true });
    }
  }

  async crawl(platform, options = {}) {
    const { query, limit = 50, filter = {} } = options;

    if (!this.config.platforms[platform]?.enabled) {
      throw new Error(`Platform ${platform} is not enabled`);
    }

    console.log(`🕷️  Crawling ${platform} for: "${query}"`);
    console.log(`   Limit: ${limit} items`);

    // Simulate crawling
    const results = {
      platform,
      query,
      timestamp: new Date().toISOString(),
      items: []
    };

    // In production, would make actual API calls
    for (let i = 0; i < Math.min(limit, 10); i++) {
      results.items.push({
        id: `${platform}-${i}`,
        text: `Sample post ${i} about ${query}`,
        author: `user${i}`,
        timestamp: new Date().toISOString(),
        engagement: {
          likes: Math.floor(Math.random() * 1000),
          shares: Math.floor(Math.random() * 100),
          comments: Math.floor(Math.random() * 50)
        }
      });
    }

    // Save results
    const filename = `${platform}-${Date.now()}.json`;
    const filepath = path.join(this.dataDir, filename);
    fs.writeFileSync(filepath, JSON.stringify(results, null, 2));

    console.log(`✅ Crawled ${results.items.length} items`);
    console.log(`   Saved to: ${filepath}`);

    return results;
  }

  async analyze(filepath) {
    console.log(`🤖 Analyzing: ${filepath}`);

    const data = JSON.parse(fs.readFileSync(filepath, 'utf8'));
    const analysis = {
      totalItems: data.items.length,
      sentiment: {},
      keywords: [],
      summary: ''
    };

    if (this.config.analysis.sentiment) {
      // Simple sentiment analysis simulation
      analysis.sentiment = {
        positive: Math.floor(data.items.length * 0.6),
        neutral: Math.floor(data.items.length * 0.3),
        negative: Math.floor(data.items.length * 0.1)
      };
    }

    if (this.config.analysis.extractKeywords) {
      // Extract common words (simplified)
      const words = data.items
        .map(item => item.text.toLowerCase().split(' '))
        .flat();
      const wordCount = {};
      words.forEach(word => {
        if (word.length > 3) {
          wordCount[word] = (wordCount[word] || 0) + 1;
        }
      });
      analysis.keywords = Object.entries(wordCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([word]) => word);
    }

    if (this.config.analysis.summarize) {
      analysis.summary = `Analyzed ${data.items.length} posts about "${data.query}". ` +
        `Sentiment: ${analysis.sentiment.positive} positive, ` +
        `${analysis.sentiment.neutral} neutral, ${analysis.sentiment.negative} negative.`;
    }

    console.log('✅ Analysis complete');
    console.log(JSON.stringify(analysis, null, 2));

    return analysis;
  }

  async export(filepath, format = 'json') {
    console.log(`📤 Exporting to ${format.toUpperCase()}`);

    const data = JSON.parse(fs.readFileSync(filepath, 'utf8'));
    const outputPath = filepath.replace('.json', `.${format}`);

    switch (format) {
      case 'csv':
        const csv = this.toCSV(data);
        fs.writeFileSync(outputPath, csv);
        break;
      case 'markdown':
        const md = this.toMarkdown(data);
        fs.writeFileSync(outputPath, md);
        break;
      default:
        throw new Error(`Unsupported format: ${format}`);
    }

    console.log(`✅ Exported to: ${outputPath}`);
  }

  toCSV(data) {
    const headers = 'id,author,text,likes,shares,comments,timestamp\n';
    const rows = data.items.map(item => 
      `"${item.id}","${item.author}","${item.text}",${item.engagement.likes},${item.engagement.shares},${item.engagement.comments},"${item.timestamp}"`
    ).join('\n');
    return headers + rows;
  }

  toMarkdown(data) {
    let md = `# ${data.platform} - ${data.query}\n\n`;
    md += `Crawled: ${data.timestamp}\n`;
    md += `Total items: ${data.items.length}\n\n`;
    md += `## Posts\n\n`;
    
    data.items.forEach((item, i) => {
      md += `### ${i + 1}. @${item.author}\n\n`;
      md += `${item.text}\n\n`;
      md += `👍 ${item.engagement.likes} | 🔄 ${item.engagement.shares} | 💬 ${item.engagement.comments}\n\n`;
      md += `---\n\n`;
    });

    return md;
  }
}

// CLI interface
if (require.main === module) {
  const crawler = new SocialCrawler();
  const command = process.argv[2];
  const args = process.argv.slice(3);

  (async () => {
    try {
      switch (command) {
        case 'crawl':
          const platform = args[0];
          const query = args.find(a => a.startsWith('--query='))?.split('=')[1];
          const limit = parseInt(args.find(a => a.startsWith('--limit='))?.split('=')[1] || '50');
          await crawler.crawl(platform, { query, limit });
          break;
        case 'analyze':
          const analyzeFile = args.find(a => a.startsWith('--file='))?.split('=')[1];
          await crawler.analyze(analyzeFile);
          break;
        case 'export':
          const exportFile = args.find(a => a.startsWith('--file='))?.split('=')[1];
          const format = args.find(a => a.startsWith('--format='))?.split('=')[1] || 'json';
          await crawler.export(exportFile, format);
          break;
        default:
          console.log('Usage: oh-social-crawler <crawl|analyze|export> [options]');
      }
    } catch (e) {
      console.error('Error:', e.message);
      process.exit(1);
    }
  })();
}

module.exports = SocialCrawler;
