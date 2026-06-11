import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { videosDescription } from './resources/videos';

export class GoogleapisVideointelligence implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Videointelligence',
		name: 'N8nDevGoogleapisVideointelligence',
		icon: { light: 'file:./googleapis-videointelligence.png', dark: 'file:./googleapis-videointelligence.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Detects objects, explicit content, scene changes. Annotates regions, transcribes speech. Supports async and streaming APIs.',
		defaults: { name: 'Googleapis Videointelligence' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisVideointelligenceApi',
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
					"name": "Videos",
					"value": "Videos",
					"description": ""
				}
			],
			"default": ""
		},
		...videosDescription
		],
	};
}
