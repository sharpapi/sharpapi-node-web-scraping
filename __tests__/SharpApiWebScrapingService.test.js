const { SharpApiWebScrapingService } = require('../src');
const { version } = require('../package.json');

describe('SharpApiWebScrapingService', () => {
  test('gets /utilities/scrape_url with the URL as a query parameter', async () => {
    const service = new SharpApiWebScrapingService('test-api-key');
    const response = { data: { url: 'https://example.com', scraped_data: { title: 'Example' } } };
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue(response);

    const result = await service.scrapeUrl('https://example.com');

    expect(makeRequest).toHaveBeenCalledWith('GET', '/utilities/scrape_url', { url: 'https://example.com' });
    expect(result).toBe(response);
  });

  test('sends the package version in the User-Agent', () => {
    const service = new SharpApiWebScrapingService('test-api-key');

    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-web-scraping/${version}`);
  });
});
