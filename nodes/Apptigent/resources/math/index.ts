import type { INodeProperties } from 'n8n-workflow';

export const mathDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					]
				}
			},
			"options": [
				{
					"name": "Calculate Absolute",
					"value": "Calculate Absolute",
					"action": "Math - Calculate Absolute",
					"description": "Calculate the absolute value of a number",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CalculateAbsolute"
						}
					}
				},
				{
					"name": "Calculate Addition",
					"value": "Calculate Addition",
					"action": "Math - Calculate Addition",
					"description": "Calculate the sum of two numbers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CalculateAddition"
						}
					}
				},
				{
					"name": "Calculate Average",
					"value": "Calculate Average",
					"action": "Math - Calculate average",
					"description": "Calculate the average of two or more numbers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CalculateAverage"
						}
					}
				},
				{
					"name": "Calculate Cosine",
					"value": "Calculate Cosine",
					"action": "Math - Calculate Cosine",
					"description": "Calculate the cosine value of an angle",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CalculateCosine"
						}
					}
				},
				{
					"name": "Calculate Division",
					"value": "Calculate Division",
					"action": "Math - Calculate Division",
					"description": "Calculate the quotient of two numbers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CalculateDivision"
						}
					}
				},
				{
					"name": "Calculate Logarithm",
					"value": "Calculate Logarithm",
					"action": "Math - Calculate Logarithm",
					"description": "Calculate the logarithm of a number",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CalculateLogarithm"
						}
					}
				},
				{
					"name": "Calculate Median",
					"value": "Calculate Median",
					"action": "Math - Calculate median",
					"description": "Calculate the median of two or more numbers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CalculateMedian"
						}
					}
				},
				{
					"name": "Calculate Min Max",
					"value": "Calculate Min Max",
					"action": "Math - Calculate minimum or maximum",
					"description": "Calculate the minimum or maximum value in a sequence of numbers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CalculateMinMax"
						}
					}
				},
				{
					"name": "Calculate Modulo",
					"value": "Calculate Modulo",
					"action": "Math - Calculate Modulo",
					"description": "Calculate the remainder of dividing two numbers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CalculateModulo"
						}
					}
				},
				{
					"name": "Calculate Multiplication",
					"value": "Calculate Multiplication",
					"action": "Math - Calculate Multiplication",
					"description": "Calculate the product of two numbers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CalculateMultiplication"
						}
					}
				},
				{
					"name": "Calculate Nth Root",
					"value": "Calculate Nth Root",
					"action": "Math - Calculate Nth Root",
					"description": "Calculate the n-th root of a number",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CalculateNthRoot"
						}
					}
				},
				{
					"name": "Calculate Power",
					"value": "Calculate Power",
					"action": "Math - Calculate power",
					"description": "Raise number to a specified power",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CalculatePower"
						}
					}
				},
				{
					"name": "Calculate Sine",
					"value": "Calculate Sine",
					"action": "Math - Calculate Sine",
					"description": "Calculate the sine value of an angle",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CalculateSine"
						}
					}
				},
				{
					"name": "Calculate Square Root",
					"value": "Calculate Square Root",
					"action": "Math - Calculate Square Root",
					"description": "Calculate the square root of a number",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CalculateSquareRoot"
						}
					}
				},
				{
					"name": "Calculate Subtraction",
					"value": "Calculate Subtraction",
					"action": "Math - Calculate Subtraction",
					"description": "Calculate the difference between two numbers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CalculateSubtraction"
						}
					}
				},
				{
					"name": "Calculate Sum",
					"value": "Calculate Sum",
					"action": "Math - Calculate sum",
					"description": "Calculate the sum of two or more numbers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CalculateSum"
						}
					}
				},
				{
					"name": "Calculate Tangent",
					"value": "Calculate Tangent",
					"action": "Math - Calculate Tangent",
					"description": "Calculate the tangent value of an angle",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CalculateTangent"
						}
					}
				},
				{
					"name": "Calculate Variance",
					"value": "Calculate Variance",
					"action": "Math - Calculate variance",
					"description": "Calculate the statistical variance of two or more numbers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/CalculateVariance"
						}
					}
				},
				{
					"name": "Convert Angle",
					"value": "Convert Angle",
					"action": "Math - Convert angle",
					"description": "Convert value from one angle measurement to another",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ConvertAngle"
						}
					}
				},
				{
					"name": "Convert Area",
					"value": "Convert Area",
					"action": "Math - Convert area",
					"description": "Convert value from one area measurement to another",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ConvertArea"
						}
					}
				},
				{
					"name": "Convert Distance",
					"value": "Convert Distance",
					"action": "Math - Convert distance",
					"description": "Convert value from one distance measurement to another",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ConvertDistance"
						}
					}
				},
				{
					"name": "Convert Duration",
					"value": "Convert Duration",
					"action": "Math - Convert duration",
					"description": "Convert value from one duration measurement to another",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ConvertDuration"
						}
					}
				},
				{
					"name": "Convert Energy",
					"value": "Convert Energy",
					"action": "Math - Convert energy",
					"description": "Convert value from one energy measurement to another",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ConvertEnergy"
						}
					}
				},
				{
					"name": "Convert Power",
					"value": "Convert Power",
					"action": "Math - Convert power",
					"description": "Convert value from one power measurement to another",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ConvertPower"
						}
					}
				},
				{
					"name": "Convert Speed",
					"value": "Convert Speed",
					"action": "Math - Convert speed",
					"description": "Convert value from one speed measurement to another",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ConvertSpeed"
						}
					}
				},
				{
					"name": "Convert Temperature",
					"value": "Convert Temperature",
					"action": "Math - Convert temperature",
					"description": "Convert value from one temperature measurement to another",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ConvertTemperature"
						}
					}
				},
				{
					"name": "Convert Volume",
					"value": "Convert Volume",
					"action": "Math - Convert volume",
					"description": "Convert value from one volume measurement to another",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ConvertVolume"
						}
					}
				},
				{
					"name": "Convert Weight",
					"value": "Convert Weight",
					"action": "Math - Convert weight",
					"description": "Convert value from one weight measurement to another",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ConvertWeight"
						}
					}
				},
				{
					"name": "Random Number",
					"value": "Random Number",
					"action": "Math - Random number",
					"description": "Generate a random number within a specified range",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/RandomNumber"
						}
					}
				},
				{
					"name": "Round Number",
					"value": "Round Number",
					"action": "Math - Round number",
					"description": "Round a numeric value up or down",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/RoundNumber"
						}
					}
				},
				{
					"name": "Standard Deviation",
					"value": "Standard Deviation",
					"action": "Math - Calculate standard deviation",
					"description": "Calculate the standard deviation of two or more numbers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/StandardDeviation"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /CalculateAbsolute",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Absolute"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Decimals",
			"name": "decimals",
			"type": "number",
			"default": 0,
			"description": "Round to number of decimal places",
			"routing": {
				"send": {
					"property": "decimals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Absolute"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
			"description": "Numeric value to calculate",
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
						"Math"
					],
					"operation": [
						"Calculate Absolute"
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
						"Math"
					],
					"operation": [
						"Calculate Absolute"
					]
				}
			}
		},
		{
			"displayName": "POST /CalculateAddition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Addition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Decimals",
			"name": "decimals",
			"type": "number",
			"default": 0,
			"description": "Round to number of decimal places",
			"routing": {
				"send": {
					"property": "decimals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Addition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
			"description": "Numeric value",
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
						"Math"
					],
					"operation": [
						"Calculate Addition"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Value",
			"name": "value",
			"type": "number",
			"default": 0,
			"description": "Addend, subtrahend, factor, divisor or radicand",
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
						"Math"
					],
					"operation": [
						"Calculate Addition"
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
						"Math"
					],
					"operation": [
						"Calculate Addition"
					]
				}
			}
		},
		{
			"displayName": "POST /CalculateAverage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Average"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Decimals",
			"name": "decimals",
			"type": "number",
			"default": 0,
			"description": "Round to number of decimal places",
			"routing": {
				"send": {
					"property": "decimals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Average"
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
			"description": "Colllection of values to calculate",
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
						"Math"
					],
					"operation": [
						"Calculate Average"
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
						"Math"
					],
					"operation": [
						"Calculate Average"
					]
				}
			}
		},
		{
			"displayName": "POST /CalculateCosine",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Cosine"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Decimals",
			"name": "decimals",
			"type": "number",
			"default": 0,
			"description": "Round to number of decimal places",
			"routing": {
				"send": {
					"property": "decimals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Cosine"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
			"description": "Numeric value to calculate",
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
						"Math"
					],
					"operation": [
						"Calculate Cosine"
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
						"Math"
					],
					"operation": [
						"Calculate Cosine"
					]
				}
			}
		},
		{
			"displayName": "POST /CalculateDivision",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Division"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Decimals",
			"name": "decimals",
			"type": "number",
			"default": 0,
			"description": "Round to number of decimal places",
			"routing": {
				"send": {
					"property": "decimals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Division"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
			"description": "Numeric value",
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
						"Math"
					],
					"operation": [
						"Calculate Division"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Value",
			"name": "value",
			"type": "number",
			"default": 0,
			"description": "Addend, subtrahend, factor, divisor or radicand",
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
						"Math"
					],
					"operation": [
						"Calculate Division"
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
						"Math"
					],
					"operation": [
						"Calculate Division"
					]
				}
			}
		},
		{
			"displayName": "POST /CalculateLogarithm",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Logarithm"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Decimals",
			"name": "decimals",
			"type": "number",
			"default": 0,
			"description": "Round to number of decimal places",
			"routing": {
				"send": {
					"property": "decimals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Logarithm"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
			"description": "Numeric value to calculate",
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
						"Math"
					],
					"operation": [
						"Calculate Logarithm"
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
						"Math"
					],
					"operation": [
						"Calculate Logarithm"
					]
				}
			}
		},
		{
			"displayName": "POST /CalculateMedian",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Median"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Decimals",
			"name": "decimals",
			"type": "number",
			"default": 0,
			"description": "Round to number of decimal places",
			"routing": {
				"send": {
					"property": "decimals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Median"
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
			"description": "Colllection of values to calculate",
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
						"Math"
					],
					"operation": [
						"Calculate Median"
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
						"Math"
					],
					"operation": [
						"Calculate Median"
					]
				}
			}
		},
		{
			"displayName": "POST /CalculateMinMax",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Min Max"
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
			"description": "Colllection of values to calculate",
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
						"Math"
					],
					"operation": [
						"Calculate Min Max"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "Minimum",
			"description": "Minimum or Maximum",
			"options": [
				{
					"name": "Minimum",
					"value": "Minimum"
				},
				{
					"name": "Maximum",
					"value": "Maximum"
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
						"Math"
					],
					"operation": [
						"Calculate Min Max"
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
						"Math"
					],
					"operation": [
						"Calculate Min Max"
					]
				}
			}
		},
		{
			"displayName": "POST /CalculateModulo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Modulo"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Decimals",
			"name": "decimals",
			"type": "number",
			"default": 0,
			"description": "Round to number of decimal places",
			"routing": {
				"send": {
					"property": "decimals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Modulo"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
			"description": "Numeric value",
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
						"Math"
					],
					"operation": [
						"Calculate Modulo"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Value",
			"name": "value",
			"type": "number",
			"default": 0,
			"description": "Addend, subtrahend, factor, divisor or radicand",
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
						"Math"
					],
					"operation": [
						"Calculate Modulo"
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
						"Math"
					],
					"operation": [
						"Calculate Modulo"
					]
				}
			}
		},
		{
			"displayName": "POST /CalculateMultiplication",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Multiplication"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Decimals",
			"name": "decimals",
			"type": "number",
			"default": 0,
			"description": "Round to number of decimal places",
			"routing": {
				"send": {
					"property": "decimals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Multiplication"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
			"description": "Numeric value",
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
						"Math"
					],
					"operation": [
						"Calculate Multiplication"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Value",
			"name": "value",
			"type": "number",
			"default": 0,
			"description": "Addend, subtrahend, factor, divisor or radicand",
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
						"Math"
					],
					"operation": [
						"Calculate Multiplication"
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
						"Math"
					],
					"operation": [
						"Calculate Multiplication"
					]
				}
			}
		},
		{
			"displayName": "POST /CalculateNthRoot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Nth Root"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Decimals",
			"name": "decimals",
			"type": "number",
			"default": 0,
			"description": "Round to number of decimal places",
			"routing": {
				"send": {
					"property": "decimals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Nth Root"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
			"description": "Numeric value",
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
						"Math"
					],
					"operation": [
						"Calculate Nth Root"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Value",
			"name": "value",
			"type": "number",
			"default": 0,
			"description": "Addend, subtrahend, factor, divisor or radicand",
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
						"Math"
					],
					"operation": [
						"Calculate Nth Root"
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
						"Math"
					],
					"operation": [
						"Calculate Nth Root"
					]
				}
			}
		},
		{
			"displayName": "POST /CalculatePower",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Power"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Decimals",
			"name": "decimals",
			"type": "number",
			"default": 0,
			"description": "Round to number of decimal places",
			"routing": {
				"send": {
					"property": "decimals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Power"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
			"description": "Number to raise",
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
						"Math"
					],
					"operation": [
						"Calculate Power"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Power",
			"name": "power",
			"type": "number",
			"default": 0,
			"description": "Power",
			"routing": {
				"send": {
					"property": "power",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Power"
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
						"Math"
					],
					"operation": [
						"Calculate Power"
					]
				}
			}
		},
		{
			"displayName": "POST /CalculateSine",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Sine"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Decimals",
			"name": "decimals",
			"type": "number",
			"default": 0,
			"description": "Round to number of decimal places",
			"routing": {
				"send": {
					"property": "decimals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Sine"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
			"description": "Numeric value to calculate",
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
						"Math"
					],
					"operation": [
						"Calculate Sine"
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
						"Math"
					],
					"operation": [
						"Calculate Sine"
					]
				}
			}
		},
		{
			"displayName": "POST /CalculateSquareRoot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Square Root"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Decimals",
			"name": "decimals",
			"type": "number",
			"default": 0,
			"description": "Round to number of decimal places",
			"routing": {
				"send": {
					"property": "decimals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Square Root"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
			"description": "Numeric value to calculate",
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
						"Math"
					],
					"operation": [
						"Calculate Square Root"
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
						"Math"
					],
					"operation": [
						"Calculate Square Root"
					]
				}
			}
		},
		{
			"displayName": "POST /CalculateSubtraction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Subtraction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Decimals",
			"name": "decimals",
			"type": "number",
			"default": 0,
			"description": "Round to number of decimal places",
			"routing": {
				"send": {
					"property": "decimals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Subtraction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
			"description": "Numeric value",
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
						"Math"
					],
					"operation": [
						"Calculate Subtraction"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Value",
			"name": "value",
			"type": "number",
			"default": 0,
			"description": "Addend, subtrahend, factor, divisor or radicand",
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
						"Math"
					],
					"operation": [
						"Calculate Subtraction"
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
						"Math"
					],
					"operation": [
						"Calculate Subtraction"
					]
				}
			}
		},
		{
			"displayName": "POST /CalculateSum",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Sum"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Decimals",
			"name": "decimals",
			"type": "number",
			"default": 0,
			"description": "Round to number of decimal places",
			"routing": {
				"send": {
					"property": "decimals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Sum"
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
			"description": "Colllection of values to calculate",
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
						"Math"
					],
					"operation": [
						"Calculate Sum"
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
						"Math"
					],
					"operation": [
						"Calculate Sum"
					]
				}
			}
		},
		{
			"displayName": "POST /CalculateTangent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Tangent"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Decimals",
			"name": "decimals",
			"type": "number",
			"default": 0,
			"description": "Round to number of decimal places",
			"routing": {
				"send": {
					"property": "decimals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Tangent"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
			"description": "Numeric value to calculate",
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
						"Math"
					],
					"operation": [
						"Calculate Tangent"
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
						"Math"
					],
					"operation": [
						"Calculate Tangent"
					]
				}
			}
		},
		{
			"displayName": "POST /CalculateVariance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Variance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Decimals",
			"name": "decimals",
			"type": "number",
			"default": 0,
			"description": "Round to number of decimal places",
			"routing": {
				"send": {
					"property": "decimals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Calculate Variance"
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
			"description": "Colllection of values to calculate",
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
						"Math"
					],
					"operation": [
						"Calculate Variance"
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
						"Math"
					],
					"operation": [
						"Calculate Variance"
					]
				}
			}
		},
		{
			"displayName": "POST /ConvertAngle",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Angle"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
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
						"Math"
					],
					"operation": [
						"Convert Angle"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "options",
			"default": "Arcminute",
			"options": [
				{
					"name": "Arcminute",
					"value": "Arcminute"
				},
				{
					"name": "Arcsecond",
					"value": "Arcsecond"
				},
				{
					"name": "Centiradian",
					"value": "Centiradian"
				},
				{
					"name": "Deciradian",
					"value": "Deciradian"
				},
				{
					"name": "Degree",
					"value": "Degree"
				},
				{
					"name": "Gradian",
					"value": "Gradian"
				},
				{
					"name": "Microdegree",
					"value": "Microdegree"
				},
				{
					"name": "Microradian",
					"value": "Microradian"
				},
				{
					"name": "Millidegree",
					"value": "Millidegree"
				},
				{
					"name": "Milliradian",
					"value": "Milliradian"
				},
				{
					"name": "Nanodegree",
					"value": "Nanodegree"
				},
				{
					"name": "Nanoradian",
					"value": "Nanoradian"
				},
				{
					"name": "Radian",
					"value": "Radian"
				},
				{
					"name": "Revolution",
					"value": "Revolution"
				}
			],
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
						"Math"
					],
					"operation": [
						"Convert Angle"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target",
			"name": "target",
			"type": "options",
			"default": "Arcminute",
			"options": [
				{
					"name": "Arcminute",
					"value": "Arcminute"
				},
				{
					"name": "Arcsecond",
					"value": "Arcsecond"
				},
				{
					"name": "Centiradian",
					"value": "Centiradian"
				},
				{
					"name": "Deciradian",
					"value": "Deciradian"
				},
				{
					"name": "Degree",
					"value": "Degree"
				},
				{
					"name": "Gradian",
					"value": "Gradian"
				},
				{
					"name": "Microdegree",
					"value": "Microdegree"
				},
				{
					"name": "Microradian",
					"value": "Microradian"
				},
				{
					"name": "Millidegree",
					"value": "Millidegree"
				},
				{
					"name": "Milliradian",
					"value": "Milliradian"
				},
				{
					"name": "Nanodegree",
					"value": "Nanodegree"
				},
				{
					"name": "Nanoradian",
					"value": "Nanoradian"
				},
				{
					"name": "Radian",
					"value": "Radian"
				},
				{
					"name": "Revolution",
					"value": "Revolution"
				}
			],
			"routing": {
				"send": {
					"property": "target",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Angle"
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
						"Math"
					],
					"operation": [
						"Convert Angle"
					]
				}
			}
		},
		{
			"displayName": "POST /ConvertArea",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Area"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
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
						"Math"
					],
					"operation": [
						"Convert Area"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "options",
			"default": "Acre",
			"options": [
				{
					"name": "Acre",
					"value": "Acre"
				},
				{
					"name": "Hectare",
					"value": "Hectare"
				},
				{
					"name": "Square Centimeter",
					"value": "SquareCentimeter"
				},
				{
					"name": "Square Decimeter",
					"value": "SquareDecimeter"
				},
				{
					"name": "Square Foot",
					"value": "SquareFoot"
				},
				{
					"name": "Square Inch",
					"value": "SquareInch"
				},
				{
					"name": "Square Kilometer",
					"value": "SquareKilometer"
				},
				{
					"name": "Square Meter",
					"value": "SquareMeter"
				},
				{
					"name": "Square Micrometer",
					"value": "SquareMicrometer"
				},
				{
					"name": "Square Mile",
					"value": "SquareMile"
				},
				{
					"name": "Square Millimeter",
					"value": "SquareMillimeter"
				},
				{
					"name": "Square Yard",
					"value": "SquareYard"
				}
			],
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
						"Math"
					],
					"operation": [
						"Convert Area"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target",
			"name": "target",
			"type": "options",
			"default": "Acre",
			"options": [
				{
					"name": "Acre",
					"value": "Acre"
				},
				{
					"name": "Hectare",
					"value": "Hectare"
				},
				{
					"name": "Square Centimeter",
					"value": "SquareCentimeter"
				},
				{
					"name": "Square Decimeter",
					"value": "SquareDecimeter"
				},
				{
					"name": "Square Foot",
					"value": "SquareFoot"
				},
				{
					"name": "Square Inch",
					"value": "SquareInch"
				},
				{
					"name": "Square Kilometer",
					"value": "SquareKilometer"
				},
				{
					"name": "Square Meter",
					"value": "SquareMeter"
				},
				{
					"name": "Square Micrometer",
					"value": "SquareMicrometer"
				},
				{
					"name": "Square Mile",
					"value": "SquareMile"
				},
				{
					"name": "Square Millimeter",
					"value": "SquareMillimeter"
				},
				{
					"name": "Square Yard",
					"value": "SquareYard"
				}
			],
			"routing": {
				"send": {
					"property": "target",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Area"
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
						"Math"
					],
					"operation": [
						"Convert Area"
					]
				}
			}
		},
		{
			"displayName": "POST /ConvertDistance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Distance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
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
						"Math"
					],
					"operation": [
						"Convert Distance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "options",
			"default": "Centimeter",
			"options": [
				{
					"name": "Centimeter",
					"value": "Centimeter"
				},
				{
					"name": "Decimeter",
					"value": "Decimeter"
				},
				{
					"name": "Fathom",
					"value": "Fathom"
				},
				{
					"name": "Foot",
					"value": "Foot"
				},
				{
					"name": "Hectometer",
					"value": "Hectometer"
				},
				{
					"name": "Inch",
					"value": "Inch"
				},
				{
					"name": "Kilometer",
					"value": "Kilometer"
				},
				{
					"name": "Light Year",
					"value": "LightYear"
				},
				{
					"name": "Meter",
					"value": "Meter"
				},
				{
					"name": "Micrometer",
					"value": "Micrometer"
				},
				{
					"name": "Mile",
					"value": "Mile"
				},
				{
					"name": "Millimeter",
					"value": "Millimeter"
				},
				{
					"name": "Nanometer",
					"value": "Nanometer"
				},
				{
					"name": "Nautical Mile",
					"value": "NauticalMile"
				},
				{
					"name": "Yard",
					"value": "Yard"
				}
			],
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
						"Math"
					],
					"operation": [
						"Convert Distance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target",
			"name": "target",
			"type": "options",
			"default": "Centimeter",
			"options": [
				{
					"name": "Centimeter",
					"value": "Centimeter"
				},
				{
					"name": "Decimeter",
					"value": "Decimeter"
				},
				{
					"name": "Fathom",
					"value": "Fathom"
				},
				{
					"name": "Foot",
					"value": "Foot"
				},
				{
					"name": "Hectometer",
					"value": "Hectometer"
				},
				{
					"name": "Inch",
					"value": "Inch"
				},
				{
					"name": "Kilometer",
					"value": "Kilometer"
				},
				{
					"name": "Light Year",
					"value": "LightYear"
				},
				{
					"name": "Meter",
					"value": "Meter"
				},
				{
					"name": "Micrometer",
					"value": "Micrometer"
				},
				{
					"name": "Mile",
					"value": "Mile"
				},
				{
					"name": "Millimeter",
					"value": "Millimeter"
				},
				{
					"name": "Nanometer",
					"value": "Nanometer"
				},
				{
					"name": "Nautical Mile",
					"value": "NauticalMile"
				},
				{
					"name": "Yard",
					"value": "Yard"
				}
			],
			"routing": {
				"send": {
					"property": "target",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Distance"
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
						"Math"
					],
					"operation": [
						"Convert Distance"
					]
				}
			}
		},
		{
			"displayName": "POST /ConvertDuration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Duration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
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
						"Math"
					],
					"operation": [
						"Convert Duration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "options",
			"default": "Day",
			"options": [
				{
					"name": "Day",
					"value": "Day"
				},
				{
					"name": "Hour",
					"value": "Hour"
				},
				{
					"name": "Microsecond",
					"value": "Microsecond"
				},
				{
					"name": "Millisecond",
					"value": "Millisecond"
				},
				{
					"name": "Minute",
					"value": "Minute"
				},
				{
					"name": "Month",
					"value": "Month"
				},
				{
					"name": "Nanosecond",
					"value": "Nanosecond"
				},
				{
					"name": "Second",
					"value": "Second"
				},
				{
					"name": "Week",
					"value": "Week"
				},
				{
					"name": "Year",
					"value": "Year"
				}
			],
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
						"Math"
					],
					"operation": [
						"Convert Duration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target",
			"name": "target",
			"type": "options",
			"default": "Day",
			"options": [
				{
					"name": "Day",
					"value": "Day"
				},
				{
					"name": "Hour",
					"value": "Hour"
				},
				{
					"name": "Microsecond",
					"value": "Microsecond"
				},
				{
					"name": "Millisecond",
					"value": "Millisecond"
				},
				{
					"name": "Minute",
					"value": "Minute"
				},
				{
					"name": "Month",
					"value": "Month"
				},
				{
					"name": "Nanosecond",
					"value": "Nanosecond"
				},
				{
					"name": "Second",
					"value": "Second"
				},
				{
					"name": "Week",
					"value": "Week"
				},
				{
					"name": "Year",
					"value": "Year"
				}
			],
			"routing": {
				"send": {
					"property": "target",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Duration"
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
						"Math"
					],
					"operation": [
						"Convert Duration"
					]
				}
			}
		},
		{
			"displayName": "POST /ConvertEnergy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Energy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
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
						"Math"
					],
					"operation": [
						"Convert Energy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "options",
			"default": "BritishThermalUnit",
			"options": [
				{
					"name": "British Thermal Unit",
					"value": "BritishThermalUnit"
				},
				{
					"name": "Calorie",
					"value": "Calorie"
				},
				{
					"name": "Electron Volt",
					"value": "ElectronVolt"
				},
				{
					"name": "Foot Pound",
					"value": "FootPound"
				},
				{
					"name": "Gigawatt Hour",
					"value": "GigawattHour"
				},
				{
					"name": "Joule",
					"value": "Joule"
				},
				{
					"name": "Kilocalorie",
					"value": "Kilocalorie"
				},
				{
					"name": "Kilojoule",
					"value": "Kilojoule"
				},
				{
					"name": "Kilowatt Hour",
					"value": "KilowattHour"
				},
				{
					"name": "Megajoule",
					"value": "Megajoule"
				},
				{
					"name": "Megawatt Hour",
					"value": "MegawattHour"
				},
				{
					"name": "Terawatt Hour",
					"value": "TerawattHour"
				},
				{
					"name": "Therm EU",
					"value": "Therm (EU)"
				},
				{
					"name": "Therm UK",
					"value": "Therm (UK)"
				},
				{
					"name": "Therm US",
					"value": "Therm (US)"
				},
				{
					"name": "Watt Hour",
					"value": "WattHour"
				}
			],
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
						"Math"
					],
					"operation": [
						"Convert Energy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target",
			"name": "target",
			"type": "options",
			"default": "BritishThermalUnit",
			"options": [
				{
					"name": "British Thermal Unit",
					"value": "BritishThermalUnit"
				},
				{
					"name": "Calorie",
					"value": "Calorie"
				},
				{
					"name": "Electron Volt",
					"value": "ElectronVolt"
				},
				{
					"name": "Foot Pound",
					"value": "FootPound"
				},
				{
					"name": "Gigawatt Hour",
					"value": "GigawattHour"
				},
				{
					"name": "Joule",
					"value": "Joule"
				},
				{
					"name": "Kilocalorie",
					"value": "Kilocalorie"
				},
				{
					"name": "Kilojoule",
					"value": "Kilojoule"
				},
				{
					"name": "Kilowatt Hour",
					"value": "KilowattHour"
				},
				{
					"name": "Megajoule",
					"value": "Megajoule"
				},
				{
					"name": "Megawatt Hour",
					"value": "MegawattHour"
				},
				{
					"name": "Terawatt Hour",
					"value": "TerawattHour"
				},
				{
					"name": "Therm EU",
					"value": "Therm (EU)"
				},
				{
					"name": "Therm UK",
					"value": "Therm (UK)"
				},
				{
					"name": "Therm US",
					"value": "Therm (US)"
				},
				{
					"name": "Watt Hour",
					"value": "WattHour"
				}
			],
			"routing": {
				"send": {
					"property": "target",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Energy"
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
						"Math"
					],
					"operation": [
						"Convert Energy"
					]
				}
			}
		},
		{
			"displayName": "POST /ConvertPower",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Power"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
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
						"Math"
					],
					"operation": [
						"Convert Power"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "options",
			"default": "BritishThermalUnitPerHour",
			"options": [
				{
					"name": "British Thermal Unit Per Hour",
					"value": "BritishThermalUnitPerHour"
				},
				{
					"name": "Decawatt",
					"value": "Decawatt"
				},
				{
					"name": "Deciwatt",
					"value": "Deciwatt"
				},
				{
					"name": "Electrical Horsepower",
					"value": "ElectricalHorsepower"
				},
				{
					"name": "Femtowatt",
					"value": "Femtowatt"
				},
				{
					"name": "Gigawatt",
					"value": "Gigawatt"
				},
				{
					"name": "Hydraulic Horsepower",
					"value": "HydraulicHorsepower"
				},
				{
					"name": "Kilowatt",
					"value": "Kilowatt"
				},
				{
					"name": "Mechanical Horsepower",
					"value": "MechanicalHorsepower"
				},
				{
					"name": "Megawatt",
					"value": "Megawatt"
				},
				{
					"name": "Microwatt",
					"value": "Microwatt"
				},
				{
					"name": "Milliwatt",
					"value": "Milliwatt"
				},
				{
					"name": "Nanowatt",
					"value": "Nanowatt"
				},
				{
					"name": "Petawatt",
					"value": "Petawatt"
				},
				{
					"name": "Picowatt",
					"value": "Picowatt"
				},
				{
					"name": "Terawatt",
					"value": "Terawatt"
				},
				{
					"name": "Watt",
					"value": "Watt"
				}
			],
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
						"Math"
					],
					"operation": [
						"Convert Power"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target",
			"name": "target",
			"type": "options",
			"default": "BritishThermalUnitPerHour",
			"options": [
				{
					"name": "British Thermal Unit Per Hour",
					"value": "BritishThermalUnitPerHour"
				},
				{
					"name": "Decawatt",
					"value": "Decawatt"
				},
				{
					"name": "Deciwatt",
					"value": "Deciwatt"
				},
				{
					"name": "Electrical Horsepower",
					"value": "ElectricalHorsepower"
				},
				{
					"name": "Femtowatt",
					"value": "Femtowatt"
				},
				{
					"name": "Gigawatt",
					"value": "Gigawatt"
				},
				{
					"name": "Hydraulic Horsepower",
					"value": "HydraulicHorsepower"
				},
				{
					"name": "Kilowatt",
					"value": "Kilowatt"
				},
				{
					"name": "Mechanical Horsepower",
					"value": "MechanicalHorsepower"
				},
				{
					"name": "Megawatt",
					"value": "Megawatt"
				},
				{
					"name": "Microwatt",
					"value": "Microwatt"
				},
				{
					"name": "Milliwatt",
					"value": "Milliwatt"
				},
				{
					"name": "Nanowatt",
					"value": "Nanowatt"
				},
				{
					"name": "Petawatt",
					"value": "Petawatt"
				},
				{
					"name": "Picowatt",
					"value": "Picowatt"
				},
				{
					"name": "Terawatt",
					"value": "Terawatt"
				},
				{
					"name": "Watt",
					"value": "Watt"
				}
			],
			"routing": {
				"send": {
					"property": "target",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Power"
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
						"Math"
					],
					"operation": [
						"Convert Power"
					]
				}
			}
		},
		{
			"displayName": "POST /ConvertSpeed",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Speed"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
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
						"Math"
					],
					"operation": [
						"Convert Speed"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "options",
			"default": "CentimeterPerHour",
			"options": [
				{
					"name": "Centimeter Per Hour",
					"value": "CentimeterPerHour"
				},
				{
					"name": "Centimeter Per Minute",
					"value": "CentimeterPerMinute"
				},
				{
					"name": "Centimeter Per Second",
					"value": "CentimeterPerSecond"
				},
				{
					"name": "Decimeter Per Minute",
					"value": "DecimeterPerMinute"
				},
				{
					"name": "Decimeter Per Second",
					"value": "DecimeterPerSecond"
				},
				{
					"name": "Foot Per Hour",
					"value": "FootPerHour"
				},
				{
					"name": "Foot Per Minute",
					"value": "FootPerMinute"
				},
				{
					"name": "Foot Per Second",
					"value": "FootPerSecond"
				},
				{
					"name": "Inch Per Hour",
					"value": "InchPerHour"
				},
				{
					"name": "Inch Per Minute",
					"value": "InchPerMinute"
				},
				{
					"name": "Inch Per Second",
					"value": "InchPerSecond"
				},
				{
					"name": "Kilometer Per Hour",
					"value": "KilometerPerHour"
				},
				{
					"name": "Kilometer Per Minute",
					"value": "KilometerPerMinute"
				},
				{
					"name": "Kilometer Per Second",
					"value": "KilometerPerSecond"
				},
				{
					"name": "Knot",
					"value": "Knot"
				},
				{
					"name": "Meter Per Hour",
					"value": "MeterPerHour"
				},
				{
					"name": "Meter Per Minute",
					"value": "MeterPerMinute"
				},
				{
					"name": "Meter Per Second",
					"value": "MeterPerSecond"
				},
				{
					"name": "Micrometer Per Minute",
					"value": "MicrometerPerMinute"
				},
				{
					"name": "Micrometer Per Second",
					"value": "MicrometerPerSecond"
				},
				{
					"name": "Mile Per Hour",
					"value": "MilePerHour"
				},
				{
					"name": "Millimeter Per Hour",
					"value": "MillimeterPerHour"
				},
				{
					"name": "Millimeter Per Minute",
					"value": "MillimeterPerMinute"
				},
				{
					"name": "Millimeter Per Second",
					"value": "MillimeterPerSecond"
				},
				{
					"name": "Nanometer Per Minute",
					"value": "NanometerPerMinute"
				},
				{
					"name": "Nanometer Per Second",
					"value": "NanometerPerSecond"
				},
				{
					"name": "Yard Per Hour",
					"value": "YardPerHour"
				},
				{
					"name": "Yard Per Minute",
					"value": "YardPerMinute"
				},
				{
					"name": "Yard Per Second",
					"value": "YardPerSecond"
				}
			],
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
						"Math"
					],
					"operation": [
						"Convert Speed"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target",
			"name": "target",
			"type": "options",
			"default": "CentimeterPerHour",
			"options": [
				{
					"name": "Centimeter Per Hour",
					"value": "CentimeterPerHour"
				},
				{
					"name": "Centimeter Per Minute",
					"value": "CentimeterPerMinute"
				},
				{
					"name": "Centimeter Per Second",
					"value": "CentimeterPerSecond"
				},
				{
					"name": "Decimeter Per Minute",
					"value": "DecimeterPerMinute"
				},
				{
					"name": "Decimeter Per Second",
					"value": "DecimeterPerSecond"
				},
				{
					"name": "Foot Per Hour",
					"value": "FootPerHour"
				},
				{
					"name": "Foot Per Minute",
					"value": "FootPerMinute"
				},
				{
					"name": "Foot Per Second",
					"value": "FootPerSecond"
				},
				{
					"name": "Inch Per Hour",
					"value": "InchPerHour"
				},
				{
					"name": "Inch Per Minute",
					"value": "InchPerMinute"
				},
				{
					"name": "Inch Per Second",
					"value": "InchPerSecond"
				},
				{
					"name": "Kilometer Per Hour",
					"value": "KilometerPerHour"
				},
				{
					"name": "Kilometer Per Minute",
					"value": "KilometerPerMinute"
				},
				{
					"name": "Kilometer Per Second",
					"value": "KilometerPerSecond"
				},
				{
					"name": "Knot",
					"value": "Knot"
				},
				{
					"name": "Meter Per Hour",
					"value": "MeterPerHour"
				},
				{
					"name": "Meter Per Minute",
					"value": "MeterPerMinute"
				},
				{
					"name": "Meter Per Second",
					"value": "MeterPerSecond"
				},
				{
					"name": "Micrometer Per Minute",
					"value": "MicrometerPerMinute"
				},
				{
					"name": "Micrometer Per Second",
					"value": "MicrometerPerSecond"
				},
				{
					"name": "Mile Per Hour",
					"value": "MilePerHour"
				},
				{
					"name": "Millimeter Per Hour",
					"value": "MillimeterPerHour"
				},
				{
					"name": "Millimeter Per Minute",
					"value": "MillimeterPerMinute"
				},
				{
					"name": "Millimeter Per Second",
					"value": "MillimeterPerSecond"
				},
				{
					"name": "Nanometer Per Minute",
					"value": "NanometerPerMinute"
				},
				{
					"name": "Nanometer Per Second",
					"value": "NanometerPerSecond"
				},
				{
					"name": "Yard Per Hour",
					"value": "YardPerHour"
				},
				{
					"name": "Yard Per Minute",
					"value": "YardPerMinute"
				},
				{
					"name": "Yard Per Second",
					"value": "YardPerSecond"
				}
			],
			"routing": {
				"send": {
					"property": "target",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Speed"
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
						"Math"
					],
					"operation": [
						"Convert Speed"
					]
				}
			}
		},
		{
			"displayName": "POST /ConvertTemperature",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Temperature"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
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
						"Math"
					],
					"operation": [
						"Convert Temperature"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "options",
			"default": "Celsius",
			"options": [
				{
					"name": "Celsius",
					"value": "Celsius"
				},
				{
					"name": "Fahrenheit",
					"value": "Fahrenheit"
				},
				{
					"name": "Newton",
					"value": "Newton"
				},
				{
					"name": "Kelvin",
					"value": "Kelvin"
				}
			],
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
						"Math"
					],
					"operation": [
						"Convert Temperature"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target",
			"name": "target",
			"type": "options",
			"default": "Celsius",
			"options": [
				{
					"name": "Celsius",
					"value": "Celsius"
				},
				{
					"name": "Fahrenheit",
					"value": "Fahrenheit"
				},
				{
					"name": "Newton",
					"value": "Newton"
				},
				{
					"name": "Kelvin",
					"value": "Kelvin"
				}
			],
			"routing": {
				"send": {
					"property": "target",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Temperature"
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
						"Math"
					],
					"operation": [
						"Convert Temperature"
					]
				}
			}
		},
		{
			"displayName": "POST /ConvertVolume",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Volume"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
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
						"Math"
					],
					"operation": [
						"Convert Volume"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "options",
			"default": "Centiliter",
			"options": [
				{
					"name": "Centiliter",
					"value": "Centiliter"
				},
				{
					"name": "Cubic Centimeter",
					"value": "CubicCentimeter"
				},
				{
					"name": "Cubic Decimeter",
					"value": "CubicDecimeter"
				},
				{
					"name": "Cubic Foot",
					"value": "CubicFoot"
				},
				{
					"name": "Cubic Hectometer",
					"value": "CubicHectometer"
				},
				{
					"name": "Cubic Inch",
					"value": "CubicInch"
				},
				{
					"name": "Cubic Kilometer",
					"value": "CubicKilometer"
				},
				{
					"name": "Cubic Meter",
					"value": "CubicMeter"
				},
				{
					"name": "Cubic Millimeter",
					"value": "CubicMillimeter"
				},
				{
					"name": "Cubic Yard",
					"value": "CubicYard"
				},
				{
					"name": "Deciliter",
					"value": "Deciliter"
				},
				{
					"name": "Imperial Beer Barrel",
					"value": "ImperialBeerBarrel"
				},
				{
					"name": "Imperial Gallon",
					"value": "ImperialGallon"
				},
				{
					"name": "Imperial Ounce",
					"value": "ImperialOunce"
				},
				{
					"name": "Imperial Pint",
					"value": "ImperialPint"
				},
				{
					"name": "Kiloliter",
					"value": "Kiloliter"
				},
				{
					"name": "Liter",
					"value": "Liter"
				},
				{
					"name": "Microliter",
					"value": "Microliter"
				},
				{
					"name": "Milliliter",
					"value": "Milliliter"
				},
				{
					"name": "Gallon",
					"value": "Gallon"
				},
				{
					"name": "Cup",
					"value": "Cup"
				},
				{
					"name": "Ounce",
					"value": "Ounce"
				},
				{
					"name": "Pint",
					"value": "Pint"
				},
				{
					"name": "Quart",
					"value": "Quart"
				},
				{
					"name": "Tablespoon",
					"value": "Tablespoon"
				},
				{
					"name": "Teaspoon",
					"value": "Teaspoon"
				}
			],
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
						"Math"
					],
					"operation": [
						"Convert Volume"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target",
			"name": "target",
			"type": "options",
			"default": "Centiliter",
			"options": [
				{
					"name": "Centiliter",
					"value": "Centiliter"
				},
				{
					"name": "Cubic Centimeter",
					"value": "CubicCentimeter"
				},
				{
					"name": "Cubic Decimeter",
					"value": "CubicDecimeter"
				},
				{
					"name": "Cubic Foot",
					"value": "CubicFoot"
				},
				{
					"name": "Cubic Hectometer",
					"value": "CubicHectometer"
				},
				{
					"name": "Cubic Inch",
					"value": "CubicInch"
				},
				{
					"name": "Cubic Kilometer",
					"value": "CubicKilometer"
				},
				{
					"name": "Cubic Meter",
					"value": "CubicMeter"
				},
				{
					"name": "Cubic Millimeter",
					"value": "CubicMillimeter"
				},
				{
					"name": "Cubic Yard",
					"value": "CubicYard"
				},
				{
					"name": "Deciliter",
					"value": "Deciliter"
				},
				{
					"name": "Imperial Beer Barrel",
					"value": "ImperialBeerBarrel"
				},
				{
					"name": "Imperial Gallon",
					"value": "ImperialGallon"
				},
				{
					"name": "Imperial Ounce",
					"value": "ImperialOunce"
				},
				{
					"name": "Imperial Pint",
					"value": "ImperialPint"
				},
				{
					"name": "Kiloliter",
					"value": "Kiloliter"
				},
				{
					"name": "Liter",
					"value": "Liter"
				},
				{
					"name": "Microliter",
					"value": "Microliter"
				},
				{
					"name": "Milliliter",
					"value": "Milliliter"
				},
				{
					"name": "Gallon",
					"value": "Gallon"
				},
				{
					"name": "Cup",
					"value": "Cup"
				},
				{
					"name": "Ounce",
					"value": "Ounce"
				},
				{
					"name": "Pint",
					"value": "Pint"
				},
				{
					"name": "Quart",
					"value": "Quart"
				},
				{
					"name": "Tablespoon",
					"value": "Tablespoon"
				},
				{
					"name": "Teaspoon",
					"value": "Teaspoon"
				}
			],
			"routing": {
				"send": {
					"property": "target",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Volume"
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
						"Math"
					],
					"operation": [
						"Convert Volume"
					]
				}
			}
		},
		{
			"displayName": "POST /ConvertWeight",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Weight"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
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
						"Math"
					],
					"operation": [
						"Convert Weight"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "options",
			"default": "Centigram",
			"options": [
				{
					"name": "Centigram",
					"value": "Centigram"
				},
				{
					"name": "Decagram",
					"value": "Decagram"
				},
				{
					"name": "Decigram",
					"value": "Decigram"
				},
				{
					"name": "Grain",
					"value": "Grain"
				},
				{
					"name": "Gram",
					"value": "Gram"
				},
				{
					"name": "Hectogram",
					"value": "Hectogram"
				},
				{
					"name": "Kilogram",
					"value": "Kilogram"
				},
				{
					"name": "Microgram",
					"value": "Microgram"
				},
				{
					"name": "Milligram",
					"value": "Milligram"
				},
				{
					"name": "Nanogram",
					"value": "Nanogram"
				},
				{
					"name": "Ounce",
					"value": "Ounce"
				},
				{
					"name": "Pound",
					"value": "Pound"
				},
				{
					"name": "Stone",
					"value": "Stone"
				},
				{
					"name": "Solar Mass",
					"value": "Solar Mass"
				},
				{
					"name": "Earth Mass",
					"value": "Earth Mass"
				},
				{
					"name": "Slug",
					"value": "Slug"
				},
				{
					"name": "Short Ton",
					"value": "Short Ton"
				},
				{
					"name": "Long Ton",
					"value": "Long Ton"
				},
				{
					"name": "Ton",
					"value": "Ton"
				},
				{
					"name": "Megaton",
					"value": "Megaton"
				},
				{
					"name": "Short Hundredweight",
					"value": "Short Hundredweight"
				},
				{
					"name": "Long Hundredweight",
					"value": "Long Hundredweight"
				}
			],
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
						"Math"
					],
					"operation": [
						"Convert Weight"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target",
			"name": "target",
			"type": "options",
			"default": "Centigram",
			"options": [
				{
					"name": "Centigram",
					"value": "Centigram"
				},
				{
					"name": "Decagram",
					"value": "Decagram"
				},
				{
					"name": "Decigram",
					"value": "Decigram"
				},
				{
					"name": "Grain",
					"value": "Grain"
				},
				{
					"name": "Gram",
					"value": "Gram"
				},
				{
					"name": "Hectogram",
					"value": "Hectogram"
				},
				{
					"name": "Kilogram",
					"value": "Kilogram"
				},
				{
					"name": "Microgram",
					"value": "Microgram"
				},
				{
					"name": "Milligram",
					"value": "Milligram"
				},
				{
					"name": "Nanogram",
					"value": "Nanogram"
				},
				{
					"name": "Ounce",
					"value": "Ounce"
				},
				{
					"name": "Pound",
					"value": "Pound"
				},
				{
					"name": "Stone",
					"value": "Stone"
				},
				{
					"name": "Ton",
					"value": "Ton"
				}
			],
			"routing": {
				"send": {
					"property": "target",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Convert Weight"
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
						"Math"
					],
					"operation": [
						"Convert Weight"
					]
				}
			}
		},
		{
			"displayName": "POST /RandomNumber",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Random Number"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "End",
			"name": "end",
			"type": "number",
			"default": 0,
			"description": "End of range",
			"routing": {
				"send": {
					"property": "end",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Random Number"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start",
			"name": "start",
			"type": "number",
			"default": 0,
			"description": "Start of range",
			"routing": {
				"send": {
					"property": "start",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Random Number"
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
						"Math"
					],
					"operation": [
						"Random Number"
					]
				}
			}
		},
		{
			"displayName": "POST /RoundNumber",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Round Number"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Decimals",
			"name": "decimals",
			"type": "number",
			"default": 0,
			"description": "Round to number of decimal places",
			"routing": {
				"send": {
					"property": "decimals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Round Number"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Input",
			"name": "input",
			"type": "number",
			"default": 0,
			"description": "Numeric value to calculate",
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
						"Math"
					],
					"operation": [
						"Round Number"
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
						"Math"
					],
					"operation": [
						"Round Number"
					]
				}
			}
		},
		{
			"displayName": "POST /StandardDeviation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Standard Deviation"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Decimals",
			"name": "decimals",
			"type": "number",
			"default": 0,
			"description": "Round to number of decimal places",
			"routing": {
				"send": {
					"property": "decimals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Math"
					],
					"operation": [
						"Standard Deviation"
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
			"description": "Colllection of values to calculate",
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
						"Math"
					],
					"operation": [
						"Standard Deviation"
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
						"Math"
					],
					"operation": [
						"Standard Deviation"
					]
				}
			}
		},
];
