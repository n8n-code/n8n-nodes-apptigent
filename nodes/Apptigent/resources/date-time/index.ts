import type { INodeProperties } from 'n8n-workflow';

export const dateTimeDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Date Time"
					]
				}
			},
			"options": [
				{
					"name": "Date Time Difference",
					"value": "Date Time Difference",
					"action": "DateTime - DateTime difference",
					"description": "Calculate the difference between two dates",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/DateTimeDifference"
						}
					}
				},
				{
					"name": "Date Time Info",
					"value": "Date Time Info",
					"action": "DateTime - Get date and time information",
					"description": "Retrieve useful date and time information, such as day of year, total seconds and ticks",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/DateTimeInfo"
						}
					}
				},
				{
					"name": "Format Date Time",
					"value": "Format Date Time",
					"action": "DateTime - Format date and time",
					"description": "Create a date/time string in a specific format",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/FormatDateTime"
						}
					}
				},
				{
					"name": "World Time",
					"value": "World Time",
					"action": "DateTime - Get world time",
					"description": "Convert date and time from one time zone to another",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/WorldTime"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /DateTimeDifference",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Date Time"
					],
					"operation": [
						"Date Time Difference"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Date Time 1",
			"name": "dateTime1",
			"type": "string",
			"default": "",
			"description": "First date/time value",
			"routing": {
				"send": {
					"property": "dateTime1",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Date Time"
					],
					"operation": [
						"Date Time Difference"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Date Time 2",
			"name": "dateTime2",
			"type": "string",
			"default": "",
			"description": "Second date/time value",
			"routing": {
				"send": {
					"property": "dateTime2",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Date Time"
					],
					"operation": [
						"Date Time Difference"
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
						"Date Time"
					],
					"operation": [
						"Date Time Difference"
					]
				}
			}
		},
		{
			"displayName": "POST /DateTimeInfo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Date Time"
					],
					"operation": [
						"Date Time Info"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Culture",
			"name": "culture",
			"type": "options",
			"default": "en-US",
			"description": "Language culture",
			"options": [
				{
					"name": "En US",
					"value": "en-US"
				},
				{
					"name": "Af ZA",
					"value": "af-ZA"
				},
				{
					"name": "Ar AE",
					"value": "ar-AE"
				},
				{
					"name": "Ar BH",
					"value": "ar-BH"
				},
				{
					"name": "Ar DZ",
					"value": "ar-DZ"
				},
				{
					"name": "Ar EG",
					"value": "ar-EG"
				},
				{
					"name": "Ar IQ",
					"value": "ar-IQ"
				},
				{
					"name": "Ar JO",
					"value": "ar-JO"
				},
				{
					"name": "Ar KW",
					"value": "ar-KW"
				},
				{
					"name": "Ar LB",
					"value": "ar-LB"
				},
				{
					"name": "Ar LY",
					"value": "ar-LY"
				},
				{
					"name": "Ar MA",
					"value": "ar-MA"
				},
				{
					"name": "Ar OM",
					"value": "ar-OM"
				},
				{
					"name": "Ar QA",
					"value": "ar-QA"
				},
				{
					"name": "Ar SA",
					"value": "ar-SA"
				},
				{
					"name": "Ar SY",
					"value": "ar-SY"
				},
				{
					"name": "Ar TN",
					"value": "ar-TN"
				},
				{
					"name": "Ar YE",
					"value": "ar-YE"
				},
				{
					"name": "Az AZ",
					"value": "az-AZ"
				},
				{
					"name": "Be BY",
					"value": "be-BY"
				},
				{
					"name": "Bg BG",
					"value": "bg-BG"
				},
				{
					"name": "Bs BA",
					"value": "bs-BA"
				},
				{
					"name": "Ca ES",
					"value": "ca-ES"
				},
				{
					"name": "Cs CZ",
					"value": "cs-CZ"
				},
				{
					"name": "Cy GB",
					"value": "cy-GB"
				},
				{
					"name": "Da DK",
					"value": "da-DK"
				},
				{
					"name": "De AT",
					"value": "de-AT"
				},
				{
					"name": "De CH",
					"value": "de-CH"
				},
				{
					"name": "De DE",
					"value": "de-DE"
				},
				{
					"name": "De LI",
					"value": "de-LI"
				},
				{
					"name": "De LU",
					"value": "de-LU"
				},
				{
					"name": "El GR",
					"value": "el-GR"
				},
				{
					"name": "En AU",
					"value": "en-AU"
				},
				{
					"name": "En BZ",
					"value": "en-BZ"
				},
				{
					"name": "En CA",
					"value": "en-CA"
				},
				{
					"name": "En CB",
					"value": "en-CB"
				},
				{
					"name": "En GB",
					"value": "en-GB"
				},
				{
					"name": "En IE",
					"value": "en-IE"
				},
				{
					"name": "En JM",
					"value": "en-JM"
				},
				{
					"name": "En NZ",
					"value": "en-NZ"
				},
				{
					"name": "En PH",
					"value": "en-PH"
				},
				{
					"name": "En TT",
					"value": "en-TT"
				},
				{
					"name": "En ZA",
					"value": "en-ZA"
				},
				{
					"name": "En ZW",
					"value": "en-ZW"
				},
				{
					"name": "Es AR",
					"value": "es-AR"
				},
				{
					"name": "Es BO",
					"value": "es-BO"
				},
				{
					"name": "Es CL",
					"value": "es-CL"
				},
				{
					"name": "Es CO",
					"value": "es-CO"
				},
				{
					"name": "Es CR",
					"value": "es-CR"
				},
				{
					"name": "Es DO",
					"value": "es-DO"
				},
				{
					"name": "Es EC",
					"value": "es-EC"
				},
				{
					"name": "Es ES",
					"value": "es-ES"
				},
				{
					"name": "Es GT",
					"value": "es-GT"
				},
				{
					"name": "Es HN",
					"value": "es-HN"
				},
				{
					"name": "Es MX",
					"value": "es-MX"
				},
				{
					"name": "Es NI",
					"value": "es-NI"
				},
				{
					"name": "Es PA",
					"value": "es-PA"
				},
				{
					"name": "Es PE",
					"value": "es-PE"
				},
				{
					"name": "Es PR",
					"value": "es-PR"
				},
				{
					"name": "Es PY",
					"value": "es-PY"
				},
				{
					"name": "Es SV",
					"value": "es-SV"
				},
				{
					"name": "Es UY",
					"value": "es-UY"
				},
				{
					"name": "Es VE",
					"value": "es-VE"
				},
				{
					"name": "Et EE",
					"value": "et-EE"
				},
				{
					"name": "Eu ES",
					"value": "eu-ES"
				},
				{
					"name": "Fa IR",
					"value": "fa-IR"
				},
				{
					"name": "Fi FI",
					"value": "fi-FI"
				},
				{
					"name": "Fo FO",
					"value": "fo-FO"
				},
				{
					"name": "Fr BE",
					"value": "fr-BE"
				},
				{
					"name": "Fr CA",
					"value": "fr-CA"
				},
				{
					"name": "Fr CH",
					"value": "fr-CH"
				},
				{
					"name": "Fr FR",
					"value": "fr-FR"
				},
				{
					"name": "Fr LU",
					"value": "fr-LU"
				},
				{
					"name": "Fr MC",
					"value": "fr-MC"
				},
				{
					"name": "Gl ES",
					"value": "gl-ES"
				},
				{
					"name": "Gu IN",
					"value": "gu-IN"
				},
				{
					"name": "He IL",
					"value": "he-IL"
				},
				{
					"name": "Hi IN",
					"value": "hi-IN"
				},
				{
					"name": "Hr BA",
					"value": "hr-BA"
				},
				{
					"name": "Hr HR",
					"value": "hr-HR"
				},
				{
					"name": "Hu HU",
					"value": "hu-HU"
				},
				{
					"name": "Hy AM",
					"value": "hy-AM"
				},
				{
					"name": "ID ID",
					"value": "id-ID"
				},
				{
					"name": "Is IS",
					"value": "is-IS"
				},
				{
					"name": "It CH",
					"value": "it-CH"
				},
				{
					"name": "It IT",
					"value": "it-IT"
				},
				{
					"name": "Ja JP",
					"value": "ja-JP"
				},
				{
					"name": "Ka GE",
					"value": "ka-GE"
				},
				{
					"name": "Kk KZ",
					"value": "kk-KZ"
				},
				{
					"name": "Kn IN",
					"value": "kn-IN"
				},
				{
					"name": "Ko KR",
					"value": "ko-KR"
				},
				{
					"name": "Ky KG",
					"value": "ky-KG"
				},
				{
					"name": "Lt LT",
					"value": "lt-LT"
				},
				{
					"name": "Lv LV",
					"value": "lv-LV"
				},
				{
					"name": "Mi NZ",
					"value": "mi-NZ"
				},
				{
					"name": "Mn MN",
					"value": "mn-MN"
				},
				{
					"name": "Mr IN",
					"value": "mr-IN"
				},
				{
					"name": "Ms BN",
					"value": "ms-BN"
				},
				{
					"name": "Ms MY",
					"value": "ms-MY"
				},
				{
					"name": "Mt MT",
					"value": "mt-MT"
				},
				{
					"name": "Nl BE",
					"value": "nl-BE"
				},
				{
					"name": "Nl NL",
					"value": "nl-NL"
				},
				{
					"name": "Nn NO",
					"value": "nn-NO"
				},
				{
					"name": "Ns ZA",
					"value": "ns-ZA"
				},
				{
					"name": "Pa IN",
					"value": "pa-IN"
				},
				{
					"name": "Pl PL",
					"value": "pl-PL"
				},
				{
					"name": "Ps AR",
					"value": "ps-AR"
				},
				{
					"name": "Pt BR",
					"value": "pt-BR"
				},
				{
					"name": "Pt PT",
					"value": "pt-PT"
				},
				{
					"name": "Ro RO",
					"value": "ro-RO"
				},
				{
					"name": "Ru RU",
					"value": "ru-RU"
				},
				{
					"name": "Sa IN",
					"value": "sa-IN"
				},
				{
					"name": "Sk SK",
					"value": "sk-SK"
				},
				{
					"name": "Sl SI",
					"value": "sl-SI"
				},
				{
					"name": "Sq AL",
					"value": "sq-AL"
				},
				{
					"name": "Sr BA",
					"value": "sr-BA"
				},
				{
					"name": "Sr SP",
					"value": "sr-SP"
				},
				{
					"name": "Sv FI",
					"value": "sv-FI"
				},
				{
					"name": "Sv SE",
					"value": "sv-SE"
				},
				{
					"name": "Sw KE",
					"value": "sw-KE"
				},
				{
					"name": "Ta IN",
					"value": "ta-IN"
				},
				{
					"name": "Te IN",
					"value": "te-IN"
				},
				{
					"name": "Th TH",
					"value": "th-TH"
				},
				{
					"name": "Tl PH",
					"value": "tl-PH"
				},
				{
					"name": "Tn ZA",
					"value": "tn-ZA"
				},
				{
					"name": "Tr TR",
					"value": "tr-TR"
				},
				{
					"name": "Uk UA",
					"value": "uk-UA"
				},
				{
					"name": "Ur PK",
					"value": "ur-PK"
				},
				{
					"name": "Uz UZ",
					"value": "uz-UZ"
				},
				{
					"name": "Vi VN",
					"value": "vi-VN"
				},
				{
					"name": "Zh CN",
					"value": "zh-CN"
				},
				{
					"name": "Zh HK",
					"value": "zh-HK"
				},
				{
					"name": "Zh MO",
					"value": "zh-MO"
				},
				{
					"name": "Zh SG",
					"value": "zh-SG"
				},
				{
					"name": "Zh TW",
					"value": "zh-TW"
				},
				{
					"name": "Zu ZA",
					"value": "zu-ZA"
				}
			],
			"routing": {
				"send": {
					"property": "culture",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Date Time"
					],
					"operation": [
						"Date Time Info"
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
			"description": "Source date and time",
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
						"Date Time"
					],
					"operation": [
						"Date Time Info"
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
						"Date Time"
					],
					"operation": [
						"Date Time Info"
					]
				}
			}
		},
		{
			"displayName": "POST /FormatDateTime",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Date Time"
					],
					"operation": [
						"Format Date Time"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Culture",
			"name": "culture",
			"type": "options",
			"default": "en-US",
			"description": "Language culture",
			"options": [
				{
					"name": "En US",
					"value": "en-US"
				},
				{
					"name": "Af ZA",
					"value": "af-ZA"
				},
				{
					"name": "Ar AE",
					"value": "ar-AE"
				},
				{
					"name": "Ar BH",
					"value": "ar-BH"
				},
				{
					"name": "Ar DZ",
					"value": "ar-DZ"
				},
				{
					"name": "Ar EG",
					"value": "ar-EG"
				},
				{
					"name": "Ar IQ",
					"value": "ar-IQ"
				},
				{
					"name": "Ar JO",
					"value": "ar-JO"
				},
				{
					"name": "Ar KW",
					"value": "ar-KW"
				},
				{
					"name": "Ar LB",
					"value": "ar-LB"
				},
				{
					"name": "Ar LY",
					"value": "ar-LY"
				},
				{
					"name": "Ar MA",
					"value": "ar-MA"
				},
				{
					"name": "Ar OM",
					"value": "ar-OM"
				},
				{
					"name": "Ar QA",
					"value": "ar-QA"
				},
				{
					"name": "Ar SA",
					"value": "ar-SA"
				},
				{
					"name": "Ar SY",
					"value": "ar-SY"
				},
				{
					"name": "Ar TN",
					"value": "ar-TN"
				},
				{
					"name": "Ar YE",
					"value": "ar-YE"
				},
				{
					"name": "Az AZ",
					"value": "az-AZ"
				},
				{
					"name": "Be BY",
					"value": "be-BY"
				},
				{
					"name": "Bg BG",
					"value": "bg-BG"
				},
				{
					"name": "Bs BA",
					"value": "bs-BA"
				},
				{
					"name": "Ca ES",
					"value": "ca-ES"
				},
				{
					"name": "Cs CZ",
					"value": "cs-CZ"
				},
				{
					"name": "Cy GB",
					"value": "cy-GB"
				},
				{
					"name": "Da DK",
					"value": "da-DK"
				},
				{
					"name": "De AT",
					"value": "de-AT"
				},
				{
					"name": "De CH",
					"value": "de-CH"
				},
				{
					"name": "De DE",
					"value": "de-DE"
				},
				{
					"name": "De LI",
					"value": "de-LI"
				},
				{
					"name": "De LU",
					"value": "de-LU"
				},
				{
					"name": "El GR",
					"value": "el-GR"
				},
				{
					"name": "En AU",
					"value": "en-AU"
				},
				{
					"name": "En BZ",
					"value": "en-BZ"
				},
				{
					"name": "En CA",
					"value": "en-CA"
				},
				{
					"name": "En CB",
					"value": "en-CB"
				},
				{
					"name": "En GB",
					"value": "en-GB"
				},
				{
					"name": "En IE",
					"value": "en-IE"
				},
				{
					"name": "En JM",
					"value": "en-JM"
				},
				{
					"name": "En NZ",
					"value": "en-NZ"
				},
				{
					"name": "En PH",
					"value": "en-PH"
				},
				{
					"name": "En TT",
					"value": "en-TT"
				},
				{
					"name": "En ZA",
					"value": "en-ZA"
				},
				{
					"name": "En ZW",
					"value": "en-ZW"
				},
				{
					"name": "Es AR",
					"value": "es-AR"
				},
				{
					"name": "Es BO",
					"value": "es-BO"
				},
				{
					"name": "Es CL",
					"value": "es-CL"
				},
				{
					"name": "Es CO",
					"value": "es-CO"
				},
				{
					"name": "Es CR",
					"value": "es-CR"
				},
				{
					"name": "Es DO",
					"value": "es-DO"
				},
				{
					"name": "Es EC",
					"value": "es-EC"
				},
				{
					"name": "Es ES",
					"value": "es-ES"
				},
				{
					"name": "Es GT",
					"value": "es-GT"
				},
				{
					"name": "Es HN",
					"value": "es-HN"
				},
				{
					"name": "Es MX",
					"value": "es-MX"
				},
				{
					"name": "Es NI",
					"value": "es-NI"
				},
				{
					"name": "Es PA",
					"value": "es-PA"
				},
				{
					"name": "Es PE",
					"value": "es-PE"
				},
				{
					"name": "Es PR",
					"value": "es-PR"
				},
				{
					"name": "Es PY",
					"value": "es-PY"
				},
				{
					"name": "Es SV",
					"value": "es-SV"
				},
				{
					"name": "Es UY",
					"value": "es-UY"
				},
				{
					"name": "Es VE",
					"value": "es-VE"
				},
				{
					"name": "Et EE",
					"value": "et-EE"
				},
				{
					"name": "Eu ES",
					"value": "eu-ES"
				},
				{
					"name": "Fa IR",
					"value": "fa-IR"
				},
				{
					"name": "Fi FI",
					"value": "fi-FI"
				},
				{
					"name": "Fo FO",
					"value": "fo-FO"
				},
				{
					"name": "Fr BE",
					"value": "fr-BE"
				},
				{
					"name": "Fr CA",
					"value": "fr-CA"
				},
				{
					"name": "Fr CH",
					"value": "fr-CH"
				},
				{
					"name": "Fr FR",
					"value": "fr-FR"
				},
				{
					"name": "Fr LU",
					"value": "fr-LU"
				},
				{
					"name": "Fr MC",
					"value": "fr-MC"
				},
				{
					"name": "Gl ES",
					"value": "gl-ES"
				},
				{
					"name": "Gu IN",
					"value": "gu-IN"
				},
				{
					"name": "He IL",
					"value": "he-IL"
				},
				{
					"name": "Hi IN",
					"value": "hi-IN"
				},
				{
					"name": "Hr BA",
					"value": "hr-BA"
				},
				{
					"name": "Hr HR",
					"value": "hr-HR"
				},
				{
					"name": "Hu HU",
					"value": "hu-HU"
				},
				{
					"name": "Hy AM",
					"value": "hy-AM"
				},
				{
					"name": "ID ID",
					"value": "id-ID"
				},
				{
					"name": "Is IS",
					"value": "is-IS"
				},
				{
					"name": "It CH",
					"value": "it-CH"
				},
				{
					"name": "It IT",
					"value": "it-IT"
				},
				{
					"name": "Ja JP",
					"value": "ja-JP"
				},
				{
					"name": "Ka GE",
					"value": "ka-GE"
				},
				{
					"name": "Kk KZ",
					"value": "kk-KZ"
				},
				{
					"name": "Kn IN",
					"value": "kn-IN"
				},
				{
					"name": "Ko KR",
					"value": "ko-KR"
				},
				{
					"name": "Ky KG",
					"value": "ky-KG"
				},
				{
					"name": "Lt LT",
					"value": "lt-LT"
				},
				{
					"name": "Lv LV",
					"value": "lv-LV"
				},
				{
					"name": "Mi NZ",
					"value": "mi-NZ"
				},
				{
					"name": "Mn MN",
					"value": "mn-MN"
				},
				{
					"name": "Mr IN",
					"value": "mr-IN"
				},
				{
					"name": "Ms BN",
					"value": "ms-BN"
				},
				{
					"name": "Ms MY",
					"value": "ms-MY"
				},
				{
					"name": "Mt MT",
					"value": "mt-MT"
				},
				{
					"name": "Nl BE",
					"value": "nl-BE"
				},
				{
					"name": "Nl NL",
					"value": "nl-NL"
				},
				{
					"name": "Nn NO",
					"value": "nn-NO"
				},
				{
					"name": "Ns ZA",
					"value": "ns-ZA"
				},
				{
					"name": "Pa IN",
					"value": "pa-IN"
				},
				{
					"name": "Pl PL",
					"value": "pl-PL"
				},
				{
					"name": "Ps AR",
					"value": "ps-AR"
				},
				{
					"name": "Pt BR",
					"value": "pt-BR"
				},
				{
					"name": "Pt PT",
					"value": "pt-PT"
				},
				{
					"name": "Ro RO",
					"value": "ro-RO"
				},
				{
					"name": "Ru RU",
					"value": "ru-RU"
				},
				{
					"name": "Sa IN",
					"value": "sa-IN"
				},
				{
					"name": "Sk SK",
					"value": "sk-SK"
				},
				{
					"name": "Sl SI",
					"value": "sl-SI"
				},
				{
					"name": "Sq AL",
					"value": "sq-AL"
				},
				{
					"name": "Sr BA",
					"value": "sr-BA"
				},
				{
					"name": "Sr SP",
					"value": "sr-SP"
				},
				{
					"name": "Sv FI",
					"value": "sv-FI"
				},
				{
					"name": "Sv SE",
					"value": "sv-SE"
				},
				{
					"name": "Sw KE",
					"value": "sw-KE"
				},
				{
					"name": "Ta IN",
					"value": "ta-IN"
				},
				{
					"name": "Te IN",
					"value": "te-IN"
				},
				{
					"name": "Th TH",
					"value": "th-TH"
				},
				{
					"name": "Tl PH",
					"value": "tl-PH"
				},
				{
					"name": "Tn ZA",
					"value": "tn-ZA"
				},
				{
					"name": "Tr TR",
					"value": "tr-TR"
				},
				{
					"name": "Uk UA",
					"value": "uk-UA"
				},
				{
					"name": "Ur PK",
					"value": "ur-PK"
				},
				{
					"name": "Uz UZ",
					"value": "uz-UZ"
				},
				{
					"name": "Vi VN",
					"value": "vi-VN"
				},
				{
					"name": "Zh CN",
					"value": "zh-CN"
				},
				{
					"name": "Zh HK",
					"value": "zh-HK"
				},
				{
					"name": "Zh MO",
					"value": "zh-MO"
				},
				{
					"name": "Zh SG",
					"value": "zh-SG"
				},
				{
					"name": "Zh TW",
					"value": "zh-TW"
				},
				{
					"name": "Zu ZA",
					"value": "zu-ZA"
				}
			],
			"routing": {
				"send": {
					"property": "culture",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Date Time"
					],
					"operation": [
						"Format Date Time"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Format",
			"name": "format",
			"type": "string",
			"default": "",
			"description": "Output format",
			"routing": {
				"send": {
					"property": "format",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Date Time"
					],
					"operation": [
						"Format Date Time"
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
			"description": "Source date and time",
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
						"Date Time"
					],
					"operation": [
						"Format Date Time"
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
						"Date Time"
					],
					"operation": [
						"Format Date Time"
					]
				}
			}
		},
		{
			"displayName": "POST /WorldTime",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Date Time"
					],
					"operation": [
						"World Time"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"type": "string",
			"default": "",
			"description": "Display format (defaults to 'yyyy-MM-dd HH:mm:ss')",
			"routing": {
				"send": {
					"property": "format",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Date Time"
					],
					"operation": [
						"World Time"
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
			"description": "Source date and time",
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
						"Date Time"
					],
					"operation": [
						"World Time"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source",
			"name": "source",
			"type": "options",
			"default": "GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London",
			"options": [
				{
					"name": "GMT Standard Time GMT Greenwich Mean Time Dublin Edinburgh Lisbon London",
					"value": "GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London"
				},
				{
					"name": "Greenwich Standard Time GMT Monrovia Reykjavik",
					"value": "Greenwich Standard Time - (GMT) Monrovia, Reykjavik"
				},
				{
					"name": "W Europe Standard Time GMT 01 00 Amsterdam Berlin Bern Rome Stockholm Vienna",
					"value": "W. Europe Standard Time - (GMT+01:00) Amsterdam, Berlin, Bern, Rome, Stockholm, Vienna"
				},
				{
					"name": "Central Europe Standard Time GMT 01 00 Belgrade Bratislava Budapest Ljubljana Prague",
					"value": "Central Europe Standard Time - (GMT+01:00) Belgrade, Bratislava, Budapest, Ljubljana, Prague"
				},
				{
					"name": "Central European Standard Time GMT 01 00 Sarajevo Skopje Warsaw Zagreb",
					"value": "Central European Standard Time - (GMT+01:00) Sarajevo, Skopje, Warsaw, Zagreb"
				},
				{
					"name": "W Central Africa Standard Time GMT 01 00 West Central Africa",
					"value": "W. Central Africa Standard Time - (GMT+01:00) West Central Africa"
				},
				{
					"name": "GTB Standard Time GMT 02 00 Athens Bucharest Istanbul",
					"value": "GTB Standard Time - (GMT+02:00) Athens, Bucharest, Istanbul"
				},
				{
					"name": "Middle East Standard Time GMT 02 00 Beirut",
					"value": "Middle East Standard Time - (GMT+02:00) Beirut"
				},
				{
					"name": "Egypt Standard Time GMT 02 00 Cairo",
					"value": "Egypt Standard Time - (GMT+02:00) Cairo"
				},
				{
					"name": "South Africa Standard Time GMT 02 00 Harare Pretoria",
					"value": "South Africa Standard Time - (GMT+02:00) Harare, Pretoria"
				},
				{
					"name": "FLE Standard Time GMT 02 00 Helsinki Kyiv Riga Sofia Tallinn Vilnius",
					"value": "FLE Standard Time - (GMT+02:00) Helsinki, Kyiv, Riga, Sofia, Tallinn, Vilnius"
				},
				{
					"name": "Israel Standard Time GMT 02 00 Jerusalem",
					"value": "Israel Standard Time - (GMT+02:00) Jerusalem"
				},
				{
					"name": "E Europe Standard Time GMT 02 00 Minsk",
					"value": "E. Europe Standard Time - (GMT+02:00) Minsk"
				},
				{
					"name": "Namibia Standard Time GMT 02 00 Windhoek",
					"value": "Namibia Standard Time - (GMT+02:00) Windhoek"
				},
				{
					"name": "Arabic Standard Time GMT 03 00 Baghdad",
					"value": "Arabic Standard Time - (GMT+03:00) Baghdad"
				},
				{
					"name": "Arab Standard Time GMT 03 00 Kuwait Riyadh",
					"value": "Arab Standard Time - (GMT+03:00) Kuwait, Riyadh"
				},
				{
					"name": "Russian Standard Time GMT 03 00 Moscow St Petersburg Volgograd",
					"value": "Russian Standard Time - (GMT+03:00) Moscow, St. Petersburg, Volgograd"
				},
				{
					"name": "E Africa Standard Time GMT 03 00 Nairobi",
					"value": "E. Africa Standard Time - (GMT+03:00) Nairobi"
				},
				{
					"name": "Georgian Standard Time GMT 03 00 Tbilisi",
					"value": "Georgian Standard Time - (GMT+03:00) Tbilisi"
				},
				{
					"name": "Iran Standard Time GMT 03 30 Tehran",
					"value": "Iran Standard Time - (GMT+03:30) Tehran"
				},
				{
					"name": "Arabian Standard Time GMT 04 00 Abu Dhabi Muscat",
					"value": "Arabian Standard Time - (GMT+04:00) Abu Dhabi, Muscat"
				},
				{
					"name": "Azerbaijan Standard Time GMT 04 00 Baku",
					"value": "Azerbaijan Standard Time - (GMT+04:00) Baku"
				},
				{
					"name": "Mauritius Standard Time GMT 04 00 Port Louis",
					"value": "Mauritius Standard Time - (GMT+04:00) Port Louis"
				},
				{
					"name": "Caucasus Standard Time GMT 04 00 Yerevan",
					"value": "Caucasus Standard Time - (GMT+04:00) Yerevan"
				},
				{
					"name": "Afghanistan Standard Time GMT 04 30 Kabul",
					"value": "Afghanistan Standard Time - (GMT+04:30) Kabul"
				},
				{
					"name": "Ekaterinburg Standard Time GMT 05 00 Ekaterinburg",
					"value": "Ekaterinburg Standard Time - (GMT+05:00) Ekaterinburg"
				},
				{
					"name": "Pakistan Standard Time GMT 05 00 Islamabad Karachi",
					"value": "Pakistan Standard Time - (GMT+05:00) Islamabad, Karachi"
				},
				{
					"name": "West Asia Standard Time GMT 05 00 Tashkent",
					"value": "West Asia Standard Time - (GMT+05:00) Tashkent"
				},
				{
					"name": "India Standard Time GMT 05 30 Chennai Kolkata Mumbai New Delhi",
					"value": "India Standard Time - (GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi"
				},
				{
					"name": "Sri Lanka Standard Time GMT 05 30 Sri Jayawardenepura",
					"value": "Sri Lanka Standard Time - (GMT+05:30) Sri Jayawardenepura"
				},
				{
					"name": "Nepal Standard Time GMT 05 45 Kathmandu",
					"value": "Nepal Standard Time - (GMT+05:45) Kathmandu"
				},
				{
					"name": "N Central Asia Standard Time GMT 06 00 Almaty Novosibirsk",
					"value": "N. Central Asia Standard Time - (GMT+06:00) Almaty, Novosibirsk"
				},
				{
					"name": "Central Asia Standard Time GMT 06 00 Astana Dhaka",
					"value": "Central Asia Standard Time - (GMT+06:00) Astana, Dhaka"
				},
				{
					"name": "Myanmar Standard Time GMT 06 30 Yangon Rangoon",
					"value": "Myanmar Standard Time - (GMT+06:30) Yangon (Rangoon)"
				},
				{
					"name": "SE Asia Standard Time GMT 07 00 Bangkok Hanoi Jakarta",
					"value": "SE Asia Standard Time - (GMT+07:00) Bangkok, Hanoi, Jakarta"
				},
				{
					"name": "North Asia Standard Time GMT 07 00 Krasnoyarsk",
					"value": "North Asia Standard Time - (GMT+07:00) Krasnoyarsk"
				},
				{
					"name": "China Standard Time GMT 08 00 Beijing Chongqing Hong Kong Urumqi",
					"value": "China Standard Time - (GMT+08:00) Beijing, Chongqing, Hong Kong, Urumqi"
				},
				{
					"name": "North Asia East Standard Time GMT 08 00 Irkutsk Ulaan Bataar",
					"value": "North Asia East Standard Time - (GMT+08:00) Irkutsk, Ulaan Bataar"
				},
				{
					"name": "Singapore Standard Time GMT 08 00 Kuala Lumpur Singapore",
					"value": "Singapore Standard Time - (GMT+08:00) Kuala Lumpur, Singapore"
				},
				{
					"name": "W Australia Standard Time GMT 08 00 Perth",
					"value": "W. Australia Standard Time - (GMT+08:00) Perth"
				},
				{
					"name": "Taipei Standard Time GMT 08 00 Taipei",
					"value": "Taipei Standard Time - (GMT+08:00) Taipei"
				},
				{
					"name": "Tokyo Standard Time GMT 09 00 Osaka Sapporo Tokyo",
					"value": "Tokyo Standard Time - (GMT+09:00) Osaka, Sapporo, Tokyo"
				},
				{
					"name": "Korea Standard Time GMT 09 00 Seoul",
					"value": "Korea Standard Time - (GMT+09:00) Seoul"
				},
				{
					"name": "Yakutsk Standard Time GMT 09 00 Yakutsk",
					"value": "Yakutsk Standard Time - (GMT+09:00) Yakutsk"
				},
				{
					"name": "Cen Australia Standard Time GMT 09 30 Adelaide",
					"value": "Cen. Australia Standard Time - (GMT+09:30) Adelaide"
				},
				{
					"name": "AUS Central Standard Time GMT 09 30 Darwin",
					"value": "AUS Central Standard Time - (GMT+09:30) Darwin"
				},
				{
					"name": "E Australia Standard Time GMT 10 00 Brisbane",
					"value": "E. Australia Standard Time - (GMT+10:00) Brisbane"
				},
				{
					"name": "AUS Eastern Standard Time GMT 10 00 Canberra Melbourne Sydney",
					"value": "AUS Eastern Standard Time - (GMT+10:00) Canberra, Melbourne, Sydney"
				},
				{
					"name": "West Pacific Standard Time GMT 10 00 Guam Port Moresby",
					"value": "West Pacific Standard Time - (GMT+10:00) Guam, Port Moresby"
				},
				{
					"name": "Tasmania Standard Time GMT 10 00 Hobart",
					"value": "Tasmania Standard Time - (GMT+10:00) Hobart"
				},
				{
					"name": "Vladivostok Standard Time GMT 10 00 Vladivostok",
					"value": "Vladivostok Standard Time - (GMT+10:00) Vladivostok"
				},
				{
					"name": "Central Pacific Standard Time GMT 11 00 Magadan Solomon Is New Caledonia",
					"value": "Central Pacific Standard Time - (GMT+11:00) Magadan, Solomon Is., New Caledonia"
				},
				{
					"name": "New Zealand Standard Time GMT 12 00 Auckland Wellington",
					"value": "New Zealand Standard Time - (GMT+12:00) Auckland, Wellington"
				},
				{
					"name": "Fiji Standard Time GMT 12 00 Fiji Kamchatka Marshall Is",
					"value": "Fiji Standard Time - (GMT+12:00) Fiji, Kamchatka, Marshall Is."
				},
				{
					"name": "Tonga Standard Time GMT 13 00 Nukualofa",
					"value": "Tonga Standard Time - (GMT+13:00) Nuku'alofa"
				},
				{
					"name": "Azores Standard Time GMT 01 00 Azores",
					"value": "Azores Standard Time - (GMT-01:00) Azores"
				},
				{
					"name": "Cape Verde Standard Time GMT 01 00 Cape Verde Is",
					"value": "Cape Verde Standard Time - (GMT-01:00) Cape Verde Is."
				},
				{
					"name": "Mid Atlantic Standard Time GMT 02 00 Mid Atlantic",
					"value": "Mid-Atlantic Standard Time - (GMT-02:00) Mid-Atlantic"
				},
				{
					"name": "E South America Standard Time GMT 03 00 Brasilia",
					"value": "E. South America Standard Time - (GMT-03:00) Brasilia"
				},
				{
					"name": "Argentina Standard Time GMT 03 00 Buenos Aires",
					"value": "Argentina Standard Time - (GMT-03:00) Buenos Aires"
				},
				{
					"name": "SA Eastern Standard Time GMT 03 00 Georgetown",
					"value": "SA Eastern Standard Time - (GMT-03:00) Georgetown"
				},
				{
					"name": "Greenland Standard Time GMT 03 00 Greenland",
					"value": "Greenland Standard Time - (GMT-03:00) Greenland"
				},
				{
					"name": "Montevideo Standard Time GMT 03 00 Montevideo",
					"value": "Montevideo Standard Time - (GMT-03:00) Montevideo"
				},
				{
					"name": "Newfoundland Standard Time GMT 03 30 Newfoundland",
					"value": "Newfoundland Standard Time - (GMT-03:30) Newfoundland"
				},
				{
					"name": "Atlantic Standard Time GMT 04 00 Atlantic Time Canada",
					"value": "Atlantic Standard Time - (GMT-04:00) Atlantic Time (Canada)"
				},
				{
					"name": "SA Western Standard Time GMT 04 00 La Paz",
					"value": "SA Western Standard Time - (GMT-04:00) La Paz"
				},
				{
					"name": "Central Brazilian Standard Time GMT 04 00 Manaus",
					"value": "Central Brazilian Standard Time - (GMT-04:00) Manaus"
				},
				{
					"name": "Pacific SA Standard Time GMT 04 00 Santiago",
					"value": "Pacific SA Standard Time - (GMT-04:00) Santiago"
				},
				{
					"name": "Venezuela Standard Time GMT 04 30 Caracas",
					"value": "Venezuela Standard Time - (GMT-04:30) Caracas"
				},
				{
					"name": "SA Pacific Standard Time GMT 05 00 Bogota Lima Quito Rio Branco",
					"value": "SA Pacific Standard Time - (GMT-05:00) Bogota, Lima, Quito, Rio Branco"
				},
				{
					"name": "Eastern Standard Time GMT 05 00 Eastern Time US Canada",
					"value": "Eastern Standard Time - (GMT-05:00) Eastern Time (US & Canada)"
				},
				{
					"name": "US Eastern Standard Time GMT 05 00 Indiana East",
					"value": "US Eastern Standard Time - (GMT-05:00) Indiana (East)"
				},
				{
					"name": "Central America Standard Time GMT 06 00 Central America",
					"value": "Central America Standard Time - (GMT-06:00) Central America"
				},
				{
					"name": "Central Standard Time GMT 06 00 Central Time US Canada",
					"value": "Central Standard Time - (GMT-06:00) Central Time (US & Canada)"
				},
				{
					"name": "Central Standard Time Mexico GMT 06 00 Guadalajara Mexico City Monterrey",
					"value": "Central Standard Time (Mexico) - (GMT-06:00) Guadalajara, Mexico City, Monterrey"
				},
				{
					"name": "Canada Central Standard Time GMT 06 00 Saskatchewan",
					"value": "Canada Central Standard Time - (GMT-06:00) Saskatchewan"
				},
				{
					"name": "US Mountain Standard Time GMT 07 00 Arizona",
					"value": "US Mountain Standard Time - (GMT-07:00) Arizona"
				},
				{
					"name": "Mountain Standard Time Mexico GMT 07 00 Chihuahua La Paz Mazatlan",
					"value": "Mountain Standard Time (Mexico) - (GMT-07:00) Chihuahua, La Paz, Mazatlan"
				},
				{
					"name": "Mountain Standard Time GMT 07 00 Mountain Time US Canada",
					"value": "Mountain Standard Time - (GMT-07:00) Mountain Time (US & Canada)"
				},
				{
					"name": "Pacific Standard Time GMT 08 00 Pacific Time US Canada",
					"value": "Pacific Standard Time - (GMT-08:00) Pacific Time (US & Canada)"
				},
				{
					"name": "Pacific Standard Time Mexico GMT 08 00 Tijuana Baja California",
					"value": "Pacific Standard Time (Mexico) - (GMT-08:00) Tijuana, Baja California"
				},
				{
					"name": "Alaskan Standard Time GMT 09 00 Alaska",
					"value": "Alaskan Standard Time - (GMT-09:00) Alaska"
				},
				{
					"name": "Hawaiian Standard Time GMT 10 00 Hawaii",
					"value": "Hawaiian Standard Time - (GMT-10:00) Hawaii"
				},
				{
					"name": "Samoa Standard Time GMT 11 00 Midway Island Samoa",
					"value": "Samoa Standard Time - (GMT-11:00) Midway Island, Samoa"
				},
				{
					"name": "Dateline Standard Time GMT 12 00 International Date Line West",
					"value": "Dateline Standard Time - (GMT-12:00) International Date Line West"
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
						"Date Time"
					],
					"operation": [
						"World Time"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target",
			"name": "target",
			"type": "options",
			"default": "GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London",
			"options": [
				{
					"name": "GMT Standard Time GMT Greenwich Mean Time Dublin Edinburgh Lisbon London",
					"value": "GMT Standard Time - (GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London"
				},
				{
					"name": "Greenwich Standard Time GMT Monrovia Reykjavik",
					"value": "Greenwich Standard Time - (GMT) Monrovia, Reykjavik"
				},
				{
					"name": "W Europe Standard Time GMT 01 00 Amsterdam Berlin Bern Rome Stockholm Vienna",
					"value": "W. Europe Standard Time - (GMT+01:00) Amsterdam, Berlin, Bern, Rome, Stockholm, Vienna"
				},
				{
					"name": "Central Europe Standard Time GMT 01 00 Belgrade Bratislava Budapest Ljubljana Prague",
					"value": "Central Europe Standard Time - (GMT+01:00) Belgrade, Bratislava, Budapest, Ljubljana, Prague"
				},
				{
					"name": "Central European Standard Time GMT 01 00 Sarajevo Skopje Warsaw Zagreb",
					"value": "Central European Standard Time - (GMT+01:00) Sarajevo, Skopje, Warsaw, Zagreb"
				},
				{
					"name": "W Central Africa Standard Time GMT 01 00 West Central Africa",
					"value": "W. Central Africa Standard Time - (GMT+01:00) West Central Africa"
				},
				{
					"name": "GTB Standard Time GMT 02 00 Athens Bucharest Istanbul",
					"value": "GTB Standard Time - (GMT+02:00) Athens, Bucharest, Istanbul"
				},
				{
					"name": "Middle East Standard Time GMT 02 00 Beirut",
					"value": "Middle East Standard Time - (GMT+02:00) Beirut"
				},
				{
					"name": "Egypt Standard Time GMT 02 00 Cairo",
					"value": "Egypt Standard Time - (GMT+02:00) Cairo"
				},
				{
					"name": "South Africa Standard Time GMT 02 00 Harare Pretoria",
					"value": "South Africa Standard Time - (GMT+02:00) Harare, Pretoria"
				},
				{
					"name": "FLE Standard Time GMT 02 00 Helsinki Kyiv Riga Sofia Tallinn Vilnius",
					"value": "FLE Standard Time - (GMT+02:00) Helsinki, Kyiv, Riga, Sofia, Tallinn, Vilnius"
				},
				{
					"name": "Israel Standard Time GMT 02 00 Jerusalem",
					"value": "Israel Standard Time - (GMT+02:00) Jerusalem"
				},
				{
					"name": "E Europe Standard Time GMT 02 00 Minsk",
					"value": "E. Europe Standard Time - (GMT+02:00) Minsk"
				},
				{
					"name": "Namibia Standard Time GMT 02 00 Windhoek",
					"value": "Namibia Standard Time - (GMT+02:00) Windhoek"
				},
				{
					"name": "Arabic Standard Time GMT 03 00 Baghdad",
					"value": "Arabic Standard Time - (GMT+03:00) Baghdad"
				},
				{
					"name": "Arab Standard Time GMT 03 00 Kuwait Riyadh",
					"value": "Arab Standard Time - (GMT+03:00) Kuwait, Riyadh"
				},
				{
					"name": "Russian Standard Time GMT 03 00 Moscow St Petersburg Volgograd",
					"value": "Russian Standard Time - (GMT+03:00) Moscow, St. Petersburg, Volgograd"
				},
				{
					"name": "E Africa Standard Time GMT 03 00 Nairobi",
					"value": "E. Africa Standard Time - (GMT+03:00) Nairobi"
				},
				{
					"name": "Georgian Standard Time GMT 03 00 Tbilisi",
					"value": "Georgian Standard Time - (GMT+03:00) Tbilisi"
				},
				{
					"name": "Iran Standard Time GMT 03 30 Tehran",
					"value": "Iran Standard Time - (GMT+03:30) Tehran"
				},
				{
					"name": "Arabian Standard Time GMT 04 00 Abu Dhabi Muscat",
					"value": "Arabian Standard Time - (GMT+04:00) Abu Dhabi, Muscat"
				},
				{
					"name": "Azerbaijan Standard Time GMT 04 00 Baku",
					"value": "Azerbaijan Standard Time - (GMT+04:00) Baku"
				},
				{
					"name": "Mauritius Standard Time GMT 04 00 Port Louis",
					"value": "Mauritius Standard Time - (GMT+04:00) Port Louis"
				},
				{
					"name": "Caucasus Standard Time GMT 04 00 Yerevan",
					"value": "Caucasus Standard Time - (GMT+04:00) Yerevan"
				},
				{
					"name": "Afghanistan Standard Time GMT 04 30 Kabul",
					"value": "Afghanistan Standard Time - (GMT+04:30) Kabul"
				},
				{
					"name": "Ekaterinburg Standard Time GMT 05 00 Ekaterinburg",
					"value": "Ekaterinburg Standard Time - (GMT+05:00) Ekaterinburg"
				},
				{
					"name": "Pakistan Standard Time GMT 05 00 Islamabad Karachi",
					"value": "Pakistan Standard Time - (GMT+05:00) Islamabad, Karachi"
				},
				{
					"name": "West Asia Standard Time GMT 05 00 Tashkent",
					"value": "West Asia Standard Time - (GMT+05:00) Tashkent"
				},
				{
					"name": "India Standard Time GMT 05 30 Chennai Kolkata Mumbai New Delhi",
					"value": "India Standard Time - (GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi"
				},
				{
					"name": "Sri Lanka Standard Time GMT 05 30 Sri Jayawardenepura",
					"value": "Sri Lanka Standard Time - (GMT+05:30) Sri Jayawardenepura"
				},
				{
					"name": "Nepal Standard Time GMT 05 45 Kathmandu",
					"value": "Nepal Standard Time - (GMT+05:45) Kathmandu"
				},
				{
					"name": "N Central Asia Standard Time GMT 06 00 Almaty Novosibirsk",
					"value": "N. Central Asia Standard Time - (GMT+06:00) Almaty, Novosibirsk"
				},
				{
					"name": "Central Asia Standard Time GMT 06 00 Astana Dhaka",
					"value": "Central Asia Standard Time - (GMT+06:00) Astana, Dhaka"
				},
				{
					"name": "Myanmar Standard Time GMT 06 30 Yangon Rangoon",
					"value": "Myanmar Standard Time - (GMT+06:30) Yangon (Rangoon)"
				},
				{
					"name": "SE Asia Standard Time GMT 07 00 Bangkok Hanoi Jakarta",
					"value": "SE Asia Standard Time - (GMT+07:00) Bangkok, Hanoi, Jakarta"
				},
				{
					"name": "North Asia Standard Time GMT 07 00 Krasnoyarsk",
					"value": "North Asia Standard Time - (GMT+07:00) Krasnoyarsk"
				},
				{
					"name": "China Standard Time GMT 08 00 Beijing Chongqing Hong Kong Urumqi",
					"value": "China Standard Time - (GMT+08:00) Beijing, Chongqing, Hong Kong, Urumqi"
				},
				{
					"name": "North Asia East Standard Time GMT 08 00 Irkutsk Ulaan Bataar",
					"value": "North Asia East Standard Time - (GMT+08:00) Irkutsk, Ulaan Bataar"
				},
				{
					"name": "Singapore Standard Time GMT 08 00 Kuala Lumpur Singapore",
					"value": "Singapore Standard Time - (GMT+08:00) Kuala Lumpur, Singapore"
				},
				{
					"name": "W Australia Standard Time GMT 08 00 Perth",
					"value": "W. Australia Standard Time - (GMT+08:00) Perth"
				},
				{
					"name": "Taipei Standard Time GMT 08 00 Taipei",
					"value": "Taipei Standard Time - (GMT+08:00) Taipei"
				},
				{
					"name": "Tokyo Standard Time GMT 09 00 Osaka Sapporo Tokyo",
					"value": "Tokyo Standard Time - (GMT+09:00) Osaka, Sapporo, Tokyo"
				},
				{
					"name": "Korea Standard Time GMT 09 00 Seoul",
					"value": "Korea Standard Time - (GMT+09:00) Seoul"
				},
				{
					"name": "Yakutsk Standard Time GMT 09 00 Yakutsk",
					"value": "Yakutsk Standard Time - (GMT+09:00) Yakutsk"
				},
				{
					"name": "Cen Australia Standard Time GMT 09 30 Adelaide",
					"value": "Cen. Australia Standard Time - (GMT+09:30) Adelaide"
				},
				{
					"name": "AUS Central Standard Time GMT 09 30 Darwin",
					"value": "AUS Central Standard Time - (GMT+09:30) Darwin"
				},
				{
					"name": "E Australia Standard Time GMT 10 00 Brisbane",
					"value": "E. Australia Standard Time - (GMT+10:00) Brisbane"
				},
				{
					"name": "AUS Eastern Standard Time GMT 10 00 Canberra Melbourne Sydney",
					"value": "AUS Eastern Standard Time - (GMT+10:00) Canberra, Melbourne, Sydney"
				},
				{
					"name": "West Pacific Standard Time GMT 10 00 Guam Port Moresby",
					"value": "West Pacific Standard Time - (GMT+10:00) Guam, Port Moresby"
				},
				{
					"name": "Tasmania Standard Time GMT 10 00 Hobart",
					"value": "Tasmania Standard Time - (GMT+10:00) Hobart"
				},
				{
					"name": "Vladivostok Standard Time GMT 10 00 Vladivostok",
					"value": "Vladivostok Standard Time - (GMT+10:00) Vladivostok"
				},
				{
					"name": "Central Pacific Standard Time GMT 11 00 Magadan Solomon Is New Caledonia",
					"value": "Central Pacific Standard Time - (GMT+11:00) Magadan, Solomon Is., New Caledonia"
				},
				{
					"name": "New Zealand Standard Time GMT 12 00 Auckland Wellington",
					"value": "New Zealand Standard Time - (GMT+12:00) Auckland, Wellington"
				},
				{
					"name": "Fiji Standard Time GMT 12 00 Fiji Kamchatka Marshall Is",
					"value": "Fiji Standard Time - (GMT+12:00) Fiji, Kamchatka, Marshall Is."
				},
				{
					"name": "Tonga Standard Time GMT 13 00 Nukualofa",
					"value": "Tonga Standard Time - (GMT+13:00) Nuku'alofa"
				},
				{
					"name": "Azores Standard Time GMT 01 00 Azores",
					"value": "Azores Standard Time - (GMT-01:00) Azores"
				},
				{
					"name": "Cape Verde Standard Time GMT 01 00 Cape Verde Is",
					"value": "Cape Verde Standard Time - (GMT-01:00) Cape Verde Is."
				},
				{
					"name": "Mid Atlantic Standard Time GMT 02 00 Mid Atlantic",
					"value": "Mid-Atlantic Standard Time - (GMT-02:00) Mid-Atlantic"
				},
				{
					"name": "E South America Standard Time GMT 03 00 Brasilia",
					"value": "E. South America Standard Time - (GMT-03:00) Brasilia"
				},
				{
					"name": "Argentina Standard Time GMT 03 00 Buenos Aires",
					"value": "Argentina Standard Time - (GMT-03:00) Buenos Aires"
				},
				{
					"name": "SA Eastern Standard Time GMT 03 00 Georgetown",
					"value": "SA Eastern Standard Time - (GMT-03:00) Georgetown"
				},
				{
					"name": "Greenland Standard Time GMT 03 00 Greenland",
					"value": "Greenland Standard Time - (GMT-03:00) Greenland"
				},
				{
					"name": "Montevideo Standard Time GMT 03 00 Montevideo",
					"value": "Montevideo Standard Time - (GMT-03:00) Montevideo"
				},
				{
					"name": "Newfoundland Standard Time GMT 03 30 Newfoundland",
					"value": "Newfoundland Standard Time - (GMT-03:30) Newfoundland"
				},
				{
					"name": "Atlantic Standard Time GMT 04 00 Atlantic Time Canada",
					"value": "Atlantic Standard Time - (GMT-04:00) Atlantic Time (Canada)"
				},
				{
					"name": "SA Western Standard Time GMT 04 00 La Paz",
					"value": "SA Western Standard Time - (GMT-04:00) La Paz"
				},
				{
					"name": "Central Brazilian Standard Time GMT 04 00 Manaus",
					"value": "Central Brazilian Standard Time - (GMT-04:00) Manaus"
				},
				{
					"name": "Pacific SA Standard Time GMT 04 00 Santiago",
					"value": "Pacific SA Standard Time - (GMT-04:00) Santiago"
				},
				{
					"name": "Venezuela Standard Time GMT 04 30 Caracas",
					"value": "Venezuela Standard Time - (GMT-04:30) Caracas"
				},
				{
					"name": "SA Pacific Standard Time GMT 05 00 Bogota Lima Quito Rio Branco",
					"value": "SA Pacific Standard Time - (GMT-05:00) Bogota, Lima, Quito, Rio Branco"
				},
				{
					"name": "Eastern Standard Time GMT 05 00 Eastern Time US Canada",
					"value": "Eastern Standard Time - (GMT-05:00) Eastern Time (US & Canada)"
				},
				{
					"name": "US Eastern Standard Time GMT 05 00 Indiana East",
					"value": "US Eastern Standard Time - (GMT-05:00) Indiana (East)"
				},
				{
					"name": "Central America Standard Time GMT 06 00 Central America",
					"value": "Central America Standard Time - (GMT-06:00) Central America"
				},
				{
					"name": "Central Standard Time GMT 06 00 Central Time US Canada",
					"value": "Central Standard Time - (GMT-06:00) Central Time (US & Canada)"
				},
				{
					"name": "Central Standard Time Mexico GMT 06 00 Guadalajara Mexico City Monterrey",
					"value": "Central Standard Time (Mexico) - (GMT-06:00) Guadalajara, Mexico City, Monterrey"
				},
				{
					"name": "Canada Central Standard Time GMT 06 00 Saskatchewan",
					"value": "Canada Central Standard Time - (GMT-06:00) Saskatchewan"
				},
				{
					"name": "US Mountain Standard Time GMT 07 00 Arizona",
					"value": "US Mountain Standard Time - (GMT-07:00) Arizona"
				},
				{
					"name": "Mountain Standard Time Mexico GMT 07 00 Chihuahua La Paz Mazatlan",
					"value": "Mountain Standard Time (Mexico) - (GMT-07:00) Chihuahua, La Paz, Mazatlan"
				},
				{
					"name": "Mountain Standard Time GMT 07 00 Mountain Time US Canada",
					"value": "Mountain Standard Time - (GMT-07:00) Mountain Time (US & Canada)"
				},
				{
					"name": "Pacific Standard Time GMT 08 00 Pacific Time US Canada",
					"value": "Pacific Standard Time - (GMT-08:00) Pacific Time (US & Canada)"
				},
				{
					"name": "Pacific Standard Time Mexico GMT 08 00 Tijuana Baja California",
					"value": "Pacific Standard Time (Mexico) - (GMT-08:00) Tijuana, Baja California"
				},
				{
					"name": "Alaskan Standard Time GMT 09 00 Alaska",
					"value": "Alaskan Standard Time - (GMT-09:00) Alaska"
				},
				{
					"name": "Hawaiian Standard Time GMT 10 00 Hawaii",
					"value": "Hawaiian Standard Time - (GMT-10:00) Hawaii"
				},
				{
					"name": "Samoa Standard Time GMT 11 00 Midway Island Samoa",
					"value": "Samoa Standard Time - (GMT-11:00) Midway Island, Samoa"
				},
				{
					"name": "Dateline Standard Time GMT 12 00 International Date Line West",
					"value": "Dateline Standard Time - (GMT-12:00) International Date Line West"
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
						"Date Time"
					],
					"operation": [
						"World Time"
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
						"Date Time"
					],
					"operation": [
						"World Time"
					]
				}
			}
		},
];
