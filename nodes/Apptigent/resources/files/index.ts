import type { INodeProperties } from 'n8n-workflow';

export const filesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					]
				}
			},
			"options": [
				{
					"name": "Convert Image",
					"value": "Convert Image",
					"action": "Files - Convert Image",
					"description": "Convert an image from one format to another",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ConvertImage"
						}
					}
				},
				{
					"name": "Crop Image",
					"value": "Crop Image",
					"action": "Files - Crop Image",
					"description": "Crop an image",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CropImage"
						}
					}
				},
				{
					"name": "File To String",
					"value": "File To String",
					"action": "Files - File to string",
					"description": "Convert a file to a Base64 string",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/FileToString"
						}
					}
				},
				{
					"name": "Flip Image",
					"value": "Flip Image",
					"action": "Files - Flip Image",
					"description": "Flip an image (horizontal or vertical)",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/FlipImage"
						}
					}
				},
				{
					"name": "Generate QR Code",
					"value": "Generate QR Code",
					"action": "Files - Generate QR code",
					"description": "Generate a QR code image",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GenerateQRCode"
						}
					}
				},
				{
					"name": "Resize Image",
					"value": "Resize Image",
					"action": "Files - Resize Image",
					"description": "Resize an image",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ResizeImage"
						}
					}
				},
				{
					"name": "Rotate Image",
					"value": "Rotate Image",
					"action": "Files - Rotate Image",
					"description": "Rotate an image by specified number of degrees",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/RotateImage"
						}
					}
				},
				{
					"name": "Watermark Image",
					"value": "Watermark Image",
					"action": "Files - Watermark Image",
					"description": "Add watermark text to an image",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/WatermarkImage"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /ConvertImage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Convert Image"
					]
				}
			}
		},
		{
			"displayName": "POST /ConvertImage<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Convert Image"
					]
				}
			}
		},
		{
			"displayName": "X IBM Client ID (Header)",
			"name": "security_apikeyheader",
			"type": "string",
			"default": "",
			"description": "API key for apiKeyHeader (header: X-IBM-Client-Id)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-IBM-Client-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Convert Image"
					]
				}
			}
		},
		{
			"displayName": "POST /CropImage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Crop Image"
					]
				}
			}
		},
		{
			"displayName": "POST /CropImage<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Crop Image"
					]
				}
			}
		},
		{
			"displayName": "X IBM Client ID (Header)",
			"name": "security_apikeyheader",
			"type": "string",
			"default": "",
			"description": "API key for apiKeyHeader (header: X-IBM-Client-Id)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-IBM-Client-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Crop Image"
					]
				}
			}
		},
		{
			"displayName": "POST /FileToString",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"File To String"
					]
				}
			}
		},
		{
			"displayName": "POST /FileToString<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"File To String"
					]
				}
			}
		},
		{
			"displayName": "X IBM Client ID (Header)",
			"name": "security_apikeyheader",
			"type": "string",
			"default": "",
			"description": "API key for apiKeyHeader (header: X-IBM-Client-Id)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-IBM-Client-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"File To String"
					]
				}
			}
		},
		{
			"displayName": "POST /FlipImage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Flip Image"
					]
				}
			}
		},
		{
			"displayName": "POST /FlipImage<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Flip Image"
					]
				}
			}
		},
		{
			"displayName": "X IBM Client ID (Header)",
			"name": "security_apikeyheader",
			"type": "string",
			"default": "",
			"description": "API key for apiKeyHeader (header: X-IBM-Client-Id)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-IBM-Client-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Flip Image"
					]
				}
			}
		},
		{
			"displayName": "POST /GenerateQRCode",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Generate QR Code"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "string",
			"default": "",
			"description": "Text value(s) (vertical bar delimited by type)",
			"routing": {
				"send": {
					"property": "input",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Generate QR Code"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Payload",
			"name": "payload",
			"type": "options",
			"default": "Plain Text (string)",
			"description": "Payload type",
			"options": [
				{
					"name": "Plain Text String",
					"value": "Plain Text (string)"
				},
				{
					"name": "Bitcoin Payment Address Amount Label Message",
					"value": "Bitcoin Payment (address|amount|label|message)"
				},
				{
					"name": "Bookmark URL Title",
					"value": "Bookmark (url|title)"
				},
				{
					"name": "Calendar Event Subject Description Location Start End All Day Event True Or False Format Universal Or I Cal",
					"value": "Calendar Event (subject|description|location|start|end|allDayEvent['true' or 'false']|format ['universal' or 'iCal'])"
				},
				{
					"name": "Geolocation Latitude Longitude",
					"value": "Geolocation (latitude|longitude)"
				},
				{
					"name": "Mail Recipient Subject Message",
					"value": "Mail (recipient|subject|message)"
				},
				{
					"name": "Phone Number String",
					"value": "Phone Number (string)"
				},
				{
					"name": "SMS Number Message",
					"value": "SMS (number|message)"
				},
				{
					"name": "URL String",
					"value": "URL (string)"
				},
				{
					"name": "Wi Fi Ssid Password Authentication Mode WEP WPA Or WPA 2",
					"value": "WiFi (ssid|password|authenticationMode ['WEP', 'WPA' or 'WPA2'])"
				}
			],
			"routing": {
				"send": {
					"property": "payload",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Generate QR Code"
					]
				}
			}
		},
		{
			"displayName": "X IBM Client ID (Header)",
			"name": "security_apikeyheader",
			"type": "string",
			"default": "",
			"description": "API key for apiKeyHeader (header: X-IBM-Client-Id)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-IBM-Client-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Generate QR Code"
					]
				}
			}
		},
		{
			"displayName": "POST /ResizeImage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Resize Image"
					]
				}
			}
		},
		{
			"displayName": "POST /ResizeImage<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Resize Image"
					]
				}
			}
		},
		{
			"displayName": "X IBM Client ID (Header)",
			"name": "security_apikeyheader",
			"type": "string",
			"default": "",
			"description": "API key for apiKeyHeader (header: X-IBM-Client-Id)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-IBM-Client-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Resize Image"
					]
				}
			}
		},
		{
			"displayName": "POST /RotateImage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Rotate Image"
					]
				}
			}
		},
		{
			"displayName": "POST /RotateImage<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Rotate Image"
					]
				}
			}
		},
		{
			"displayName": "X IBM Client ID (Header)",
			"name": "security_apikeyheader",
			"type": "string",
			"default": "",
			"description": "API key for apiKeyHeader (header: X-IBM-Client-Id)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-IBM-Client-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Rotate Image"
					]
				}
			}
		},
		{
			"displayName": "POST /WatermarkImage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Watermark Image"
					]
				}
			}
		},
		{
			"displayName": "POST /WatermarkImage<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Watermark Image"
					]
				}
			}
		},
		{
			"displayName": "X IBM Client ID (Header)",
			"name": "security_apikeyheader",
			"type": "string",
			"default": "",
			"description": "API key for apiKeyHeader (header: X-IBM-Client-Id)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-IBM-Client-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Files"
					],
					"operation": [
						"Watermark Image"
					]
				}
			}
		},
];
