import type { INodeProperties } from 'n8n-workflow';

export const videosDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Videos"
					]
				}
			},
			"options": [
				{
					"name": "Videointelligence Videos Annotate",
					"value": "Videointelligence Videos Annotate",
					"action": "Videointelligence Videos Annotate",
					"description": "Performs asynchronous video annotation. Progress and results can be retrieved through the `google.longrunning.Operations` interface. `Operation.metadata` contains `AnnotateVideoProgress` (progress). `Operation.response` contains `AnnotateVideoResponse` (results).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1p3beta1/videos:annotate"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v1p3beta1/videos:annotate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Videos"
					],
					"operation": [
						"Videointelligence Videos Annotate"
					]
				}
			}
		},
		{
			"displayName": "Features",
			"name": "features",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Required. Requested video annotation features.",
			"routing": {
				"send": {
					"property": "features",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Videos"
					],
					"operation": [
						"Videointelligence Videos Annotate"
					]
				}
			}
		},
		{
			"displayName": "Input Content",
			"name": "inputContent",
			"type": "string",
			"default": "",
			"description": "The video data bytes. If unset, the input video(s) should be specified via the `input_uri`. If set, `input_uri` must be unset.",
			"routing": {
				"send": {
					"property": "inputContent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Videos"
					],
					"operation": [
						"Videointelligence Videos Annotate"
					]
				}
			}
		},
		{
			"displayName": "Input Uri",
			"name": "inputUri",
			"type": "string",
			"default": "",
			"description": "Input video location. Currently, only [Cloud Storage](https://cloud.google.com/storage/) URIs are supported. URIs must be specified in the following format: `gs://bucket-id/object-id` (other URI formats return google.rpc.Code.INVALID_ARGUMENT). For more information, see [Request URIs](https://cloud.google.com/storage/docs/request-endpoints). To identify multiple videos, a video URI may include wildcards in the `object-id`. Supported wildcards: '*' to match 0 or more characters; '?' to match 1 character. If unset, the input video should be embedded in the request as `input_content`. If set, `input_content` must be unset.",
			"routing": {
				"send": {
					"property": "inputUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Videos"
					],
					"operation": [
						"Videointelligence Videos Annotate"
					]
				}
			}
		},
		{
			"displayName": "Location ID",
			"name": "locationId",
			"type": "string",
			"default": "",
			"description": "Optional. Cloud region where annotation should take place. Supported cloud regions are: `us-east1`, `us-west1`, `europe-west1`, `asia-east1`. If no region is specified, the region will be determined based on video file location.",
			"routing": {
				"send": {
					"property": "locationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Videos"
					],
					"operation": [
						"Videointelligence Videos Annotate"
					]
				}
			}
		},
		{
			"displayName": "Output Uri",
			"name": "outputUri",
			"type": "string",
			"default": "",
			"description": "Optional. Location where the output (in JSON format) should be stored. Currently, only [Cloud Storage](https://cloud.google.com/storage/) URIs are supported. These must be specified in the following format: `gs://bucket-id/object-id` (other URI formats return google.rpc.Code.INVALID_ARGUMENT). For more information, see [Request URIs](https://cloud.google.com/storage/docs/request-endpoints).",
			"routing": {
				"send": {
					"property": "outputUri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Videos"
					],
					"operation": [
						"Videointelligence Videos Annotate"
					]
				}
			}
		},
		{
			"displayName": "Video Context",
			"name": "videoContext",
			"type": "json",
			"default": "{\n  \"explicitContentDetectionConfig\": {},\n  \"faceDetectionConfig\": {},\n  \"labelDetectionConfig\": {},\n  \"objectTrackingConfig\": {},\n  \"personDetectionConfig\": {},\n  \"segments\": [\n    {}\n  ],\n  \"shotChangeDetectionConfig\": {},\n  \"speechTranscriptionConfig\": {\n    \"audioTracks\": [\n      null\n    ],\n    \"speechContexts\": [\n      {\n        \"phrases\": [\n          null\n        ]\n      }\n    ]\n  },\n  \"textDetectionConfig\": {\n    \"languageHints\": [\n      null\n    ]\n  }\n}",
			"description": "Video context and/or feature-specific parameters.",
			"routing": {
				"send": {
					"property": "videoContext",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Videos"
					],
					"operation": [
						"Videointelligence Videos Annotate"
					]
				}
			}
		},
];
