import { generateText, streamText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { anthropic } from '@ai-sdk/anthropic';

export const AI_MODELS = {
  gpt4: openai('gpt-4-turbo'),
  gpt35: openai('gpt-3.5-turbo'),
  claude: anthropic('claude-3-sonnet-20240229'),
} as const;

export async function generateAIResponse(
  prompt: string,
  model: keyof typeof AI_MODELS = 'gpt4'
) {
  const { text } = await generateText({
    model: AI_MODELS[model],
    prompt,
    temperature: 0.7,
    maxTokens: 2000,
  });

  return text;
}

export async function streamAIResponse(
  prompt: string,
  model: keyof typeof AI_MODELS = 'gpt4'
) {
  return streamText({
    model: AI_MODELS[model],
    prompt,
    temperature: 0.7,
    maxTokens: 2000,
  });
}

export async function generateDeploymentConfig(
  appDescription: string
): Promise<{
  buildCommand: string;
  startCommand: string;
  environmentVariables: Record<string, string>;
}> {
  const prompt = `Generate deployment configuration for: "${appDescription}"
  
Return JSON with:
{
  "buildCommand": "command to build the app",
  "startCommand": "command to start the app",
  "environmentVariables": { "KEY": "value" }
}`;

  const response = await generateAIResponse(prompt);
  try {
    const config = JSON.parse(response);
    return config;
  } catch {
    return {
      buildCommand: 'npm run build',
      startCommand: 'npm start',
      environmentVariables: {},
    };
  }
}

export async function analyzeApplicationStructure(
  repoUrl: string
): Promise<string> {
  const prompt = `Analyze this repository: ${repoUrl}
Provide a brief analysis of the application structure, tech stack, and deployment requirements.`;

  return generateAIResponse(prompt);
}
