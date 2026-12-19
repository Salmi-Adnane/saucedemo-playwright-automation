# API Testing – Playwright

## Overview
This module contains automated API tests implemented using Playwright Test and the JSONPlaceholder REST API.

## API Base URL
`https://jsonplaceholder.typicode.com`

The base URL is centralized in:
`config/api.config.js`

## Test Coverage

| Test ID | Method | Endpoint | Description |
|---|---|---|---|
| TC_API_001 | GET | `/posts` | Retrieve all posts |
| TC_API_002 | GET | `/posts/1` | Retrieve a single post |
| TC_API_003 | POST | `/posts` | Create a new post |
| TC_API_004 | DELETE | `/posts/1` | Delete a post |
| TC_API_005 | PUT | `/posts/1` | Update a post |
| TC_API_006 | PATCH | `/posts/1` | Partially update a post |
| TC_API_007 | GET | `/posts/9999` | Verify non-existing post |
| TC_API_008 | GET | `/posts?userId=1` | Filter posts by user ID |
| TC_API_009 | GET | `/posts/1` | Validate response headers |
| TC_API_010 | POST | `/posts` | Validate response structure |

## Technologies
- JavaScript
- Playwright Test
- REST API
- JSON
- JSONPlaceholder

## How to Run

Run all API tests:

```bash
npx playwright test tests/api-tests/posts.api.spec.js --project=chromium
```

Run with one worker:

```bash
npx playwright test tests/api-tests/posts.api.spec.js --project=chromium --workers=1
```

## Test Results
**Latest execution: 10 passed, 0 failed.**

## Important Note
JSONPlaceholder is a fake REST API for testing and prototyping. Create, update, and delete requests simulate server responses; they do not permanently modify the underlying data.