# @n8n-dev/n8n-nodes-apptigent

![apptigent Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-apptigent.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-apptigent)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing apptigent API integrations by hand.**

Every time you connect n8n to apptigent, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to apptigent took 5 minutes, not half a day?**

This node gives you **7+ resources** out of the box: **Collections**, **Data**, **Date Time**, **Finance**, **Math**, and 2 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-apptigent
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-apptigent`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **apptigent API** → paste your API key
3. Drag the **apptigent** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Collections</b> (13 operations)</summary>

- Post Collections Add to collection
- Post Collections Contains number
- Post Collections Contains string
- Post Collections Ends with string
- Post Collections Starts with string
- Post Collections Collection to JSON
- Post Collections Collection to XML
- Post Collections Count collection
- Post Collections Filter collection
- Post Collections Remove from collection
- Post Collections Replace values in collection
- Post Collections Sort collection
- Post Collections Split collection

</details>

<details>
<summary><b>Data</b> (7 operations)</summary>

- Post Data CSV to JSON
- Post Data JSON to CSV
- Post Data JSON to HTML Table
- Post Data JSON to XML
- Post Data Query JSON
- Post Data Query XML
- Post Data XML to JSON

</details>

<details>
<summary><b>Date Time</b> (4 operations)</summary>

- Post DateTime DateTime difference
- Post DateTime Get date and time information
- Post DateTime Format date and time
- Post DateTime Get world time

</details>

<details>
<summary><b>Finance</b> (4 operations)</summary>

- Post Currency Convert currency
- Post Currency Format currency
- Post Finance Market index
- Post Finance Stock prices

</details>

<details>
<summary><b>Math</b> (31 operations)</summary>

- Post Math Calculate Absolute
- Post Math Calculate Addition
- Post Math Calculate average
- Post Math Calculate Cosine
- Post Math Calculate Division
- Post Math Calculate Logarithm
- Post Math Calculate median
- Post Math Calculate minimum or maximum
- Post Math Calculate Modulo
- Post Math Calculate Multiplication
- Post Math Calculate Nth Root
- Post Math Calculate power
- Post Math Calculate Sine
- Post Math Calculate Square Root
- Post Math Calculate Subtraction
- Post Math Calculate sum
- Post Math Calculate Tangent
- Post Math Calculate variance
- Post Math Convert angle
- Post Math Convert area
- Post Math Convert distance
- Post Math Convert duration
- Post Math Convert energy
- Post Math Convert power
- Post Math Convert speed
- Post Math Convert temperature
- Post Math Convert volume
- Post Math Convert weight
- Post Math Random number
- Post Math Round number
- Post Math Calculate standard deviation

</details>

<details>
<summary><b>Text</b> (21 operations)</summary>

- Post Text Compare strings
- Post Text Contains string
- Post Text Convert case
- Post Text Decode string
- Post Text Encode string
- Post Text Generate GUID
- Post Text Generate hash
- Post Text Join strings
- Post Text Redact string
- Post Text Replace string
- Post Text Shorten hyperlink
- Post Text Speech to Text
- Post Text Split string
- Post Text String to File
- Post Text Text to Speech
- Post Text Translate string
- Post Text Trim string
- Post Text Decode URL
- Post Text Encode URL
- Post Text Validate email
- Post Text Verify hash

</details>

<details>
<summary><b>Files</b> (8 operations)</summary>

- Post Files Convert Image
- Post Files Crop Image
- Post Files File to string
- Post Files Flip Image
- Post Files Generate QR code
- Post Files Resize Image
- Post Files Rotate Image
- Post Files Watermark Image

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from apptigent docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official apptigent OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **apptigent** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the apptigent API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
