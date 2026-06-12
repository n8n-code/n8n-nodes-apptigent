import type { INodeProperties } from 'n8n-workflow';

export const collectionsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					]
				}
			},
			"options": [
				{
					"name": "Add To Collection",
					"value": "Add To Collection",
					"action": "Collections - Add to collection",
					"description": "Add an item to a collection",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/AddToCollection"
						}
					}
				},
				{
					"name": "Collection Contains Number",
					"value": "Collection Contains Number",
					"action": "Collections - Contains number",
					"description": "Determine if a collection contains a specific number",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CollectionContainsNumber"
						}
					}
				},
				{
					"name": "Collection Contains String",
					"value": "Collection Contains String",
					"action": "Collections - Contains string",
					"description": "Determine if any items in a collection contain a specific string",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CollectionContainsString"
						}
					}
				},
				{
					"name": "Collection Ends With String",
					"value": "Collection Ends With String",
					"action": "Collections - Ends with string",
					"description": "Determine if any items in a collection end with a specific string",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CollectionEndsWithString"
						}
					}
				},
				{
					"name": "Collection Starts With String",
					"value": "Collection Starts With String",
					"action": "Collections - Starts with string",
					"description": "Determine if any items in a collection start with a specific string",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CollectionStartsWithString"
						}
					}
				},
				{
					"name": "Collection To JSON",
					"value": "Collection To JSON",
					"action": "Collections - Collection to JSON",
					"description": "Convert a collection to a named JSON object",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CollectionToJSON"
						}
					}
				},
				{
					"name": "Collection To XML",
					"value": "Collection To XML",
					"action": "Collections - Collection to XML",
					"description": "Convert a collection to an XML string",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CollectionToXML"
						}
					}
				},
				{
					"name": "Count Collection",
					"value": "Count Collection",
					"action": "Collections - Count collection",
					"description": "Count a collection of items",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CountCollection"
						}
					}
				},
				{
					"name": "Filter Collection",
					"value": "Filter Collection",
					"action": "Collections - Filter collection",
					"description": "Filter a collection of strings by keyword",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/FilterCollection"
						}
					}
				},
				{
					"name": "Remove From Collection",
					"value": "Remove From Collection",
					"action": "Collections - Remove from collection",
					"description": "Remove an item from a collection",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/RemoveFromCollection"
						}
					}
				},
				{
					"name": "Replace Values In Collection",
					"value": "Replace Values In Collection",
					"action": "Collections - Replace values in collection",
					"description": "Replace whole or partial strings in a collection",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ReplaceValuesInCollection"
						}
					}
				},
				{
					"name": "Sort Collection",
					"value": "Sort Collection",
					"action": "Collections - Sort collection",
					"description": "Sort a collection of strings",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/SortCollection"
						}
					}
				},
				{
					"name": "Split Collection",
					"value": "Split Collection",
					"action": "Collections - Split collection",
					"description": "Split a collection of items by matching value or index",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/SplitCollection"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /AddToCollection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Add To Collection"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"type": "string",
			"default": "",
			"description": "Index position for operation (leave blank to specify end of collection)",
			"routing": {
				"send": {
					"property": "index",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Add To Collection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Collection of values or objects to modify",
			"routing": {
				"send": {
					"property": "input",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Add To Collection"
					]
				}
			}
		},
		{
			"displayName": "Item",
			"name": "item",
			"type": "string",
			"default": "",
			"description": "Item (for multiple items, leave blank and use Items)",
			"routing": {
				"send": {
					"property": "item",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Add To Collection"
					]
				}
			}
		},
		{
			"displayName": "Items",
			"name": "items",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Items (Collection, for a single item leave blank and use Item)",
			"routing": {
				"send": {
					"property": "items",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Add To Collection"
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
						"Collections"
					],
					"operation": [
						"Add To Collection"
					]
				}
			}
		},
		{
			"displayName": "POST /CollectionContainsNumber",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection Contains Number"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Collection of strings to search",
			"routing": {
				"send": {
					"property": "input",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection Contains Number"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Match",
			"name": "match",
			"type": "number",
			"default": 0,
			"description": "Number to match",
			"routing": {
				"send": {
					"property": "match",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection Contains Number"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "Integer",
			"description": "Type of number - integer or decimal",
			"options": [
				{
					"name": "Integer",
					"value": "Integer"
				},
				{
					"name": "Decimal",
					"value": "Decimal"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection Contains Number"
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
						"Collections"
					],
					"operation": [
						"Collection Contains Number"
					]
				}
			}
		},
		{
			"displayName": "POST /CollectionContainsString",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection Contains String"
					]
				}
			}
		},
		{
			"displayName": "Ignorecase",
			"name": "ignorecase",
			"type": "options",
			"default": true,
			"description": "Ignore case when performing comparison",
			"options": [
				{
					"name": "True",
					"value": true
				},
				{
					"name": "False",
					"value": false
				}
			],
			"routing": {
				"send": {
					"property": "ignorecase",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection Contains String"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Collection of strings to search",
			"routing": {
				"send": {
					"property": "input",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection Contains String"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Match",
			"name": "match",
			"type": "string",
			"default": "",
			"description": "Text to match",
			"routing": {
				"send": {
					"property": "match",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection Contains String"
					]
				}
			}
		},
		{
			"displayName": "Trim",
			"name": "trim",
			"type": "options",
			"default": true,
			"description": "Trim white space from comparison string",
			"options": [
				{
					"name": "True",
					"value": true
				},
				{
					"name": "False",
					"value": false
				}
			],
			"routing": {
				"send": {
					"property": "trim",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection Contains String"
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
						"Collections"
					],
					"operation": [
						"Collection Contains String"
					]
				}
			}
		},
		{
			"displayName": "POST /CollectionEndsWithString",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection Ends With String"
					]
				}
			}
		},
		{
			"displayName": "Ignorecase",
			"name": "ignorecase",
			"type": "options",
			"default": true,
			"description": "Ignore case when performing comparison",
			"options": [
				{
					"name": "True",
					"value": true
				},
				{
					"name": "False",
					"value": false
				}
			],
			"routing": {
				"send": {
					"property": "ignorecase",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection Ends With String"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Collection of strings to search",
			"routing": {
				"send": {
					"property": "input",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection Ends With String"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Match",
			"name": "match",
			"type": "string",
			"default": "",
			"description": "Text to match",
			"routing": {
				"send": {
					"property": "match",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection Ends With String"
					]
				}
			}
		},
		{
			"displayName": "Trim",
			"name": "trim",
			"type": "options",
			"default": true,
			"description": "Trim white space from comparison string",
			"options": [
				{
					"name": "True",
					"value": true
				},
				{
					"name": "False",
					"value": false
				}
			],
			"routing": {
				"send": {
					"property": "trim",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection Ends With String"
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
						"Collections"
					],
					"operation": [
						"Collection Ends With String"
					]
				}
			}
		},
		{
			"displayName": "POST /CollectionStartsWithString",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection Starts With String"
					]
				}
			}
		},
		{
			"displayName": "Ignorecase",
			"name": "ignorecase",
			"type": "options",
			"default": true,
			"description": "Ignore case when performing comparison",
			"options": [
				{
					"name": "True",
					"value": true
				},
				{
					"name": "False",
					"value": false
				}
			],
			"routing": {
				"send": {
					"property": "ignorecase",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection Starts With String"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Collection of strings to search",
			"routing": {
				"send": {
					"property": "input",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection Starts With String"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Match",
			"name": "match",
			"type": "string",
			"default": "",
			"description": "Text to match",
			"routing": {
				"send": {
					"property": "match",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection Starts With String"
					]
				}
			}
		},
		{
			"displayName": "Trim",
			"name": "trim",
			"type": "options",
			"default": true,
			"description": "Trim white space from comparison string",
			"options": [
				{
					"name": "True",
					"value": true
				},
				{
					"name": "False",
					"value": false
				}
			],
			"routing": {
				"send": {
					"property": "trim",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection Starts With String"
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
						"Collections"
					],
					"operation": [
						"Collection Starts With String"
					]
				}
			}
		},
		{
			"displayName": "POST /CollectionToJSON",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection To JSON"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Collection containing strings to convert",
			"routing": {
				"send": {
					"property": "input",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection To JSON"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Collection name",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection To JSON"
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
						"Collections"
					],
					"operation": [
						"Collection To JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /CollectionToXML",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection To XML"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Child",
			"name": "child",
			"type": "string",
			"default": "",
			"description": "Name of child XML node(s)",
			"routing": {
				"send": {
					"property": "child",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection To XML"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Collection containing strings to convert",
			"routing": {
				"send": {
					"property": "input",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Collection To XML"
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
			"description": "Name of root XML node",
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
						"Collections"
					],
					"operation": [
						"Collection To XML"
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
						"Collections"
					],
					"operation": [
						"Collection To XML"
					]
				}
			}
		},
		{
			"displayName": "POST /CountCollection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Count Collection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Collection of items to count",
			"routing": {
				"send": {
					"property": "input",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Count Collection"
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
						"Collections"
					],
					"operation": [
						"Count Collection"
					]
				}
			}
		},
		{
			"displayName": "POST /FilterCollection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Filter Collection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Collection of strings to filter",
			"routing": {
				"send": {
					"property": "input",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Filter Collection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Keywords",
			"name": "keywords",
			"type": "string",
			"default": "",
			"description": "Keywords (separate multiple values with commas)",
			"routing": {
				"send": {
					"property": "keywords",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Filter Collection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Match",
			"name": "match",
			"type": "options",
			"default": "Any",
			"description": "Match type",
			"options": [
				{
					"name": "Any",
					"value": "Any"
				},
				{
					"name": "All",
					"value": "All"
				},
				{
					"name": "None",
					"value": "None"
				}
			],
			"routing": {
				"send": {
					"property": "match",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Filter Collection"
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
						"Collections"
					],
					"operation": [
						"Filter Collection"
					]
				}
			}
		},
		{
			"displayName": "POST /RemoveFromCollection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Remove From Collection"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"type": "string",
			"default": "",
			"description": "Index position for operation (leave blank to specify end of collection)",
			"routing": {
				"send": {
					"property": "index",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Remove From Collection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Collection of values or objects to modify",
			"routing": {
				"send": {
					"property": "input",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Remove From Collection"
					]
				}
			}
		},
		{
			"displayName": "Item",
			"name": "item",
			"type": "string",
			"default": "",
			"description": "Item (for multiple items, leave blank and use Items)",
			"routing": {
				"send": {
					"property": "item",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Remove From Collection"
					]
				}
			}
		},
		{
			"displayName": "Items",
			"name": "items",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Items (Collection, for a single item leave blank and use Item)",
			"routing": {
				"send": {
					"property": "items",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Remove From Collection"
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
						"Collections"
					],
					"operation": [
						"Remove From Collection"
					]
				}
			}
		},
		{
			"displayName": "POST /ReplaceValuesInCollection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Replace Values In Collection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Ignore Case",
			"name": "ignoreCase",
			"type": "options",
			"default": true,
			"description": "Ignore case",
			"options": [
				{
					"name": "True",
					"value": true
				},
				{
					"name": "False",
					"value": false
				}
			],
			"routing": {
				"send": {
					"property": "ignoreCase",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Replace Values In Collection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Collection of strings",
			"routing": {
				"send": {
					"property": "input",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Replace Values In Collection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Match",
			"name": "match",
			"type": "string",
			"default": "",
			"description": "Match value",
			"routing": {
				"send": {
					"property": "match",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Replace Values In Collection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replacement",
			"name": "replacement",
			"type": "string",
			"default": "",
			"description": "Replacement value",
			"routing": {
				"send": {
					"property": "replacement",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Replace Values In Collection"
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
						"Collections"
					],
					"operation": [
						"Replace Values In Collection"
					]
				}
			}
		},
		{
			"displayName": "POST /SortCollection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Sort Collection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Collection of strings to sort",
			"routing": {
				"send": {
					"property": "input",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Sort Collection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Order",
			"name": "order",
			"type": "options",
			"default": "Ascending",
			"description": "Sort order",
			"options": [
				{
					"name": "Ascending",
					"value": "Ascending"
				},
				{
					"name": "Descending",
					"value": "Descending"
				}
			],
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
						"Collections"
					],
					"operation": [
						"Sort Collection"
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
						"Collections"
					],
					"operation": [
						"Sort Collection"
					]
				}
			}
		},
		{
			"displayName": "POST /SplitCollection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Split Collection"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"type": "string",
			"default": "",
			"description": "Index location to split (leave empty to use Match value)",
			"routing": {
				"send": {
					"property": "index",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Split Collection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Collection of items to split",
			"routing": {
				"send": {
					"property": "input",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Split Collection"
					]
				}
			}
		},
		{
			"displayName": "Match",
			"name": "match",
			"type": "string",
			"default": "",
			"description": "String to match (explicit, case-insensitive, leave empty to use Index)",
			"routing": {
				"send": {
					"property": "match",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Collections"
					],
					"operation": [
						"Split Collection"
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
						"Collections"
					],
					"operation": [
						"Split Collection"
					]
				}
			}
		},
];
