import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { collectionsDescription } from './resources/collections';
import { dataDescription } from './resources/data';
import { dateTimeDescription } from './resources/date-time';
import { financeDescription } from './resources/finance';
import { mathDescription } from './resources/math';
import { textDescription } from './resources/text';
import { filesDescription } from './resources/files';

export class Apptigent implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Apptigent',
                name: 'N8nDevApptigent',
                icon: { light: 'file:./apptigent.png', dark: 'file:./apptigent.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'PowerTools Developer Edition: API suite for text, collection, date/time, currency manipulation.',
                defaults: { name: 'Apptigent' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevApptigentApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Collections",
					"value": "Collections",
					"description": "Arrays of base values (strings and numbers)."
				},
				{
					"name": "Data",
					"value": "Data",
					"description": "Data conversion operations."
				},
				{
					"name": "Date Time",
					"value": "Date Time",
					"description": "Date and time operations."
				},
				{
					"name": "Finance",
					"value": "Finance",
					"description": "Financial calculations and conversions."
				},
				{
					"name": "Math",
					"value": "Math",
					"description": "Mathematical calculations and conversions."
				},
				{
					"name": "Text",
					"value": "Text",
					"description": "String manipulation, parsing, conversion and related operations."
				},
				{
					"name": "Files",
					"value": "Files",
					"description": "File operations."
				}
			],
			"default": ""
		},
		...collectionsDescription,
		...dataDescription,
		...dateTimeDescription,
		...financeDescription,
		...mathDescription,
		...textDescription,
		...filesDescription
                ],
        };
}
