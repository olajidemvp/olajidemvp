# ParaphraseFlow

ParaphraseFlow is a sophisticated web application that leverages the Anthropic Claude API to intelligently paraphrase text content. The application transforms input text to achieve high perplexity and moderate burstiness while maintaining a natural, conversational yet professional tone.

## Features

- **AI-Powered Paraphrasing**: Utilizes Claude Sonnet 4.5 for advanced text transformation
- **Real-time Character & Word Count**: Track input and output metrics
- **Copy to Clipboard**: Easily copy paraphrased text with one click
- **Side-by-Side Comparison**: Compare original and paraphrased text in a split view
- **Loading States**: Visual feedback during processing
- **Error Handling**: Comprehensive error management and user feedback
- **Responsive Design**: Clean, professional UI that works on all devices

## Paraphrasing Characteristics

The paraphrasing engine is designed to produce output with:

- **High Perplexity**: Diverse vocabulary and varied word choices for rich, sophisticated text
- **Moderate Burstiness**: Natural variation in sentence structure mixing short, punchy sentences with longer, elaborate ones
- **Professional Tone**: Formal yet conversational language that sounds like an articulate professional
- **Perfect Grammar**: Impeccable formal grammar and spelling throughout
- **Natural Flow**: Smooth transitions between ideas that read naturally when spoken aloud

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and optimized builds
- **Tailwind CSS** for responsive, utility-first styling
- Custom hooks for state management

### Backend
- **Node.js** with Express
- **Anthropic Claude API** (claude-sonnet-4-5-20250929)
- ES Modules for modern JavaScript

## Project Structure

```
paraphrase-app/
├── client/                   # Frontend application
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── Header.tsx
│   │   │   ├── TextInput.tsx
│   │   │   ├── OutputDisplay.tsx
│   │   │   └── ComparisonView.tsx
│   │   ├── hooks/           # Custom React hooks
│   │   │   └── useParaphrase.ts
│   │   ├── styles/          # CSS styles
│   │   │   └── index.css
│   │   ├── App.tsx          # Main application component
│   │   └── main.tsx         # Application entry point
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── server/                   # Backend API
│   ├── index.js             # Express server
│   ├── paraphrase.js        # Claude API integration
│   ├── package.json
│   └── .env.example
└── README.md
```

## Installation

### Prerequisites
- Node.js 18+ installed
- Anthropic API key ([Get one here](https://console.anthropic.com/))

### Setup Steps

1. **Clone the repository**
   ```bash
   cd paraphrase-app
   ```

2. **Set up the backend**
   ```bash
   cd server
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your Anthropic API key:
   ```
   ANTHROPIC_API_KEY=your_api_key_here
   PORT=3001
   ```

4. **Set up the frontend**
   ```bash
   cd ../client
   npm install
   ```

## Running the Application

### Development Mode

1. **Start the backend server** (in the `server` directory):
   ```bash
   npm start
   ```
   The server will run on http://localhost:3001

2. **Start the frontend** (in the `client` directory, in a new terminal):
   ```bash
   npm run dev
   ```
   The application will be available at http://localhost:3000

### Production Build

1. **Build the frontend**:
   ```bash
   cd client
   npm run build
   ```

2. **Start the production server**:
   ```bash
   cd ../server
   npm start
   ```

## API Endpoints

### POST `/api/paraphrase`

Paraphrases the provided text using Claude AI.

**Request Body:**
```json
{
  "text": "Your text to paraphrase"
}
```

**Response:**
```json
{
  "success": true,
  "original": "Original text",
  "paraphrased": "Paraphrased text",
  "timestamp": "2024-01-09T12:00:00.000Z"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Error message"
}
```

### GET `/health`

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-09T12:00:00.000Z"
}
```

## Usage

1. Enter or paste your text in the **Input Text** area
2. View character and word counts in real-time
3. Click the **Paraphrase** button to transform your text
4. View the paraphrased result in the **Paraphrased Output** area
5. Use the **Copy** button to copy the paraphrased text to your clipboard
6. Scroll down to see a **Side-by-Side Comparison** of original and paraphrased text
7. Click **Clear** to reset and start over

## System Prompt

The application uses a carefully crafted system prompt to ensure high-quality paraphrasing:

```
You are an expert paraphrasing assistant. Transform the provided text according to these specifications:

1. PERPLEXITY: Use diverse vocabulary and varied word choices. Avoid repetitive phrasing. Select sophisticated yet accessible terminology.

2. BURSTINESS: Create moderate variation in sentence structure. Mix short punchy sentences with longer, more elaborate ones. Some sentences should be direct; others should unfold with subordinate clauses and qualifying phrases.

3. VOICE: Blend active and passive constructions naturally. Do not favor one exclusively.

4. TONE: Professional and formal, yet conversational. The text should sound like an articulate professional explaining something to a colleague—not robotic, not overly casual.

5. GRAMMAR: Impeccable formal grammar and spelling throughout.

6. FLOW: Ensure smooth transitions between ideas. The text must read naturally when spoken aloud.

Return only the paraphrased text without explanations or metadata.
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `ANTHROPIC_API_KEY` | Your Anthropic API key | Yes |
| `PORT` | Server port (default: 3001) | No |

## Troubleshooting

### Common Issues

1. **API Key Error**
   - Ensure your `.env` file contains a valid `ANTHROPIC_API_KEY`
   - Restart the server after updating environment variables

2. **Connection Refused**
   - Verify the backend server is running on port 3001
   - Check that the frontend proxy configuration in `vite.config.ts` is correct

3. **CORS Errors**
   - The server includes CORS middleware by default
   - If issues persist, check your network configuration

## Performance Considerations

- The application uses Vite's proxy feature to avoid CORS issues in development
- Character limits are handled by Claude API's token limits (4096 max tokens)
- Loading states provide user feedback during API calls
- Error boundaries prevent crashes from API failures

## Security

- API keys are stored server-side and never exposed to the client
- Input validation prevents empty or invalid requests
- Error messages are sanitized before display

## Contributing

Contributions are welcome! Please ensure your code:
- Follows the existing TypeScript and React conventions
- Includes appropriate error handling
- Maintains the professional UI aesthetic
- Is properly typed with TypeScript

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the Claude API documentation at https://docs.anthropic.com
3. Open an issue in the repository

## Acknowledgments

- Built with [Anthropic Claude API](https://www.anthropic.com)
- UI components styled with [Tailwind CSS](https://tailwindcss.com)
- Icons from [Heroicons](https://heroicons.com)

---

**Note**: This application requires an active Anthropic API key and internet connection to function properly.
