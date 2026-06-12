import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApptigentApi implements ICredentialType {
        name = 'N8nDevApptigentApi';

        displayName = 'Apptigent API';

        icon: Icon = { light: 'file:../nodes/Apptigent/apptigent.png', dark: 'file:../nodes/Apptigent/apptigent.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://connect.apptigent.com/api/utilities',
                        required: true,
                        placeholder: 'https://connect.apptigent.com/api/utilities',
                        description: 'The base URL of your Apptigent API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-IBM-Client-Id': '={{$credentials.apiKey}}',
                        },
                },
        };


}
