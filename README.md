# YourGroupNameCOMP308Lab4

## App Name

Code Summarizer Wrapper

## Purpose

This project is a simple monorepo web application for COMP-308 Lab #4.
It includes:

- A React frontend in `client`
- A Node.js + Express backend in `server`
- A backend wrapper endpoint that is ready for future LLM integration

The app allows a user to paste code, optionally choose a language, and request a structured explanation of that code.

The current scaffold version returns mock data from the backend until real LLM integration is added.

## Monorepo Structure

```text
YourGroupNameCOMP308Lab4/
  client/
  server/
  README.md
  package.json
```

## Setup Instructions

### 1. Install root dependencies

From the project root:

```bash
npm install
```

### 2. Set up the server environment

Inside the `server` folder, copy `.env.example` to `.env` and add your API key later when real LLM integration is added.

Example:

```bash
cd server
copy .env.example .env
```

If you are using PowerShell, you can also run:

```powershell
Copy-Item .env.example .env
```

### 3. Start the backend

From the project root:

```bash
npm run dev:server
```

The backend runs on:

```text
http://localhost:5000
```

### 4. Start the frontend

Open a second terminal at the project root and run:

```bash
npm run dev:client
```

The frontend runs on:

```text
http://localhost:5173
```

## API Endpoint

### `POST /api/generate`

Request body:

```json
{
  "code": "function add(a, b) { return a + b; }",
  "language": "JavaScript"
}
```

Current scaffold response format:

```json
{
  "summary": "Short summary here",
  "mainPurpose": "Main purpose here",
  "importantFunctionsLogic": "Important functions or logic here",
  "beginnerFriendlyExplanation": "Simple explanation here"
}
```

## Exact System Prompt

```text
You are an expert code summarizer assistant.
Your job is to explain code in a simple and structured way for students.
You must only return the following sections:

1. Summary
2. Main Purpose
3. Important Functions / Logic
4. Beginner-Friendly Explanation

Rules:

* Be concise and clear
* Do not invent code behavior that is not present
* If the code is incomplete, say so clearly
* Do not answer unrelated questions
* Focus only on explaining the submitted code
```

## Notes

- The API key should stay hidden in `server/.env`
- The current version may return mock data until real API integration is added
- Deployment is not included in this scaffold step
- Styling is kept simple and uses external CSS files

