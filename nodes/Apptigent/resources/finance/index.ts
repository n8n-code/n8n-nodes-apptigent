import type { INodeProperties } from 'n8n-workflow';

export const financeDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Finance"
					]
				}
			},
			"options": [
				{
					"name": "Convert Currency",
					"value": "Convert Currency",
					"action": "Currency - Convert currency",
					"description": "Calculate monetary value in a different currency",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/ConvertCurrency"
						}
					}
				},
				{
					"name": "Format Currency",
					"value": "Format Currency",
					"action": "Currency - Format currency",
					"description": "Apply currency symbol to a numeric value",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/FormatCurrency"
						}
					}
				},
				{
					"name": "Market Index",
					"value": "Market Index",
					"action": "Finance - Market index",
					"description": "Get current and historical market index information",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/MarketIndex"
						}
					}
				},
				{
					"name": "Stock Prices",
					"value": "Stock Prices",
					"action": "Finance - Stock prices",
					"description": "Get current and historical stock price information",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/StockPrices"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /ConvertCurrency",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Finance"
					],
					"operation": [
						"Convert Currency"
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
			"description": "Amount to convert",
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
						"Finance"
					],
					"operation": [
						"Convert Currency"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "options",
			"default": "USD",
			"options": [
				{
					"name": "USD",
					"value": "USD"
				},
				{
					"name": "AUD",
					"value": "AUD"
				},
				{
					"name": "BGN",
					"value": "BGN"
				},
				{
					"name": "BRL",
					"value": "BRL"
				},
				{
					"name": "CAD",
					"value": "CAD"
				},
				{
					"name": "CHF",
					"value": "CHF"
				},
				{
					"name": "CNY",
					"value": "CNY"
				},
				{
					"name": "CZK",
					"value": "CZK"
				},
				{
					"name": "DKK",
					"value": "DKK"
				},
				{
					"name": "EUR",
					"value": "EUR"
				},
				{
					"name": "GBP",
					"value": "GBP"
				},
				{
					"name": "HKD",
					"value": "HKD"
				},
				{
					"name": "HRK",
					"value": "HRK"
				},
				{
					"name": "HUF",
					"value": "HUF"
				},
				{
					"name": "IDR",
					"value": "IDR"
				},
				{
					"name": "ILS",
					"value": "ILS"
				},
				{
					"name": "INR",
					"value": "INR"
				},
				{
					"name": "ISK",
					"value": "ISK"
				},
				{
					"name": "JPY",
					"value": "JPY"
				},
				{
					"name": "KRW",
					"value": "KRW"
				},
				{
					"name": "MXN",
					"value": "MXN"
				},
				{
					"name": "MYR",
					"value": "MYR"
				},
				{
					"name": "NOK",
					"value": "NOK"
				},
				{
					"name": "NZD",
					"value": "NZD"
				},
				{
					"name": "PHP",
					"value": "PHP"
				},
				{
					"name": "PLN",
					"value": "PLN"
				},
				{
					"name": "RON",
					"value": "RON"
				},
				{
					"name": "RUB",
					"value": "RUB"
				},
				{
					"name": "SGD",
					"value": "SGD"
				},
				{
					"name": "SEK",
					"value": "SEK"
				},
				{
					"name": "THB",
					"value": "THB"
				},
				{
					"name": "TRY",
					"value": "TRY"
				},
				{
					"name": "ZAR",
					"value": "ZAR"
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
						"Finance"
					],
					"operation": [
						"Convert Currency"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target",
			"name": "target",
			"type": "options",
			"default": "USD",
			"options": [
				{
					"name": "USD",
					"value": "USD"
				},
				{
					"name": "AUD",
					"value": "AUD"
				},
				{
					"name": "BGN",
					"value": "BGN"
				},
				{
					"name": "BRL",
					"value": "BRL"
				},
				{
					"name": "CAD",
					"value": "CAD"
				},
				{
					"name": "CHF",
					"value": "CHF"
				},
				{
					"name": "CNY",
					"value": "CNY"
				},
				{
					"name": "CZK",
					"value": "CZK"
				},
				{
					"name": "DKK",
					"value": "DKK"
				},
				{
					"name": "EUR",
					"value": "EUR"
				},
				{
					"name": "GBP",
					"value": "GBP"
				},
				{
					"name": "HKD",
					"value": "HKD"
				},
				{
					"name": "HRK",
					"value": "HRK"
				},
				{
					"name": "HUF",
					"value": "HUF"
				},
				{
					"name": "IDR",
					"value": "IDR"
				},
				{
					"name": "ILS",
					"value": "ILS"
				},
				{
					"name": "INR",
					"value": "INR"
				},
				{
					"name": "ISK",
					"value": "ISK"
				},
				{
					"name": "JPY",
					"value": "JPY"
				},
				{
					"name": "KRW",
					"value": "KRW"
				},
				{
					"name": "MXN",
					"value": "MXN"
				},
				{
					"name": "MYR",
					"value": "MYR"
				},
				{
					"name": "NOK",
					"value": "NOK"
				},
				{
					"name": "NZD",
					"value": "NZD"
				},
				{
					"name": "PHP",
					"value": "PHP"
				},
				{
					"name": "PLN",
					"value": "PLN"
				},
				{
					"name": "RON",
					"value": "RON"
				},
				{
					"name": "RUB",
					"value": "RUB"
				},
				{
					"name": "SGD",
					"value": "SGD"
				},
				{
					"name": "SEK",
					"value": "SEK"
				},
				{
					"name": "THB",
					"value": "THB"
				},
				{
					"name": "TRY",
					"value": "TRY"
				},
				{
					"name": "ZAR",
					"value": "ZAR"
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
						"Finance"
					],
					"operation": [
						"Convert Currency"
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
						"Finance"
					],
					"operation": [
						"Convert Currency"
					]
				}
			}
		},
		{
			"displayName": "POST /FormatCurrency",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Finance"
					],
					"operation": [
						"Format Currency"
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
			"description": "Amount to format",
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
						"Finance"
					],
					"operation": [
						"Format Currency"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target",
			"name": "target",
			"type": "options",
			"default": "USD",
			"options": [
				{
					"name": "USD",
					"value": "USD"
				},
				{
					"name": "AUD",
					"value": "AUD"
				},
				{
					"name": "BGN",
					"value": "BGN"
				},
				{
					"name": "BRL",
					"value": "BRL"
				},
				{
					"name": "CAD",
					"value": "CAD"
				},
				{
					"name": "CHF",
					"value": "CHF"
				},
				{
					"name": "CNY",
					"value": "CNY"
				},
				{
					"name": "CZK",
					"value": "CZK"
				},
				{
					"name": "DKK",
					"value": "DKK"
				},
				{
					"name": "EUR",
					"value": "EUR"
				},
				{
					"name": "GBP",
					"value": "GBP"
				},
				{
					"name": "HKD",
					"value": "HKD"
				},
				{
					"name": "HRK",
					"value": "HRK"
				},
				{
					"name": "HUF",
					"value": "HUF"
				},
				{
					"name": "IDR",
					"value": "IDR"
				},
				{
					"name": "ILS",
					"value": "ILS"
				},
				{
					"name": "INR",
					"value": "INR"
				},
				{
					"name": "ISK",
					"value": "ISK"
				},
				{
					"name": "JPY",
					"value": "JPY"
				},
				{
					"name": "KRW",
					"value": "KRW"
				},
				{
					"name": "MXN",
					"value": "MXN"
				},
				{
					"name": "MYR",
					"value": "MYR"
				},
				{
					"name": "NOK",
					"value": "NOK"
				},
				{
					"name": "NZD",
					"value": "NZD"
				},
				{
					"name": "PHP",
					"value": "PHP"
				},
				{
					"name": "PLN",
					"value": "PLN"
				},
				{
					"name": "RON",
					"value": "RON"
				},
				{
					"name": "RUB",
					"value": "RUB"
				},
				{
					"name": "SGD",
					"value": "SGD"
				},
				{
					"name": "SEK",
					"value": "SEK"
				},
				{
					"name": "THB",
					"value": "THB"
				},
				{
					"name": "TRY",
					"value": "TRY"
				},
				{
					"name": "ZAR",
					"value": "ZAR"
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
						"Finance"
					],
					"operation": [
						"Format Currency"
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
						"Finance"
					],
					"operation": [
						"Format Currency"
					]
				}
			}
		},
		{
			"displayName": "POST /MarketIndex",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Finance"
					],
					"operation": [
						"Market Index"
					]
				}
			}
		},
		{
			"displayName": "Date",
			"name": "date",
			"type": "string",
			"default": "",
			"description": "Date (yyyy-MM-dd, leave empty for last trading day)",
			"routing": {
				"send": {
					"property": "date",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Finance"
					],
					"operation": [
						"Market Index"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Symbol",
			"name": "symbol",
			"type": "options",
			"default": "DJA.INDX (Dow Jones Composite Average)",
			"description": "Market index",
			"options": [
				{
					"name": "DJA INDX Dow Jones Composite Average",
					"value": "DJA.INDX (Dow Jones Composite Average)"
				},
				{
					"name": "DJI INDX Dow Jones Industrial Average",
					"value": "DJI.INDX (Dow Jones Industrial Average)"
				},
				{
					"name": "DJT INDX Dow Jones Transportation",
					"value": "DJT.INDX (Dow Jones Transportation)"
				},
				{
					"name": "DJUS INDX Dow Jones US",
					"value": "DJUS.INDX (Dow Jones US)"
				},
				{
					"name": "DXY INDX US Dollar Index",
					"value": "DXY.INDX (US Dollar Index)"
				},
				{
					"name": "GDOW INDX Global Dow USD",
					"value": "GDOW.INDX (Global Dow USD)"
				},
				{
					"name": "NY INDX NYSE US 100 Index",
					"value": "NY.INDX (NYSE US 100 Index)"
				},
				{
					"name": "NYA INDX NYSE Composite",
					"value": "NYA.INDX (NYSE Composite)"
				},
				{
					"name": "IXIC INDX NASDAQ Composite",
					"value": "IXIC.INDX (NASDAQ Composite)"
				},
				{
					"name": "NDX INDX NASDAQ 100",
					"value": "NDX.INDX (NASDAQ 100)"
				},
				{
					"name": "GSPC INDX S P 500",
					"value": "GSPC.INDX (S&P 500)"
				},
				{
					"name": "ES INDX S P 500 Futures",
					"value": "ES.INDX (S&P 500 Futures)"
				},
				{
					"name": "MID INDX S P Midcap 400",
					"value": "MID.INDX (S&P Midcap 400)"
				},
				{
					"name": "GPTSE INDX S P TSX Composite Index Canada",
					"value": "GPTSE.INDX (S&P TSX Composite Index [Canada])"
				},
				{
					"name": "FTSE INDX FTSE 100 Index UK",
					"value": "FTSE.INDX (FTSE 100 Index [UK])"
				},
				{
					"name": "CDAXX INDX DAX Composite Index Germany",
					"value": "CDAXX.INDX (DAX Composite Index [Germany])"
				},
				{
					"name": "GDAXI INDX DAX Index Germany",
					"value": "GDAXI.INDX (DAX Index [Germany])"
				},
				{
					"name": "HSCE INDX Hang Seng China Enterprise CEI",
					"value": "HSCE.INDX (Hang Seng China Enterprise (CEI))"
				},
				{
					"name": "HSI INDX Hang Seng Index Hong Kong",
					"value": "HSI.INDX (Hang Seng Index [Hong Kong])"
				},
				{
					"name": "N 100 INDX Euro Next 100",
					"value": "N100.INDX (EuroNext 100)"
				},
				{
					"name": "N 225 INDX Nikkei 225 Index",
					"value": "N225.INDX (Nikkei 225 Index)"
				},
				{
					"name": "RTSI INDX RTSI Index Russia",
					"value": "RTSI.INDX (RTSI Index [Russia])"
				},
				{
					"name": "SSEC INDX Shanghai Composite",
					"value": "SSEC.INDX (Shanghai Composite)"
				},
				{
					"name": "SSMI INDX Swiss Market Index",
					"value": "SSMI.INDX (Swiss Market Index)"
				}
			],
			"routing": {
				"send": {
					"property": "symbol",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Finance"
					],
					"operation": [
						"Market Index"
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
						"Finance"
					],
					"operation": [
						"Market Index"
					]
				}
			}
		},
		{
			"displayName": "POST /StockPrices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Finance"
					],
					"operation": [
						"Stock Prices"
					]
				}
			}
		},
		{
			"displayName": "Date",
			"name": "date",
			"type": "string",
			"default": "",
			"description": "Date (yyyy-MM-dd, leave empty for latest)",
			"routing": {
				"send": {
					"property": "date",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Finance"
					],
					"operation": [
						"Stock Prices"
					]
				}
			}
		},
		{
			"displayName": "Exchange",
			"name": "exchange",
			"type": "options",
			"default": "XNYS (New York Stock Exchange)",
			"description": "Stock exchange",
			"options": [
				{
					"name": "XNYS New York Stock Exchange",
					"value": "XNYS (New York Stock Exchange)"
				},
				{
					"name": "XNAS NASDAQ Stock Exchange",
					"value": "XNAS (NASDAQ Stock Exchange)"
				},
				{
					"name": "XBRU Euronext Brussels",
					"value": "XBRU (Euronext Brussels)"
				},
				{
					"name": "XTSE Toronto Stock Exchange",
					"value": "XTSE (Toronto Stock Exchange)"
				},
				{
					"name": "XCNQ Candadian Securities Exchange",
					"value": "XCNQ (Candadian Securities Exchange)"
				},
				{
					"name": "XSHG Shanghai Stock Exchange",
					"value": "XSHG (Shanghai Stock Exchange)"
				},
				{
					"name": "XCSE Copenhagen Stock Exchange",
					"value": "XCSE (Copenhagen Stock Exchange)"
				},
				{
					"name": "XPAR Euronext Paris",
					"value": "XPAR (Euronext Paris)"
				},
				{
					"name": "XFRA Deutsche Borse",
					"value": "XFRA (Deutsche Borse)"
				},
				{
					"name": "XHKG Hong Kong Stock Exchange",
					"value": "XHKG (Hong Kong Stock Exchange)"
				},
				{
					"name": "XNSE National Stock Exchange India",
					"value": "XNSE (National Stock Exchange India)"
				},
				{
					"name": "XTAE Tel Aviv Stock Exchange",
					"value": "XTAE (Tel Aviv Stock Exchange)"
				},
				{
					"name": "XNGO Nagoya Stock Exchange",
					"value": "XNGO (Nagoya Stock Exchange)"
				},
				{
					"name": "XFKA Fukuoka Stock Exchange",
					"value": "XFKA (Fukuoka Stock Exchange)"
				},
				{
					"name": "XSAP Sapporo Stock Exchange",
					"value": "XSAP (Sapporo Stock Exchange)"
				},
				{
					"name": "XMEX Mexican Stock Exchange",
					"value": "XMEX (Mexican Stock Exchange)"
				},
				{
					"name": "XNZE New Zealand Stock Exchange",
					"value": "XNZE (New Zealand Stock Exchange)"
				},
				{
					"name": "XLIS Euronext Lisbon",
					"value": "XLIS (Euronext Lisbon)"
				},
				{
					"name": "MISX Moscow Stock Exchange",
					"value": "MISX (Moscow Stock Exchange)"
				},
				{
					"name": "XSES Singapore Stock Exchange",
					"value": "XSES (Singapore Stock Exchange)"
				},
				{
					"name": "XLON London Stock Exchange",
					"value": "XLON (London Stock Exchange)"
				},
				{
					"name": "XASE American Stock Exchange",
					"value": "XASE (American Stock Exchange)"
				},
				{
					"name": "XASX Australia Stock Exchange",
					"value": "XASX (Australia Stock Exchange)"
				},
				{
					"name": "XDFM Dubai Financial Market",
					"value": "XDFM (Dubai Financial Market)"
				},
				{
					"name": "XBKK Stock Exchange Of Thailand",
					"value": "XBKK (Stock Exchange of Thailand)"
				},
				{
					"name": "XSWX SIX Swiss Exchange",
					"value": "XSWX (SIX Swiss Exchange)"
				},
				{
					"name": "XSTO Stockholm Stock Exchange",
					"value": "XSTO (Stockholm Stock Exchange)"
				},
				{
					"name": "BMEX Bolsas Y Mercados Espanoles",
					"value": "BMEX (Bolsas y Mercados Españoles)"
				},
				{
					"name": "XJSE Johannesburg Stock Exchange",
					"value": "XJSE (Johannesburg Stock Exchange)"
				}
			],
			"routing": {
				"send": {
					"property": "exchange",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Finance"
					],
					"operation": [
						"Stock Prices"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Symbols",
			"name": "symbols",
			"type": "string",
			"default": "",
			"description": "Stock ticker symbols (comma-separated, max 20)",
			"routing": {
				"send": {
					"property": "symbols",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Finance"
					],
					"operation": [
						"Stock Prices"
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
						"Finance"
					],
					"operation": [
						"Stock Prices"
					]
				}
			}
		},
];
