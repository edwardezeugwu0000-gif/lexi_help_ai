# Edward Project

A small web project with a simple frontend and a lightweight backend.

## Folder layout

```
edward project/
├── backend/     Node.js server and API
├── frontend/    Web page (HTML, CSS, JavaScript)
└── README.md
```

## Requirements

- Node.js 18 or newer (no packages to install; the backend uses only built-in modules)

## Run it

```bash
cd backend
npm start
```

Then open http://localhost:3000 in your browser.

To use a different port:

```bash
PORT=8080 npm start
```

## API

| Method | Path          | Description                          |
| ------ | ------------- | ------------------------------------ |
| GET    | `/api/health` | Returns server status and uptime     |

## Design

The interface is intentionally simple: one accent colour, clear spacing, and icons that match the text. See the design notes kept with the project for the reasons behind each choice.
