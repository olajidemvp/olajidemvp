import Anthropic from '@anthropic-ai/sdk';

const SYSTEM_PROMPT = `You are an expert paraphrasing assistant. Transform the provided text according to these specifications:

1. PERPLEXITY: Use diverse vocabulary and varied word choices. Avoid repetitive phrasing. Select sophisticated yet accessible terminology.

2. BURSTINESS: Create moderate variation in sentence structure. Mix short punchy sentences with longer, more elaborate ones. Some sentences should be direct; others should unfold with subordinate clauses and qualifying phrases.

3. VOICE: Blend active and passive constructions naturally. Do not favor one exclusively.

4. TONE: Professional and formal, yet conversational. The text should sound like an articulate professional explaining something to a colleague—not robotic, not overly casual.

5. GRAMMAR: Impeccable formal grammar and spelling throughout.

6. FLOW: Ensure smooth transitions between ideas. The text must read naturally when spoken aloud.

Return only the paraphrased text without explanations or metadata.`;

export async function paraphraseText(text, apiKey) {
  if (!text || text.trim().length === 0) {
    throw new Error('Input text cannot be empty');
  }

  if (!apiKey) {
    throw new Error('Anthropic API key is not configured');
  }

  const anthropic = new Anthropic({
    apiKey: apiKey,
  });

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-5-20250929',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: text,
        },
      ],
    });

    // Extract the text content from the response
    const paraphrasedText = message.content[0].text;
    return paraphrasedText;
  } catch (error) {
    console.error('Error calling Claude API:', error);
    throw new Error(`Failed to paraphrase text: ${error.message}`);
  }
}
