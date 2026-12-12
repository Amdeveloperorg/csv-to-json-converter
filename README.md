# CSV to JSON Converter | Am Developer

A free, browser-based utility that converts CSV files and pasted tabular text into JSON. Built with HTML, CSS and vanilla JavaScript, without a backend or external JavaScript dependencies.

**Website:** [amdeveloper.site](https://amdeveloper.site/)  
**Planned live URL:** [CSV to JSON Converter](https://amdeveloper.site/projects/csv-to-json.html)

## Features

- Upload UTF-8 CSV/TSV files or paste text (up to 10 MB).
- Choose comma, semicolon or tab delimiters.
- Support quoted fields, embedded delimiters, multiline values and escaped quotes.
- Validate unique, non-empty headers and consistent column counts.
- Preserve all field values as strings, including leading zeros.
- Choose compact JSON or two- or four-space indentation.
- Copy or download JSON; load an example or clear the form.
- Responsive, keyboard-accessible layout with status announcements.
- Local processing: no CSV input is transmitted to a server.
- Standalone page with canonical URL, social metadata and WebApplication structured data.

## Getting started

Open `csv-to-json.html` in a modern browser. No build or installation is required. For reliable clipboard access, serve the page over HTTPS or localhost. The logo is loaded from the Am Developer website.

### Example

```csv
name,city,code
Aman,Mumbai,001
"Patel, Riya",Pune,002
```

```json
[
  { "name": "Aman", "city": "Mumbai", "code": "001" },
  { "name": "Patel, Riya", "city": "Pune", "code": "002" }
]
```

The first non-blank record is treated as a header. Empty lines are ignored; quoted empty fields are preserved. Values are not automatically converted to numbers or booleans. Malformed quotes and inconsistent column counts are rejected. Non-UTF-8 files are not explicitly supported. Large inputs may consume substantial browser memory.

## Tests

Run `node tests/csv.test.cjs` with Node.js 18 or later. Tests exercise the parser embedded in the standalone page; browser interactions require manual verification.

## Deployment

Upload `csv-to-json.html` to the `projects` directory of the Am Developer website. The canonical URL is configured for that location. No other tool or index page is needed. Verify the live page and logo, then add the page to the website sitemap and link it from a relevant site page.

## License

MIT — see [LICENSE](LICENSE). Am Developer branding is not licensed for reuse by the software license.
