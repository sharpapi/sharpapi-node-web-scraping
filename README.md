![SharpAPI GitHub cover](https://sharpapi.com/sharpapi-github-php-bg.jpg "SharpAPI Node.js Client")

# Web Scraping API for Node.js

## 🌐 Scrape web content with ease — powered by SharpAPI.

[![npm version](https://img.shields.io/npm/v/@sharpapi/sharpapi-node-web-scraping.svg)](https://www.npmjs.com/package/@sharpapi/sharpapi-node-web-scraping)
[![License](https://img.shields.io/npm/l/@sharpapi/sharpapi-node-web-scraping.svg)](LICENSE)

**SharpAPI Web Scraping** fetches and extracts content from web pages, providing structured data including page metadata, content, links, and more in a machine-readable JSON format. Perfect for data collection, content aggregation, SEO analysis, and research.

Learn more about the [Web Scraping API](https://sharpapi.com/en/catalog/utility/web-scraping-api) on SharpAPI.com.

---

## 📋 Table of Contents

1. [Requirements](#requirements)
2. [Installation](#installation)
3. [Usage](#usage)
4. [API Documentation](#api-documentation)
5. [Examples](#examples)
6. [Use Cases](#use-cases)
7. [Response Format](#response-format)
8. [AI Integration](#ai-integration)
9. [API Endpoint](#api-endpoint)
10. [Error Handling](#error-handling)
11. [Related Packages](#related-packages)
12. [License](#license)

---

## Requirements

- Node.js >= 16.x
- npm or yarn

---

## Installation

### Step 1. Install the package via npm:

```bash
npm install @sharpapi/sharpapi-node-web-scraping
```

### Step 2. Get your API key

Visit [SharpAPI.com](https://sharpapi.com/) to get your API key.

---

## Usage

```javascript
const { SharpApiWebScrapingService } = require('@sharpapi/sharpapi-node-web-scraping');

const apiKey = process.env.SHARP_API_KEY; // Store your API key in environment variables
const service = new SharpApiWebScrapingService(apiKey);

async function scrapeWebsite() {
  try {
    // Scrape a webpage
    const data = (await service.scrapeUrl('https://sharpapi.com')).data.scraped_data;

    console.log('Title:', data.title);
    console.log('Description:', data.meta_tags.description);
    console.log('Keywords:', data.meta_tags.keywords);
    console.log('Content length:', data.content_text.length);
    console.log('Links found:', data.links.internal.length + data.links.external.length);
  } catch (error) {
    console.error('Error:', error.message);
  }
}

scrapeWebsite();
```

---

## API Documentation

This endpoint is **synchronous** and returns data immediately (no polling required).

### Method

#### `scrapeUrl(url)`

Scrape a webpage and extract its content in structured format.

**Parameters:**
- `url` (string, required): Public URL to scrape, including the scheme (e.g., 'https://example.com')

**Returns:** Promise<object> - axios response; `response.data` holds `url`, `timestamp` and `scraped_data` (the page data)

**Extracts:**
- **Page metadata**: Title, description, keywords, author
- **Open Graph tags**: OG:title, OG:description, OG:image, OG:type
- **Twitter Card tags**: Twitter:card, Twitter:title, Twitter:description
- **Content**: Headings, paragraphs and lists (`content_structured`, `content_lists`), HTML and Markdown, plus all visible text (`content_text`, `content_markdown_full`)
- **Links**: Internal and external link URLs
- **Meta information**: Language, charset, viewport, canonical URL
- **Timestamps**: Extraction date and time

**Example:**
```javascript
const data = (await service.scrapeUrl('https://example.com')).data.scraped_data;
console.log('Page Title:', data.title);
console.log('Main Content:', data.content_text);
console.log('All Links:', data.links);
```

---

## Examples

### Basic Web Scraping

```javascript
const { SharpApiWebScrapingService } = require('@sharpapi/sharpapi-node-web-scraping');

const service = new SharpApiWebScrapingService(process.env.SHARP_API_KEY);

async function scrapeExample() {
  const result = (await service.scrapeUrl('https://sharpapi.com')).data.scraped_data;

  console.log('=== Page Information ===');
  console.log('Title:', result.title);
  console.log('Description:', result.meta_tags.description);
  console.log('Language:', result.detected_language);
  console.log('Canonical URL:', result.headers.canonical);

  console.log('\n=== Content ===');
  console.log('Characters:', result.content_text.length);
  console.log('Preview:', result.content_text.substring(0, 200) + '...');

  console.log('\n=== Links Found ===');
  console.log('Internal links:', result.links.internal.length);
  result.links.internal.slice(0, 5).forEach(url => {
    console.log(`- ${url}`);
  });
}

scrapeExample();
```

### Extract Social Media Metadata

```javascript
const service = new SharpApiWebScrapingService(process.env.SHARP_API_KEY);

async function getSocialMetadata(url) {
  const data = (await service.scrapeUrl(url)).data.scraped_data;

  console.log('=== Open Graph Tags ===');
  console.log('OG:Title:', data.open_graph['og:title']);
  console.log('OG:Description:', data.open_graph['og:description']);
  console.log('OG:Image:', data.open_graph['og:image']);
  console.log('OG:Type:', data.open_graph['og:type']);

  console.log('\n=== Twitter Card ===');
  console.log('Card Type:', data.twitter_card['twitter:card']);
  console.log('Title:', data.twitter_card['twitter:title']);
  console.log('Description:', data.twitter_card['twitter:description']);
  console.log('Image:', data.twitter_card['twitter:image']);
}

getSocialMetadata('https://example.com/article');
```

### SEO Analysis

```javascript
const service = new SharpApiWebScrapingService(process.env.SHARP_API_KEY);

async function analyzeSEO(url) {
  const data = (await service.scrapeUrl(url)).data.scraped_data;

  console.log('=== SEO Analysis ===');
  console.log('Title:', data.title, `(${data.title.length} chars)`);
  console.log('Meta Description:', data.meta_tags.description);
  console.log('Keywords:', data.meta_tags.keywords);
  console.log('Canonical URL:', data.headers.canonical);
  console.log('Language:', data.detected_language);

  console.log('\n=== Headings Structure ===');
  data.content_structured
    .filter(item => /^h[1-6]$/.test(item.tag))
    .forEach(heading => {
      console.log(`${heading.tag}: ${heading.content}`);
    });

  console.log('\n=== Link Analysis ===');
  const internalLinks = data.links.internal;
  const externalLinks = data.links.external;
  console.log(`Internal links: ${internalLinks.length}`);
  console.log(`External links: ${externalLinks.length}`);
}

analyzeSEO('https://your-website.com');
```

### Content Extraction for AI Processing

```javascript
const service = new SharpApiWebScrapingService(process.env.SHARP_API_KEY);

async function extractForAI(url) {
  const data = (await service.scrapeUrl(url)).data.scraped_data;

  // Extract clean content for AI processing
  const cleanContent = {
    title: data.title,
    description: data.meta_tags.description,
    mainContent: data.content_text,
    language: data.detected_language,
    author: data.meta_tags.author
  };

  console.log('Extracted content ready for AI processing:');
  console.log(JSON.stringify(cleanContent, null, 2));

  // Now you can pass this to SharpAPI AI endpoints:
  // - Summarization: @sharpapi/sharpapi-node-summarize-text
  // - Translation: @sharpapi/sharpapi-node-translate
  // - Keywords: @sharpapi/sharpapi-node-generate-keywords
  // - SEO Tags: @sharpapi/sharpapi-node-seo-tags
}

extractForAI('https://blog.example.com/article');
```

### Competitor Analysis

```javascript
const service = new SharpApiWebScrapingService(process.env.SHARP_API_KEY);

async function analyzeCompetitor(url) {
  const data = (await service.scrapeUrl(url)).data.scraped_data;

  console.log('=== Competitor Analysis ===');
  console.log('Domain:', new URL(url).hostname);
  console.log('Title Strategy:', data.title);
  console.log('Description:', data.meta_tags.description);
  console.log('Keywords Focus:', data.meta_tags.keywords);

  console.log('\n=== Content Strategy ===');
  console.log('Content Length:', data.content_text.length, 'characters');
  console.log('Word Count (approx):', data.content_text.split(/\s+/).length);

  console.log('\n=== Link Building ===');
  const externalLinks = data.links.external;
  console.log('External Links:', externalLinks.length);
  externalLinks.slice(0, 10).forEach(link => {
    console.log(`  - ${link}`);
  });
}

analyzeCompetitor('https://competitor-website.com');
```

---

## Use Cases

- **Content Aggregation**: Collect content from multiple sources
- **Price Monitoring**: Track competitor pricing and availability
- **Research**: Gather data for analysis and insights
- **Lead Generation**: Extract business information from websites
- **Market Intelligence**: Monitor industry trends and news
- **SEO Analysis**: Analyze competitor websites and content
- **Content Curation**: Extract articles for content platforms
- **Social Media Monitoring**: Track mentions and brand presence
- **Data Enrichment**: Enhance existing data with web-sourced information
- **Competitive Intelligence**: Analyze competitor strategies

---

## Response Format

The API returns a comprehensive JSON object with the following structure:

```json
{
  "url": "https://example.com/pricing",
  "timestamp": "2026-06-15T12:00:00.000000Z",
  "scraped_data": {
    "title": "Pricing | Example",
    "detected_language": "en",
    "headers": {
      "charset": "utf-8",
      "contentType": null,
      "viewport": ["width=device-width", "initial-scale=1"],
      "canonical": "https://example.com/pricing",
      "csrfToken": null
    },
    "meta_tags": {
      "author": null,
      "image": null,
      "keywords": ["pricing", "plans"],
      "description": "Plans for every team"
    },
    "open_graph": { "og:title": "Pricing" },
    "twitter_card": { "twitter:card": "summary" },
    "content_structured": [
      { "tag": "h1", "content": "Simple pricing" },
      { "tag": "p", "content": "Choose a plan that fits your team." }
    ],
    "content_lists": [{ "type": "ul", "items": ["Unlimited projects"] }],
    "content_html": "<h1>Simple pricing</h1>...",
    "content_markdown": "# Simple pricing...",
    "content_keywords_index": ["simple pricing", "plan", "team"],
    "links": {
      "internal": ["https://example.com/docs"],
      "external": ["https://github.com/example"]
    },
    "content_text": "Simple pricing\nChoose a plan that fits your team.\n...",
    "content_markdown_full": "# Simple pricing\n\n..."
  }
}
```

---

## AI Integration

The extracted data can be seamlessly integrated with **SharpAPI's AI-powered endpoints** for further analysis:

### Text Processing
- **[@sharpapi/sharpapi-node-summarize-text](https://www.npmjs.com/package/@sharpapi/sharpapi-node-summarize-text)** - Summarize extracted content
- **[@sharpapi/sharpapi-node-paraphrase](https://www.npmjs.com/package/@sharpapi/sharpapi-node-paraphrase)** - Rewrite content
- **[@sharpapi/sharpapi-node-translate](https://www.npmjs.com/package/@sharpapi/sharpapi-node-translate)** - Translate to other languages

### SEO & Keywords
- **[@sharpapi/sharpapi-node-generate-keywords](https://www.npmjs.com/package/@sharpapi/sharpapi-node-generate-keywords)** - Extract keywords
- **[@sharpapi/sharpapi-node-seo-tags](https://www.npmjs.com/package/@sharpapi/sharpapi-node-seo-tags)** - Generate SEO tags

### Content Analysis
- **[@sharpapi/sharpapi-node-detect-spam](https://www.npmjs.com/package/@sharpapi/sharpapi-node-detect-spam)** - Detect spam content
- **[@sharpapi/sharpapi-node-product-review-sentiment](https://www.npmjs.com/package/@sharpapi/sharpapi-node-product-review-sentiment)** - Analyze sentiment

### Example Integration

```javascript
const { SharpApiWebScrapingService } = require('@sharpapi/sharpapi-node-web-scraping');
const { SharpApiSummarizeTextService } = require('@sharpapi/sharpapi-node-summarize-text');

const scrapingService = new SharpApiWebScrapingService(process.env.SHARP_API_KEY);
const summarizeService = new SharpApiSummarizeTextService(process.env.SHARP_API_KEY);

async function scrapeAndSummarize(url) {
  // 1. Scrape the webpage
  const scraped = (await scrapingService.scrapeUrl(url)).data.scraped_data;

  // 2. Summarize the content
  const statusUrl = await summarizeService.summarizeText(scraped.content_text);
  const summary = await summarizeService.fetchResults(statusUrl);

  console.log('Original length:', scraped.content_text.length);
  console.log('Summary:', summary.getResultJson());
}

scrapeAndSummarize('https://blog.example.com/long-article');
```

---

## API Endpoint

**GET** `/utilities/scrape_url?url={url}`

This endpoint is **synchronous** and returns 200 OK immediately. Pages are fetched without running JavaScript.

For detailed API specifications, refer to:
- [Postman Documentation](https://documenter.getpostman.com/view/31106842/2s9Ye8faUp)
- [Product Page](https://sharpapi.com/en/catalog/utility/web-scraping-api)

---

## Error Handling

API errors throw `SharpApiError` (from `@sharpapi/sharpapi-node-core`) with `statusCode` and `message`; a 402 (quota too low) also has `estimatedWords` and `remainingWords`. Results are in `response.data`.

---

## Related Packages

- [@sharpapi/sharpapi-node-detect-urls](https://www.npmjs.com/package/@sharpapi/sharpapi-node-detect-urls) - Extract URLs from text
- [@sharpapi/sharpapi-node-detect-emails](https://www.npmjs.com/package/@sharpapi/sharpapi-node-detect-emails) - Extract emails from text
- [@sharpapi/sharpapi-node-summarize-text](https://www.npmjs.com/package/@sharpapi/sharpapi-node-summarize-text) - Summarize content
- [@sharpapi/sharpapi-node-seo-tags](https://www.npmjs.com/package/@sharpapi/sharpapi-node-seo-tags) - Generate SEO tags

Related APIs on SharpAPI.com:

- [Summarize Text API](https://sharpapi.com/en/catalog/ai/content-marketing-automation/summarize-text)
- [SEO & Social Media Tags Generator API](https://sharpapi.com/en/catalog/ai/seo/seo-social-media-tags-generator)
- [Keywords/Tags Generator API](https://sharpapi.com/en/catalog/ai/content-marketing-automation/keywords-tags-generator)

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

## Support

- **Documentation**: [SharpAPI.com Documentation](https://sharpapi.com/documentation)
- **Issues**: [GitHub Issues](https://github.com/sharpapi/sharpapi-node-web-scraping/issues)
- **Email**: contact@sharpapi.com

---

**Powered by [SharpAPI](https://sharpapi.com/) - AI-Powered API Workflow Automation**
