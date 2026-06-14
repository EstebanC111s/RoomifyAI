# Roomify AI

<p align="center">
  Upload a real room photo and get a structured interior design proposal powered by AI.
</p>

<p align="center">
  <img src="./assets/preview.png" alt="Roomify AI preview" width="900" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-Next.js-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/Backend-Node.js-24292e?style=for-the-badge&logo=node.js" alt="Node.js" />
  <img src="https://img.shields.io/badge/API-Express-1f2937?style=for-the-badge&logo=express" alt="Express" />
  <img src="https://img.shields.io/badge/Language-TypeScript-2563eb?style=for-the-badge&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/AI-Gemini-7c3aed?style=for-the-badge" alt="Gemini" />
  <img src="https://img.shields.io/badge/UI-Tailwind_CSS-0f172a?style=for-the-badge&logo=tailwindcss" alt="Tailwind CSS" />
</p>

## Contents

- [Overview](#overview)
- [Why this project](#why-this-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Environment Variables](#environment-variables)
- [API](#api)
- [Example Response](#example-response)
- [Notes](#notes)
- [Future Improvements](#future-improvements)

## Overview

Roomify AI is a full-stack application that analyzes real room photos and returns an interior design proposal based on a selected style.

The backend receives an uploaded image, checks whether it actually looks like an indoor room, sends it to Gemini, and returns a structured result with:
- a concept title
- a short summary
- a suggested color palette
- practical recommendations

The app currently supports responses in both English and Spanish.

## Why this project

A lot of AI demos stop at uploading an image and returning a text block. This project was built to feel a bit closer to a usable product.

The goal here was to build something that feels closer to a usable product:
- a cleaner interface
- structured AI output instead of random paragraphs
- validation for non-room images
- a backend prepared to handle unreliable model formatting
- a result that is actually readable and useful for a user

## Features

- Upload a real room image from the browser
- Select a target design style
- Choose the response language
- Preview the selected file before sending it
- Send image data with `FormData`
- Analyze the room with Gemini
- Return structured JSON instead of free-form text
- Render title, summary, palette, and recommendations in the UI
- Reject unsupported images and malformed model responses gracefully

## Tech Stack

| Layer | Technologies |
|-------|--------------|
| Frontend | Next.js, React, TypeScript, Tailwind CSS |
| Backend | Node.js, Express, TypeScript |
| AI Integration | Gemini API |
| File Handling | Multer, FormData |
| File Validation | file-type |
| HTTP Communication | Fetch API |
| Environment Config | `.env` files |

## Project Structure

```bash
roomify-ai/
├── assets/
│   └── preview.png
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── services/
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── app/
│   ├── components/
│   ├── public/
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

## Quick Start

Clone the repository and install dependencies in both apps.

```bash
git clone https://github.com/EstebanC111s/RoomifyAI.git
cd roomify-ai
cd frontend && npm install
cd ../backend && npm install
```

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend:

```bash
cd frontend
npm run dev
```

## Environment Variables

### Frontend

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Backend

Create `backend/.env`:

```env
PORT=5000
GEMINI_API_KEY=your_api_key_here
```

## API

### `POST /api/generate`

Receives an uploaded room image and returns an AI-generated design proposal.

#### Request

- Content-Type: `multipart/form-data`
- Fields:
  - `image`
  - `style`
  - `language`

#### Response

- `success`
- `result`
- `error`

## Example Response

```json
{
  "success": true,
  "result": {
    "resultId": "abc123",
    "renderedImage": null,
    "isRoom": true,
    "title": "Calm Modern Bedroom",
    "summary": "A neutral bedroom with a clean layout and a strong base for a modern redesign.",
    "palette": ["Soft White", "Warm Gray", "Charcoal"],
    "recommendations": [
      "Replace the main ceiling lamp with a cleaner minimalist fixture.",
      "Use softer layered textiles to make the room feel warmer.",
      "Reduce visual clutter on secondary furniture.",
      "Add subtle contrast through darker accent pieces."
    ],
    "warning": ""
  }
}
```

<details>
  <summary><strong>Error handling</strong></summary>

The backend includes fallback logic for cases where the model does not return perfect JSON.

Current protections include:
- missing file validation
- file type validation
- invalid room detection
- JSON cleanup before parsing
- readable frontend error messages

</details>

<details>
  <summary><strong>Supported styles</strong></summary>

- Modern
- Minimalist
- Luxury
- Scandinavian

</details>

## Notes

This project is focused on structured AI output and frontend/backend integration, not photorealistic redesign rendering.

At the moment, the app returns a text-based design proposal rather than a newly generated room image.

## Future Improvements

- Generated redesign image output
- Saved project history
- Export results as PDF
- Docker support for full-stack deployment
- Authentication and user profiles
- More style controls and room presets

## License

This project is intended for educational, academic, and portfolio use.