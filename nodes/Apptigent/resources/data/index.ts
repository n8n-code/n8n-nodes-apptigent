import type { INodeProperties } from 'n8n-workflow';

export const dataDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					]
				}
			},
			"options": [
				{
					"name": "CSV To JSON",
					"value": "CSV To JSON",
					"action": "Data - CSV to JSON",
					"description": "Convert a CSV string to a JSON array",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CSVtoJSON"
						}
					}
				},
				{
					"name": "JSON To CSV",
					"value": "JSON To CSV",
					"action": "Data - JSON to CSV",
					"description": "Convert a JSON array to CSV string",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/JSONtoCSV"
						}
					}
				},
				{
					"name": "JSON To HTML",
					"value": "JSON To HTML",
					"action": "Data - JSON to HTML Table",
					"description": "Convert a JSON array to an HTML table",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/JSONtoHTML"
						}
					}
				},
				{
					"name": "JSON To XML",
					"value": "JSON To XML",
					"action": "Data - JSON to XML",
					"description": "Convert a JSON object to an XML string",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/JSONtoXML"
						}
					}
				},
				{
					"name": "Query JSON",
					"value": "Query JSON",
					"action": "Data - Query JSON",
					"description": "Query a JSON object using a JSONPath expression",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/QueryJSON"
						}
					}
				},
				{
					"name": "Query XML",
					"value": "Query XML",
					"action": "Data - Query XML",
					"description": "Query an XML string using an XPath expression",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/QueryXML"
						}
					}
				},
				{
					"name": "XML To JSON",
					"value": "XML To JSON",
					"action": "Data - XML to JSON",
					"description": "Convert an XML string to a JSON object",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/XMLtoJSON"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /CSVtoJSON",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					],
					"operation": [
						"CSV To JSON"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Header",
			"name": "header",
			"type": "boolean",
			"default": true,
			"description": "Include header row",
			"routing": {
				"send": {
					"property": "header",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					],
					"operation": [
						"CSV To JSON"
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
			"description": "CSV string",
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
						"Data"
					],
					"operation": [
						"CSV To JSON"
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
						"Data"
					],
					"operation": [
						"CSV To JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /JSONtoCSV",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					],
					"operation": [
						"JSON To CSV"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Header",
			"name": "header",
			"type": "boolean",
			"default": true,
			"description": "Include header row",
			"routing": {
				"send": {
					"property": "header",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					],
					"operation": [
						"JSON To CSV"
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
			"description": "JSON array object",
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
						"Data"
					],
					"operation": [
						"JSON To CSV"
					]
				}
			}
		},
		{
			"displayName": "Omit",
			"name": "omit",
			"type": "string",
			"default": "",
			"description": "Columns to omit (comma separated)",
			"routing": {
				"send": {
					"property": "omit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					],
					"operation": [
						"JSON To CSV"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"type": "string",
			"default": "",
			"description": "Column order (comma separated)",
			"routing": {
				"send": {
					"property": "order",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					],
					"operation": [
						"JSON To CSV"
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
						"Data"
					],
					"operation": [
						"JSON To CSV"
					]
				}
			}
		},
		{
			"displayName": "POST /JSONtoHTML",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					],
					"operation": [
						"JSON To HTML"
					]
				}
			}
		},
		{
			"displayName": "Alternate",
			"name": "alternate",
			"type": "string",
			"default": "",
			"description": "Alternate header row markup",
			"routing": {
				"send": {
					"property": "alternate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					],
					"operation": [
						"JSON To HTML"
					]
				}
			}
		},
		{
			"displayName": "Attributes",
			"name": "attributes",
			"type": "string",
			"default": "",
			"description": "Optional table attributes (single quoted values)",
			"routing": {
				"send": {
					"property": "attributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					],
					"operation": [
						"JSON To HTML"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Header",
			"name": "header",
			"type": "boolean",
			"default": true,
			"description": "Include header row",
			"routing": {
				"send": {
					"property": "header",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					],
					"operation": [
						"JSON To HTML"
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
			"description": "JSON array object",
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
						"Data"
					],
					"operation": [
						"JSON To HTML"
					]
				}
			}
		},
		{
			"displayName": "Omit",
			"name": "omit",
			"type": "string",
			"default": "",
			"description": "Columns to omit (comma separated)",
			"routing": {
				"send": {
					"property": "omit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					],
					"operation": [
						"JSON To HTML"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"type": "string",
			"default": "",
			"description": "Column order (comma separated)",
			"routing": {
				"send": {
					"property": "order",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					],
					"operation": [
						"JSON To HTML"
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
						"Data"
					],
					"operation": [
						"JSON To HTML"
					]
				}
			}
		},
		{
			"displayName": "POST /JSONtoXML",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					],
					"operation": [
						"JSON To XML"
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
			"description": "JSON array object",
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
						"Data"
					],
					"operation": [
						"JSON To XML"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Root",
			"name": "root",
			"type": "string",
			"default": "",
			"description": "Name of root node",
			"routing": {
				"send": {
					"property": "root",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					],
					"operation": [
						"JSON To XML"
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
						"Data"
					],
					"operation": [
						"JSON To XML"
					]
				}
			}
		},
		{
			"displayName": "POST /QueryJSON",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					],
					"operation": [
						"Query JSON"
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
			"description": "XML or JSON string",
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
						"Data"
					],
					"operation": [
						"Query JSON"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Query",
			"name": "query",
			"type": "string",
			"default": "",
			"description": "XPath or JSONPath query",
			"routing": {
				"send": {
					"property": "query",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					],
					"operation": [
						"Query JSON"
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
						"Data"
					],
					"operation": [
						"Query JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /QueryXML",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					],
					"operation": [
						"Query XML"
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
			"description": "XML or JSON string",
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
						"Data"
					],
					"operation": [
						"Query XML"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Query",
			"name": "query",
			"type": "string",
			"default": "",
			"description": "XPath or JSONPath query",
			"routing": {
				"send": {
					"property": "query",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					],
					"operation": [
						"Query XML"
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
						"Data"
					],
					"operation": [
						"Query XML"
					]
				}
			}
		},
		{
			"displayName": "POST /XMLtoJSON",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Data"
					],
					"operation": [
						"XML To JSON"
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
			"description": "XML string",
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
						"Data"
					],
					"operation": [
						"XML To JSON"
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
						"Data"
					],
					"operation": [
						"XML To JSON"
					]
				}
			}
		},
];
