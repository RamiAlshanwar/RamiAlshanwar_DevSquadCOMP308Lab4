import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

const systemPrompt = `You are an expert code summarizer assistant.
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
* Focus only on explaining the submitted code`;

const responseSchema = {
  type: 'object',
  properties: {
    summary: {
      type: 'string'
    },
    mainPurpose: {
      type: 'string'
    },
    importantFunctionsLogic: {
      type: 'string'
    },
    beginnerFriendlyExplanation: {
      type: 'string'
    }
  },
  required: [
    'summary',
    'mainPurpose',
    'importantFunctionsLogic',
    'beginnerFriendlyExplanation'
  ],
  additionalProperties: false
};

const jsonInstructions = `Return valid JSON only. Do not include markdown, code fences, or extra text.
Use this exact JSON shape:
{
  "summary": "string",
  "mainPurpose": "string",
  "importantFunctionsLogic": "string",
  "beginnerFriendlyExplanation": "string"
}`;

const getOutputText = (apiResponse) => {
  const outputItems = apiResponse?.output || [];

  for (const item of outputItems) {
    if (item.type !== 'message' || !Array.isArray(item.content)) {
      continue;
    }

    for (const contentItem of item.content) {
      if (contentItem.type === 'output_text' && contentItem.text) {
        return contentItem.text;
      }
    }
  }

  return '';
};

app.use(cors());
app.use(express.json());

app.get('/', (request, response) => {
  response.json({
    message: 'Code Summarizer Wrapper API is running.'
  });
});

app.post('/api/generate', async (request, response) => {
  const { code, language } = request.body;

  if (!code || !code.trim()) {
    return response.status(400).json({
      error: 'Code input is required.'
    });
  }

  if (!process.env.OPENAI_API_KEY) {
    return response.status(500).json({
      error: 'OpenAI API key is missing from the server environment.'
    });
  }

  const detectedLanguage = language?.trim() || 'Not specified';
  const userInput = `Language: ${detectedLanguage}

Code:
${code}`;

  try {
    const openAiResponse = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        instructions: `${systemPrompt}\n\n${jsonInstructions}`,
        input: userInput,
        text: {
          format: {
            type: 'json_schema',
            name: 'code_summary',
            strict: true,
            schema: responseSchema
          }
        },
        store: false
      })
    });

    const data = await openAiResponse.json();

    if (!openAiResponse.ok) {
      return response.status(500).json({
        error: data?.error?.message || 'OpenAI API request failed.'
      });
    }

    const refusal = data?.output?.find((item) => item.type === 'refusal');

    if (refusal?.refusal) {
      return response.status(400).json({
        error: refusal.refusal
      });
    }

    const outputText = getOutputText(data);

    if (!outputText) {
      return response.status(500).json({
        error: 'OpenAI returned an empty response.'
      });
    }

    let parsedResult;

    try {
      parsedResult = JSON.parse(outputText);
    } catch {
      return response.status(500).json({
        error: 'OpenAI returned invalid JSON.'
      });
    }

    return response.json({
      summary: parsedResult.summary || '',
      mainPurpose: parsedResult.mainPurpose || '',
      importantFunctionsLogic: parsedResult.importantFunctionsLogic || '',
      beginnerFriendlyExplanation: parsedResult.beginnerFriendlyExplanation || ''
    });
  } catch (error) {
    return response.status(500).json({
      error: error.message || 'Something went wrong while contacting OpenAI.'
    });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  console.log('System prompt loaded for OpenAI integration.');
});
