# 🤖 Multi-Tool AI Agent

A conversational AI agent built with **LangChain.js** that demonstrates the **ReAct pattern** (Reasoning + Acting). This agent intelligently selects and uses the right tool for your question from a collection of three specialized capabilities.

## ✨ Features

### 🧮 Calculator Tool
Evaluate mathematical expressions of any complexity:
- Basic arithmetic: `2 + 2`, `100 / 5`
- Advanced math: `sqrt(144)`, `sin(pi/2)`, `log(100, 10)`
- Complex expressions: `(25 * 4) + (16 / 2)`

### 🔍 Web Search Tool
Search the internet for current information using the Tavily API:
- Latest news and current events
- General knowledge questions
- Real-time information

### 📚 Document Search Tool (RAG)
Semantic search over your document collection with **source attribution**:
- Ask questions about your documents
- Get relevant passages with source filenames
- Powered by vector embeddings and similarity search

### 💬 Conversation Memory
Multi-turn conversations with full context retention:
- Ask follow-up questions
- Reference previous answers
- Natural, contextual dialogue

### 🖥️ Web Interface
Beautiful, responsive chat UI:
- Real-time message exchange
- Conversation history
- Typing indicators
- Quick-start suggestion chips

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ installed
- **OpenAI API key** ([get one here](https://platform.openai.com/api-keys))
- **Tavily API key** ([get one here](https://tavily.com))

### Installation

1. **Clone or navigate to this directory**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Edit `.env` and add your API keys**
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   TAVILY_API_KEY=your_tavily_api_key_here
   ```

5. **Add documents for RAG** (optional - 5 sample documents included)
   - Place `.txt` or `.md` files in the `documents/` folder
   - They'll be automatically loaded when the server starts

### Running the Agent

**Start the web server:**
```bash
npm run web
```

**Open your browser to:**
```
http://localhost:3000
```

Start chatting! 🎉

## 📖 Usage Examples

### Calculator Examples
```
You: What is 25 * 47?
Agent: The result is: 1175

You: Calculate the square root of 144
Agent: The result is: 12
```

### Web Search Examples
```
You: What's the latest news about artificial intelligence?
Agent: [Returns recent AI news with sources]

You: Who won the Nobel Prize in Physics this year?
Agent: [Searches and returns current information]
```

### Document Search Examples
```
You: What do the documents say about grace and works?
Agent: [Returns relevant passages with source files]

You: Summarize King Benjamin's teachings
Agent: [Searches documents and provides summary with sources]
```

### Conversation Memory Examples
```
You: What is 100 + 50?
Agent: The result is: 150

You: Now multiply that by 2
Agent: The result is: 300
```

## 🛠️ Development

### Available Scripts

- `npm run dev` - Run in development mode with auto-reload
- `npm run build` - Build TypeScript to JavaScript
- `npm run start` - Run the built JavaScript
- `npm run web` - Start the web server (recommended)

### Project Structure

```
langchain-agent/
├── src/
│   ├── agent/           # ReAct agent implementation
│   ├── tools/           # Calculator, web search, and RAG tools
│   ├── config/          # Environment configuration
│   ├── utils/           # Logging and vector store utilities
│   └── server.ts        # Express web server
├── public/              # Web UI (HTML, CSS, JS)
├── documents/           # Documents for RAG (add your own!)
├── logs/                # Structured logs (auto-created)
└── package.json
```

## 📊 Structured Logging

All tool calls are logged with detailed information:

**Log location**: `logs/combined.log` and `logs/error.log`

**What's logged**:
- Every tool call with arguments
- Tool results
- Agent reasoning steps
- Errors and warnings

**Example log entry**:
```json
{
  "level": "info",
  "message": "Tool called",
  "event": "tool_call",
  "tool": "calculator",
  "arguments": { "expression": "25 * 47" },
  "timestamp": "2024-03-14 10:30:00"
}
```

## 🧪 Testing the Agent

### Test Each Tool

1. **Calculator**: `What is 12 * 12?`
2. **Web Search**: `What's the weather in Paris?`
3. **Document Search**: `What do the documents say about grace?`

### Test Conversation Memory

1. Ask: `What is 50 + 50?`
2. Follow up: `Multiply that by 3`
3. The agent should remember the previous result (100) and calculate 300

### Test Source Attribution

Ask a document question and verify:
- Source filenames are included
- Chunk indices are shown
- Multiple sources may be cited

## 📝 How It Works

### The ReAct Pattern

This agent uses the **ReAct (Reasoning + Acting)** pattern:

1. **Reason**: The agent analyzes your question
2. **Act**: Chooses the appropriate tool to use
3. **Observe**: Examines the tool's result
4. **Repeat**: If needed, uses another tool
5. **Answer**: Provides a final response

### Example Flow

```
User: "What's 25 * 47, and is that a prime number?"

Agent Reasoning:
1. First, I need to calculate 25 * 47
   → Uses Calculator Tool → Result: 1175

2. Now I need to check if 1175 is prime
   → Uses Calculator Tool to check divisibility
   → Determines it's not prime (divisible by 5)

3. Formulates final answer:
   "25 * 47 equals 1175, which is not a prime number..."
```

## 🔧 Configuration

### Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `OPENAI_API_KEY` | ✅ Yes | - | OpenAI API key |
| `TAVILY_API_KEY` | ✅ Yes | - | Tavily API key for web search |
| `OPENAI_MODEL` | No | `gpt-4-turbo-preview` | LLM model to use |
| `OPENAI_TEMPERATURE` | No | `0.7` | Temperature for LLM responses |
| `PORT` | No | `3000` | Web server port |

### Adding Documents

1. Create or copy `.txt` or `.md` files to `documents/` folder
2. Restart the server to re-index
3. Documents are automatically chunked and embedded

**Supported formats**: `.txt`, `.md`, `.markdown`

## 🎯 Assignment Requirements Checklist

This project meets all requirements for the Multi-Tool AI Agent assignment:

- ✅ **Calculator tool** - Evaluates math expressions
- ✅ **Web search tool** - Searches using Tavily
- ✅ **RAG tool** - Vector search over 5+ documents with source attribution
- ✅ **Conversation memory** - Multi-turn context with BufferMemory
- ✅ **Web UI** - Chat web page (not just terminal)
- ✅ **ReAct pattern** - Using LangChain's createReactAgent()
- ✅ **Structured logging** - Tool calls, arguments, and results logged
- ✅ **context.md** - AI tool orientation
- ✅ **PRD** - Product requirements document
- ✅ **Roadmap** - Phased plan with progress tracking
- ✅ **.gitignore** - Configured properly
- ✅ **Incremental git history** - 5+ meaningful commits
- ✅ **README.md** - This file!

## 🌟 Stretch Goals (Extra Credit)

### Implemented
- None yet

### Planned
- [ ] **Streaming responses** - Real-time token-by-token output
- [ ] **4th custom tool** - Weather, currency conversion, or other
- [ ] **Persistent vector store** - Qdrant for document persistence
- [ ] **Agent proposal** - Analysis of agent pattern benefits

## 🐛 Troubleshooting

### "Configuration errors: OPENAI_API_KEY is required"
- Make sure you've created a `.env` file (copy from `.env.example`)
- Add your OpenAI API key to the `.env` file

### "Error searching the web"
- Verify your Tavily API key is correct in `.env`
- Check your internet connection
- Verify you haven't exceeded Tavily rate limits

### "No relevant documents found"
- Ensure there are `.txt` or `.md` files in the `documents/` folder
- Restart the server after adding new documents
- Try more specific questions related to your document content

### Server won't start
- Make sure port 3000 is not already in use
- Check that all dependencies are installed: `npm install`
- Review `logs/error.log` for detailed error messages

## 📚 Documentation

- **[context.md](./context.md)** - Project context for AI tools
- **[PRD.md](./PRD.md)** - Product Requirements Document
- **[ROADMAP.md](./ROADMAP.md)** - Development roadmap with progress tracking

## 🤝 Contributing

This is an educational project for Dev Units 7 and 8. Not accepting contributions, but feel free to fork and experiment!

## 📄 License

MIT License - Free to use and modify for learning purposes.

## 🎥 Demo Video

*[Link to 2-minute demo video will be added here]*

The demo showcases:
- Calculator tool performing calculations
- Web search retrieving current information
- RAG tool searching documents with source attribution
- Conversation memory maintaining context
- Web UI interaction

---

**Built with ❤️ using LangChain.js**

Questions? Check the docs or review the structured logs in `logs/combined.log`.
