import type { INodeProperties } from 'n8n-workflow';

export const textDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					]
				}
			},
			"options": [
				{
					"name": "Compare Strings",
					"value": "Compare Strings",
					"action": "Text - Compare strings",
					"description": "Perform a comparison of two strings",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CompareStrings"
						}
					}
				},
				{
					"name": "Contains String",
					"value": "Contains String",
					"action": "Text - Contains string",
					"description": "Determine if a string contains another string",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ContainsString"
						}
					}
				},
				{
					"name": "Convert Case",
					"value": "Convert Case",
					"action": "Text - Convert case",
					"description": "Convert string to upper, lower or title case",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ConvertCase"
						}
					}
				},
				{
					"name": "Decode String",
					"value": "Decode String",
					"action": "Text - Decode string",
					"description": "Decode a string encoded with Base64 encoding",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/DecodeString"
						}
					}
				},
				{
					"name": "Encode String",
					"value": "Encode String",
					"action": "Text - Encode string",
					"description": "Encode a string using Base64 encoding",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/EncodeString"
						}
					}
				},
				{
					"name": "Generate Guid",
					"value": "Generate Guid",
					"action": "Text - Generate GUID",
					"description": "Generate a globally unique identifier",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GenerateGuid"
						}
					}
				},
				{
					"name": "Generate Hash",
					"value": "Generate Hash",
					"action": "Text - Generate hash",
					"description": "Generate a hash value from a string",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GenerateHash"
						}
					}
				},
				{
					"name": "Join Strings",
					"value": "Join Strings",
					"action": "Text - Join strings",
					"description": "Join a collection of strings",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/JoinStrings"
						}
					}
				},
				{
					"name": "Redact String",
					"value": "Redact String",
					"action": "Text - Redact string",
					"description": "Redact a strng containing sensitive content",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/RedactString"
						}
					}
				},
				{
					"name": "Replace String",
					"value": "Replace String",
					"action": "Text - Replace string",
					"description": "Replace one value with another in a string",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ReplaceString"
						}
					}
				},
				{
					"name": "Shorten Link",
					"value": "Shorten Link",
					"action": "Text - Shorten hyperlink",
					"description": "Generate a simple, short URL from a complex URL",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ShortenLink"
						}
					}
				},
				{
					"name": "Speech To Text",
					"value": "Speech To Text",
					"action": "Text - Speech to Text",
					"description": "Convert audio file to text (10MB limit)",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/SpeechToText"
						}
					}
				},
				{
					"name": "Split String",
					"value": "Split String",
					"action": "Text - Split string",
					"description": "Split a string based upon one or more characters",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/SplitString"
						}
					}
				},
				{
					"name": "String To File",
					"value": "String To File",
					"action": "Text - String to File",
					"description": "Convert text string to file",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/StringToFile"
						}
					}
				},
				{
					"name": "Text To Speech",
					"value": "Text To Speech",
					"action": "Text - Text to Speech",
					"description": "Convert text to an audio file using AI-driven speech synthesis.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/TextToSpeech"
						}
					}
				},
				{
					"name": "Translate String",
					"value": "Translate String",
					"action": "Text - Translate string",
					"description": "Translate a string into a different language",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/TranslateString"
						}
					}
				},
				{
					"name": "Trim String",
					"value": "Trim String",
					"action": "Text - Trim string",
					"description": "Trim leading or trailing whitespace from a string",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/TrimString"
						}
					}
				},
				{
					"name": "URL Decode",
					"value": "URL Decode",
					"action": "Text - Decode URL",
					"description": "Decode an encoded URL",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/URLDecode"
						}
					}
				},
				{
					"name": "URL Encode",
					"value": "URL Encode",
					"action": "Text - Encode URL",
					"description": "Generate an encoded string from a complex hyperlink",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/URLEncode"
						}
					}
				},
				{
					"name": "Validate Email",
					"value": "Validate Email",
					"action": "Text - Validate email",
					"description": "Determine if an email address is valid",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ValidateEmail"
						}
					}
				},
				{
					"name": "Verify Hash",
					"value": "Verify Hash",
					"action": "Text - Verify hash",
					"description": "Verify a hashed value against the original source string",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/VerifyHash"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /CompareStrings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Compare Strings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Compare",
			"name": "compare",
			"type": "string",
			"default": "",
			"description": "Comparison string",
			"routing": {
				"send": {
					"property": "compare",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Compare Strings"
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
			"description": "Original string",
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
						"Text"
					],
					"operation": [
						"Compare Strings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Lower",
			"name": "lower",
			"type": "options",
			"default": true,
			"description": "Convert strings to lowercase before comparison",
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
					"property": "lower",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Compare Strings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Trim",
			"name": "trim",
			"type": "options",
			"default": true,
			"description": "Trim strings before comparison",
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
						"Text"
					],
					"operation": [
						"Compare Strings"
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
						"Text"
					],
					"operation": [
						"Compare Strings"
					]
				}
			}
		},
		{
			"displayName": "POST /ContainsString",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Contains String"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Find",
			"name": "find",
			"type": "string",
			"default": "",
			"description": "Text to match",
			"routing": {
				"send": {
					"property": "find",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Contains String"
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
			"description": "Text to search",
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
						"Text"
					],
					"operation": [
						"Contains String"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Lower",
			"name": "lower",
			"type": "options",
			"default": true,
			"description": "Convert strings to lowercase",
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
					"property": "lower",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Contains String"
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
						"Text"
					],
					"operation": [
						"Contains String"
					]
				}
			}
		},
		{
			"displayName": "POST /ConvertCase",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Convert Case"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alphacase",
			"name": "alphacase",
			"type": "options",
			"default": "Upper",
			"description": "Case of conversion result",
			"options": [
				{
					"name": "Upper",
					"value": "Upper"
				},
				{
					"name": "Lower",
					"value": "Lower"
				},
				{
					"name": "Title",
					"value": "Title"
				}
			],
			"routing": {
				"send": {
					"property": "alphacase",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Convert Case"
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
			"description": "String containing the text to convert",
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
						"Text"
					],
					"operation": [
						"Convert Case"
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
						"Text"
					],
					"operation": [
						"Convert Case"
					]
				}
			}
		},
		{
			"displayName": "POST /DecodeString",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Decode String"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "string",
			"default": "",
			"description": "Encoded string variable or text value",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Decode String"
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
						"Text"
					],
					"operation": [
						"Decode String"
					]
				}
			}
		},
		{
			"displayName": "POST /EncodeString",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Encode String"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "string",
			"default": "",
			"description": "String variable or text value",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Encode String"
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
						"Text"
					],
					"operation": [
						"Encode String"
					]
				}
			}
		},
		{
			"displayName": "POST /GenerateGuid",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Generate Guid"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Uppercase",
			"name": "uppercase",
			"type": "options",
			"default": true,
			"description": "All uppercase alpha characters",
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
					"property": "uppercase",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Generate Guid"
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
						"Text"
					],
					"operation": [
						"Generate Guid"
					]
				}
			}
		},
		{
			"displayName": "POST /GenerateHash",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Generate Hash"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Algorithm",
			"name": "algorithm",
			"type": "options",
			"default": "MD5",
			"description": "Hash algorithm",
			"options": [
				{
					"name": "MD 5",
					"value": "MD5"
				},
				{
					"name": "SHA 1",
					"value": "SHA1"
				},
				{
					"name": "SHA 256",
					"value": "SHA256"
				},
				{
					"name": "SHA 384",
					"value": "SHA384"
				},
				{
					"name": "SHA 512",
					"value": "SHA512"
				}
			],
			"routing": {
				"send": {
					"property": "algorithm",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Generate Hash"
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
			"description": "Hash source string",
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
						"Text"
					],
					"operation": [
						"Generate Hash"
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
						"Text"
					],
					"operation": [
						"Generate Hash"
					]
				}
			}
		},
		{
			"displayName": "POST /JoinStrings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Join Strings"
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
			"description": "Collection of strings to be joined",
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
						"Text"
					],
					"operation": [
						"Join Strings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Lower",
			"name": "lower",
			"type": "options",
			"default": true,
			"description": "Convert strings in collection to lowercase",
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
					"property": "lower",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Join Strings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Separator",
			"name": "separator",
			"type": "string",
			"default": "",
			"description": "Separator character",
			"routing": {
				"send": {
					"property": "separator",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Join Strings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Trim",
			"name": "trim",
			"type": "options",
			"default": true,
			"description": "Trim strings in collection",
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
						"Text"
					],
					"operation": [
						"Join Strings"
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
						"Text"
					],
					"operation": [
						"Join Strings"
					]
				}
			}
		},
		{
			"displayName": "POST /RedactString",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Redact String"
					]
				}
			}
		},
		{
			"displayName": "Regex",
			"name": "regex",
			"type": "string",
			"default": "",
			"description": "Regular expression pattern for matching strings",
			"routing": {
				"send": {
					"property": "regex",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Redact String"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "string",
			"default": "",
			"description": "String containing the complete text",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Redact String"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"type": "string",
			"default": "",
			"description": "Individual string to redact",
			"routing": {
				"send": {
					"property": "value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Redact String"
					]
				}
			}
		},
		{
			"displayName": "Values",
			"name": "values",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Collection of strings to redact",
			"routing": {
				"send": {
					"property": "values",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Redact String"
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
						"Text"
					],
					"operation": [
						"Redact String"
					]
				}
			}
		},
		{
			"displayName": "POST /ReplaceString",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Replace String"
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
			"description": "Replacement text",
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
						"Text"
					],
					"operation": [
						"Replace String"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "string",
			"default": "",
			"description": "String containing the text to be replaced",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Replace String"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Value",
			"name": "value",
			"type": "string",
			"default": "",
			"description": "Text to replace",
			"routing": {
				"send": {
					"property": "value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Replace String"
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
						"Text"
					],
					"operation": [
						"Replace String"
					]
				}
			}
		},
		{
			"displayName": "POST /ShortenLink",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Shorten Link"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "string",
			"default": "",
			"description": "String variable or text value",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Shorten Link"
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
						"Text"
					],
					"operation": [
						"Shorten Link"
					]
				}
			}
		},
		{
			"displayName": "POST /SpeechToText",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Speech To Text"
					]
				}
			}
		},
		{
			"displayName": "POST /SpeechToText<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Speech To Text"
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
						"Text"
					],
					"operation": [
						"Speech To Text"
					]
				}
			}
		},
		{
			"displayName": "POST /SplitString",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Split String"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Characters",
			"name": "characters",
			"type": "string",
			"default": "",
			"description": "One or more characters that will be used to split the text",
			"routing": {
				"send": {
					"property": "characters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Split String"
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
			"description": "Text to split",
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
						"Text"
					],
					"operation": [
						"Split String"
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
						"Text"
					],
					"operation": [
						"Split String"
					]
				}
			}
		},
		{
			"displayName": "POST /StringToFile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"String To File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Extension",
			"name": "extension",
			"type": "options",
			"default": "TXT",
			"description": "File extension",
			"options": [
				{
					"name": "TXT",
					"value": "TXT"
				},
				{
					"name": "CSV",
					"value": "CSV"
				},
				{
					"name": "HTML",
					"value": "HTML"
				},
				{
					"name": "XML",
					"value": "XML"
				},
				{
					"name": "CSS",
					"value": "CSS"
				},
				{
					"name": "JSON",
					"value": "JSON"
				},
				{
					"name": "JS",
					"value": "JS"
				}
			],
			"routing": {
				"send": {
					"property": "extension",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"String To File"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Filename",
			"name": "filename",
			"type": "string",
			"default": "",
			"description": "Name of file (without extension)",
			"routing": {
				"send": {
					"property": "filename",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"String To File"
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
			"description": "Text string (body of file)",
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
						"Text"
					],
					"operation": [
						"String To File"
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
						"Text"
					],
					"operation": [
						"String To File"
					]
				}
			}
		},
		{
			"displayName": "POST /TextToSpeech",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Text To Speech"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Text",
			"name": "text",
			"type": "string",
			"default": "",
			"description": "Text to convert (10,000 characters max)",
			"routing": {
				"send": {
					"property": "text",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Text To Speech"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "PlainText",
			"description": "Text or file type",
			"options": [
				{
					"name": "Plain Text",
					"value": "PlainText"
				},
				{
					"name": "SSML",
					"value": "SSML"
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
						"Text"
					],
					"operation": [
						"Text To Speech"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Voice",
			"name": "voice",
			"type": "options",
			"default": "en-US, Aria (Female)",
			"description": "Voice locale (must match language of input text)",
			"options": [
				{
					"name": "Ar EG Hoda Female",
					"value": "ar-EG, Hoda (Female)"
				},
				{
					"name": "Ar SA Naayf Male",
					"value": "ar-SA, Naayf (Male)"
				},
				{
					"name": "Bg BG Ivan Male",
					"value": "bg-BG, Ivan (Male)"
				},
				{
					"name": "Ca ES Herena Female",
					"value": "ca-ES, Herena (Female)"
				},
				{
					"name": "Cs CZ Jakub Male",
					"value": "cs-CZ, Jakub (Male)"
				},
				{
					"name": "Da DK Helle Female",
					"value": "da-DK, Helle (Female)"
				},
				{
					"name": "De AT Michael Male",
					"value": "de-AT, Michael (Male)"
				},
				{
					"name": "De CH Karsten Male",
					"value": "de-CH, Karsten (Male)"
				},
				{
					"name": "De DE Hedda Female",
					"value": "de-DE, Hedda (Female)"
				},
				{
					"name": "De DE Stefan Male",
					"value": "de-DE, Stefan (Male)"
				},
				{
					"name": "El GR Stefanos Male",
					"value": "el-GR, Stefanos (Male)"
				},
				{
					"name": "En AU Catherine Female",
					"value": "en-AU, Catherine (Female)"
				},
				{
					"name": "En AU Hayley Female",
					"value": "en-AU, Hayley (Female)"
				},
				{
					"name": "En CA Heather Female",
					"value": "en-CA, Heather (Female)"
				},
				{
					"name": "En CA Linda Female",
					"value": "en-CA, Linda (Female)"
				},
				{
					"name": "En GB George Male",
					"value": "en-GB, George (Male)"
				},
				{
					"name": "En GB Hazel Female",
					"value": "en-GB, Hazel (Female)"
				},
				{
					"name": "En GB Susan Female",
					"value": "en-GB, Susan (Female)"
				},
				{
					"name": "En IE Sean Male",
					"value": "en-IE, Sean (Male)"
				},
				{
					"name": "En IN Heera Female",
					"value": "en-IN, Heera (Female)"
				},
				{
					"name": "En IN Priya Female",
					"value": "en-IN, Priya (Female)"
				},
				{
					"name": "En IN Ravi Male",
					"value": "en-IN, Ravi (Male)"
				},
				{
					"name": "En US Aria Female",
					"value": "en-US, Aria (Female)"
				},
				{
					"name": "En US Benjamin Male",
					"value": "en-US, Benjamin (Male)"
				},
				{
					"name": "En US Guy Male",
					"value": "en-US, Guy (Male)"
				},
				{
					"name": "En US Zira Female",
					"value": "en-US, Zira (Female)"
				},
				{
					"name": "Es ES Helena Female",
					"value": "es-ES, Helena (Female)"
				},
				{
					"name": "Es ES Laura Female",
					"value": "es-ES, Laura (Female)"
				},
				{
					"name": "Es ES Pablo Male",
					"value": "es-ES, Pablo (Male)"
				},
				{
					"name": "Es MX Hilda Female",
					"value": "es-MX, Hilda (Female)"
				},
				{
					"name": "Es MX Raul Male",
					"value": "es-MX, Raul (Male)"
				},
				{
					"name": "Fi FI Heidi Female",
					"value": "fi-FI, Heidi (Female)"
				},
				{
					"name": "Fr CA Caroline Female",
					"value": "fr-CA, Caroline (Female)"
				},
				{
					"name": "Fr CA Harmonie Female",
					"value": "fr-CA, Harmonie (Female)"
				},
				{
					"name": "Fr CH Guillaume Male",
					"value": "fr-CH, Guillaume (Male)"
				},
				{
					"name": "Fr FR Hortense Female",
					"value": "fr-FR, Hortense (Female)"
				},
				{
					"name": "Fr FR Julie Female",
					"value": "fr-FR, Julie (Female)"
				},
				{
					"name": "Fr FR Paul Male",
					"value": "fr-FR, Paul (Male)"
				},
				{
					"name": "He IL Asaf Male",
					"value": "he-IL, Asaf (Male)"
				},
				{
					"name": "Hi IN Hemant Male",
					"value": "hi-IN, Hemant (Male)"
				},
				{
					"name": "Hi IN Kalpana Female",
					"value": "hi-IN, Kalpana (Female)"
				},
				{
					"name": "Hr HR Matej Male",
					"value": "hr-HR, Matej (Male)"
				},
				{
					"name": "Hu HU Szabolcs Male",
					"value": "hu-HU, Szabolcs (Male)"
				},
				{
					"name": "ID ID Andika Male",
					"value": "id-ID, Andika (Male)"
				},
				{
					"name": "It IT Cosimo Male",
					"value": "it-IT, Cosimo (Male)"
				},
				{
					"name": "It IT Lucia Female",
					"value": "it-IT, Lucia (Female)"
				},
				{
					"name": "Ja JP Ayumi Female",
					"value": "ja-JP, Ayumi (Female)"
				},
				{
					"name": "Ja JP Haruka Female",
					"value": "ja-JP, Haruka (Female)"
				},
				{
					"name": "Ja JP Ichiro Male",
					"value": "ja-JP, Ichiro (Male)"
				},
				{
					"name": "Ko KR Heami Female",
					"value": "ko-KR, Heami (Female)"
				},
				{
					"name": "Ms MY Rizwan Male",
					"value": "ms-MY, Rizwan (Male)"
				},
				{
					"name": "Nb NO Hulda Female",
					"value": "nb-NO, Hulda (Female)"
				},
				{
					"name": "Nl NL Hanna Female",
					"value": "nl-NL, Hanna (Female)"
				},
				{
					"name": "Pl PL Paulina Female",
					"value": "pl-PL, Paulina (Female)"
				},
				{
					"name": "Pt BR Daniel Male",
					"value": "pt-BR, Daniel (Male)"
				},
				{
					"name": "Pt BR Heloisa Female",
					"value": "pt-BR, Heloisa (Female)"
				},
				{
					"name": "Pt PT Helia Female",
					"value": "pt-PT, Helia (Female)"
				},
				{
					"name": "Ro RO Andrei Male",
					"value": "ro-RO, Andrei (Male)"
				},
				{
					"name": "Ru RU Ekaterina Female",
					"value": "ru-RU, Ekaterina (Female)"
				},
				{
					"name": "Ru RU Irina Female",
					"value": "ru-RU, Irina (Female)"
				},
				{
					"name": "Ru RU Pavel Male",
					"value": "ru-RU, Pavel (Male)"
				},
				{
					"name": "Sk SK Filip Male",
					"value": "sk-SK, Filip (Male)"
				},
				{
					"name": "Sl SI Lado Male",
					"value": "sl-SI, Lado (Male)"
				},
				{
					"name": "Sv SE Hedvig Female",
					"value": "sv-SE, Hedvig (Female)"
				},
				{
					"name": "Ta IN Valluvar Male",
					"value": "ta-IN, Valluvar (Male)"
				},
				{
					"name": "Te IN Chitra Female",
					"value": "te-IN, Chitra (Female)"
				},
				{
					"name": "Th TH Pattara Male",
					"value": "th-TH, Pattara (Male)"
				},
				{
					"name": "Tr TR Seda Female",
					"value": "tr-TR, Seda (Female)"
				},
				{
					"name": "Vi VN An Male",
					"value": "vi-VN, An (Male)"
				},
				{
					"name": "Zh CN Huihui Female",
					"value": "zh-CN, Huihui (Female)"
				},
				{
					"name": "Zh CN Kangkang Male",
					"value": "zh-CN, Kangkang (Male)"
				},
				{
					"name": "Zh CN Yaoyao Female",
					"value": "zh-CN, Yaoyao (Female)"
				},
				{
					"name": "Zh HK Danny Male",
					"value": "zh-HK, Danny (Male)"
				},
				{
					"name": "Zh HK Tracy Female",
					"value": "zh-HK, Tracy (Female)"
				},
				{
					"name": "Zh TW Han Han Female",
					"value": "zh-TW, HanHan (Female)"
				},
				{
					"name": "Zh TW Yating Female",
					"value": "zh-TW, Yating (Female)"
				},
				{
					"name": "Zh TW Zhiwei Male",
					"value": "zh-TW, Zhiwei (Male)"
				}
			],
			"routing": {
				"send": {
					"property": "voice",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Text To Speech"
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
						"Text"
					],
					"operation": [
						"Text To Speech"
					]
				}
			}
		},
		{
			"displayName": "POST /TranslateString",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Translate String"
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
			"description": "String containing the text to be translated",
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
						"Text"
					],
					"operation": [
						"Translate String"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Language",
			"name": "language",
			"type": "options",
			"default": "Arabic",
			"description": "Translation language",
			"options": [
				{
					"name": "Arabic",
					"value": "Arabic"
				},
				{
					"name": "Chinese Simplified",
					"value": "Chinese (Simplified)"
				},
				{
					"name": "Czech",
					"value": "Czech"
				},
				{
					"name": "Danish",
					"value": "Danish"
				},
				{
					"name": "Dutch",
					"value": "Dutch"
				},
				{
					"name": "English",
					"value": "English"
				},
				{
					"name": "Finnish",
					"value": "Finnish"
				},
				{
					"name": "French",
					"value": "French"
				},
				{
					"name": "German",
					"value": "German"
				},
				{
					"name": "Greek",
					"value": "Greek"
				},
				{
					"name": "Hindi",
					"value": "Hindi"
				},
				{
					"name": "Hungarian",
					"value": "Hungarian"
				},
				{
					"name": "Italian",
					"value": "Italian"
				},
				{
					"name": "Japanese",
					"value": "Japanese"
				},
				{
					"name": "Klingon",
					"value": "Klingon"
				},
				{
					"name": "Korean",
					"value": "Korean"
				},
				{
					"name": "Norweigan",
					"value": "Norweigan"
				},
				{
					"name": "Polish",
					"value": "Polish"
				},
				{
					"name": "Portuguese",
					"value": "Portuguese"
				},
				{
					"name": "Russian",
					"value": "Russian"
				},
				{
					"name": "Spanish",
					"value": "Spanish"
				},
				{
					"name": "Swedish",
					"value": "Swedish"
				},
				{
					"name": "Turkish",
					"value": "Turkish"
				},
				{
					"name": "Vietnamese",
					"value": "Vietnamese"
				},
				{
					"name": "Welsh",
					"value": "Welsh"
				}
			],
			"routing": {
				"send": {
					"property": "language",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Translate String"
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
						"Text"
					],
					"operation": [
						"Translate String"
					]
				}
			}
		},
		{
			"displayName": "POST /TrimString",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Trim String"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "string",
			"default": "",
			"description": "String containing the text to be trimmed",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Trim String"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "Start",
			"description": "Type of white space to remove",
			"options": [
				{
					"name": "Start",
					"value": "Start"
				},
				{
					"name": "End",
					"value": "End"
				},
				{
					"name": "Both",
					"value": "Both"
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
						"Text"
					],
					"operation": [
						"Trim String"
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
						"Text"
					],
					"operation": [
						"Trim String"
					]
				}
			}
		},
		{
			"displayName": "POST /URLDecode",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"URL Decode"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "string",
			"default": "",
			"description": "Encoded string variable or text value",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"URL Decode"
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
						"Text"
					],
					"operation": [
						"URL Decode"
					]
				}
			}
		},
		{
			"displayName": "POST /URLEncode",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"URL Encode"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "string",
			"default": "",
			"description": "String variable or text value",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"URL Encode"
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
						"Text"
					],
					"operation": [
						"URL Encode"
					]
				}
			}
		},
		{
			"displayName": "POST /ValidateEmail",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Validate Email"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "string",
			"default": "",
			"description": "String variable or text value",
			"routing": {
				"send": {
					"property": "source",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Validate Email"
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
						"Text"
					],
					"operation": [
						"Validate Email"
					]
				}
			}
		},
		{
			"displayName": "POST /VerifyHash",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Verify Hash"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Algorithm",
			"name": "algorithm",
			"type": "options",
			"default": "MD5",
			"description": "Hash algorithm",
			"options": [
				{
					"name": "MD 5",
					"value": "MD5"
				},
				{
					"name": "SHA 1",
					"value": "SHA1"
				},
				{
					"name": "SHA 256",
					"value": "SHA256"
				},
				{
					"name": "SHA 384",
					"value": "SHA384"
				},
				{
					"name": "SHA 512",
					"value": "SHA512"
				}
			],
			"routing": {
				"send": {
					"property": "algorithm",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Verify Hash"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Hash",
			"name": "hash",
			"type": "string",
			"default": "",
			"description": "Hashed result",
			"routing": {
				"send": {
					"property": "hash",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Text"
					],
					"operation": [
						"Verify Hash"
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
			"description": "Original source string",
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
						"Text"
					],
					"operation": [
						"Verify Hash"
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
						"Text"
					],
					"operation": [
						"Verify Hash"
					]
				}
			}
		},
];
