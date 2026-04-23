# Code Summarizer API

## Overview

This project is a simple backend API that takes a piece of code and returns an explanation for it.
The explanation is generated using the OpenAI API and is structured to help students understand the code.

## Features

* Accepts code input from the user
* Supports different programming languages
* Returns structured explanation including:

  * Summary
  * Main Purpose
  * Important Functions / Logic
  * Beginner-Friendly Explanation
* Includes basic error handling

## Technologies Used

* Node.js
* Express.js
* OpenAI API
* dotenv
* cors

## Project Structure

```
server/
 ├── src/
 │    └── index.js
 ├── .env
 ├── package.json
```

## Setup Instructions

1. Clone the repository:

```
git clone <your-repo-link>
cd <project-folder>/server
```

2. Install dependencies:

```
npm install
```

3. Create a .env file inside the server folder and add:

```
PORT=5000
OPENAI_API_KEY=your_api_key_here
```

4. Run the server:

```
npm run dev
```

The server will run on:

```
http://localhost:5000
```

## API Endpoint

POST /api/generate

Request body:

```
{
  "code": "function add(a,b){return a+b}",
  "language": "JavaScript"
}
```

Response:

```
{
  "summary": "...",
  "mainPurpose": "...",
  "importantFunctionsLogic": "...",
  "beginnerFriendlyExplanation": "..."
}
```

## How It Works

The user sends code to the API.
The server builds a prompt and sends it to OpenAI.
OpenAI returns a structured explanation.
The server sends the result back to the user.

## Notes

* The .env file is not included in the repository
* The API key should be kept private
* The project is intended for educational use

## Author

Rami AlShanwar
