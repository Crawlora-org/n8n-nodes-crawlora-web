import { INodeType, INodeTypeDescription } from 'n8n-workflow';

export class CrawloraWebScraper implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'Crawlora Web Scraper',
    name: 'crawloraWebScraper',
    icon: 'file:crawlora.svg',
    group: ['transform'],
    version: 1,
    subtitle: '={{$parameter["operation"]}}',
    description: 'Turn any URL into clean Markdown, HTML, links, or metadata with Crawlora',
    defaults: {
      name: 'Crawlora Web Scraper',
    },
    inputs: ['main'],
    outputs: ['main'],
    usableAsTool: true,
    credentials: [
      {
        name: 'crawloraWebApi',
        required: true,
      },
    ],
    requestDefaults: {
      baseURL: 'https://api.crawlora.net/api/v1',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    },
    properties: [
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        options: [
          {
            name: 'Scrape',
            value: 'scrape',
            action: 'Scrape a URL',
            description: 'Scrape a single URL into Markdown, HTML, links, or metadata',
            routing: {
              request: {
                method: 'POST',
                url: '/web/scrape',
              },
              output: {
                postReceive: [
                  {
                    type: 'rootProperty',
                    properties: {
                      property: 'data',
                    },
                  },
                ],
              },
            },
          },
        ],
        default: 'scrape',
      },
      {
        displayName: 'URL',
        name: 'url',
        type: 'string',
        required: true,
        default: '',
        placeholder: 'https://example.com',
        description: 'The URL of the page to scrape',
        displayOptions: {
          show: {
            operation: ['scrape'],
          },
        },
        routing: {
          request: {
            body: {
              url: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Formats',
        name: 'formats',
        type: 'multiOptions',
        options: [
          { name: 'HTML', value: 'html' },
          { name: 'Links', value: 'links' },
          { name: 'Markdown', value: 'markdown' },
          { name: 'Metadata', value: 'metadata' },
          { name: 'Raw HTML', value: 'raw_html' },
        ],
        default: ['markdown'],
        description: 'Which output formats to return',
        displayOptions: {
          show: {
            operation: ['scrape'],
          },
        },
        routing: {
          request: {
            body: {
              formats: '={{$value}}',
            },
          },
        },
      },
      {
        displayName: 'Additional Fields',
        name: 'additionalFields',
        type: 'collection',
        placeholder: 'Add Field',
        default: {},
        displayOptions: {
          show: {
            operation: ['scrape'],
          },
        },
        options: [
          {
            displayName: 'Max Age (Ms)',
            name: 'max_age',
            type: 'number',
            default: 0,
            description:
              'Return a cached page if it is newer than this many milliseconds, which saves credits and time. Use 0 to always fetch a fresh page.',
            routing: { request: { body: { max_age: '={{$value}}' } } },
          },
          {
            displayName: 'Only Main Content',
            name: 'only_main_content',
            type: 'boolean',
            default: true,
            description:
              'Whether to strip navigation, headers, footers, and other boilerplate from the result',
            routing: { request: { body: { only_main_content: '={{$value}}' } } },
          },
          {
            displayName: 'Render Mode',
            name: 'render',
            type: 'options',
            options: [
              { name: 'Auto', value: 'auto' },
              { name: 'Headless Browser', value: 'browser' },
              { name: 'HTTP Only', value: 'http' },
              { name: 'Unblocker', value: 'unblocker' },
            ],
            default: 'auto',
            description:
              'How the page is fetched. Auto escalates from HTTP to a headless browser only when needed.',
            routing: { request: { body: { render: '={{$value}}' } } },
          },
          {
            displayName: 'Store in Cache',
            name: 'store_in_cache',
            type: 'boolean',
            default: true,
            description: 'Whether to store this scrape in the cache for later Max Age reuse',
            routing: { request: { body: { store_in_cache: '={{$value}}' } } },
          },
          {
            displayName: 'Wait For (Ms)',
            name: 'wait_for',
            type: 'number',
            default: 0,
            description:
              'Extra time in milliseconds to wait after load when rendering in a browser',
            routing: { request: { body: { wait_for: '={{$value}}' } } },
          },
        ],
      },
    ],
  };
}
