import {
  IAuthenticateGeneric,
  ICredentialTestRequest,
  ICredentialType,
  INodeProperties,
} from 'n8n-workflow';

export class CrawloraWebApi implements ICredentialType {
  name = 'crawloraWebApi';

  displayName = 'Crawlora API';

  documentationUrl = 'https://crawlora.net/docs?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-crawlora-web';

  properties: INodeProperties[] = [
    {
      displayName: 'API Key',
      name: 'apiKey',
      type: 'string',
      typeOptions: { password: true },
      default: '',
      required: true,
      description:
        'Your Crawlora API key. Create one at [https://crawlora.net/app/api-keys](https://crawlora.net/app/api-keys?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-crawlora-web).',
    },
  ];

  authenticate: IAuthenticateGeneric = {
    type: 'generic',
    properties: {
      headers: {
        'x-api-key': '={{$credentials.apiKey}}',
      },
    },
  };

  test: ICredentialTestRequest = {
    request: {
      baseURL: 'https://api.crawlora.net/api/v1',
      url: '/usage/me/overview',
      method: 'GET',
    },
  };
}
