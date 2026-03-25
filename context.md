# Context: Multi-Tool AI Agent

## Project Overview

This is a **multi-tool chatbot agent** built with **LangChain.js** that demonstrates the **ReAct (Reasoning + Acting) pattern**. It's designed as a learning project for Dev Units 7 and 8.

## What This Project Does

The agent is an intelligent chatbot that can:
- 🧮 **Perform calculations** - evaluate mathematical expressions
- 🔍 **Search the web** - find current information using Tavily
- 📚 **Search documents** - semantic search over ingested documents with source attribution
- 💬 **Remember conversations** - maintain context across multiple turns

## Technology Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: LangChain.js (ReAct agent pattern)
- **LLM**: OpenAI GPT-4
- **Embeddings**: OpenAI text-embedding-3-small
- **Vector Store**: MemoryVectorStore (in-memory, with documents loaded at startup)
- **Web Search**: Tavily API
- **Web Server**: Express.js
- **Frontend**: Vanilla HTML/CSS/JavaScript

## Project Structure

```
langchain-agent/
├── src/
│   ├── agent/           # ReAct agent implementation
│   │   └── chat-agent.ts
│   ├── tools/           # Three required tools
│   │   ├── calculator.ts
│   │   ├── web-search.ts
│   │   └── rag.ts
│   ├── config/          # Configuration management
│   │   └── env.ts
│   ├── utils/           # Utilities (logger, vector store)
│   │   ├── logger.ts
│   │   └── vector-store.ts
│   ├── server.ts        # Express web server
│   └── index.ts         # CLI entry point (optional)
├── public/              # Web UI files
│   ├── index.html
│   ├── styles.css
│   └── script.js
├── documents/           # Documents for RAG (5+ .md or .txt files)
├── logs/                # Structured logs (auto-created)
├── package.json
├── tsconfig.json
├── .env.example
├── .gitignore
├── context.md          # This file
├── PRD.md              # Product requirements
├── ROADMAP.md          # Development roadmap
└── README.md           # User-facing documentation
```

## Key Components

### 1. Tools (`src/tools/`)
Each tool extends LangChain's `Tool` class:

- **CalculatorTool**: Uses `mathjs` to evaluate expressions
- **WebSearchTool**: Calls Tavily API for web searches
- **RAGTool**: Performs semantic search on vector store

All tools include structured logging of calls and results.

### 2. Agent (`src/agent/chat-agent.ts`)
- Uses `createReactAgent()` from LangChain
- Implements BufferMemory for conversation context
- Configured with OpenAI LLM
- Has access to all three tools

### 3. Vector Store (`src/utils/vector-store.ts`)
- Loads documents from `documents/` directory
- Chunks text using RecursiveCharacterTextSplitter
- Creates embeddings with OpenAI
- Stores in MemoryVectorStore (in-memory, not persistent in MVP)

### 4. Web UI (`public/`)
- Simple chat interface
- Real-time interaction with agent
- Shows conversation history
- Displays tool usage implicitly through responses

### 5. Logging (`src/utils/logger.ts`)
- Winston-based structured logging
- Logs to console (colored) and files
- Captures tool calls, arguments, and results
- Logs agent steps and decisions

## How to Work With This Project

### Setup
1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env`
3. Add API keys (OPENAI_API_KEY, TAVILY_API_KEY)
4. Ensure documents exist in `documents/` folder

### Development
- Run web server: `npm run web`
- Build TypeScript: `npm run build`
- Development mode: `npm run dev`

### Testing
- Test calculator: Ask "What is 25 * 47?"
- Test web search: Ask "What's the latest AI news?"
- Test RAG: Ask "What do the documents say about grace?"
- Test memory: Ask a follow-up question

## Important Design Decisions

1. **In-Memory Vector Store**: Documents are loaded at startup. For persistence, would need to switch to Qdrant or another persistent store.

2. **ReAct Pattern**: The agent reasons about which tool to use based on the question, then acts by calling that tool.

3. **Structured Logging**: All tool interactions are logged with standardized format showing tool name, arguments, and results.

4. **Source Attribution**: RAG tool includes source filenames and chunk indices in responses.

5. **Conversation Memory**: BufferMemory maintains full conversation history for context in follow-up questions.

## Common Tasks

### Add a new document
1. Place .txt or .md file in `documents/` folder
2. Restart the server to re-index

### Modify a tool
1. Edit the tool file in `src/tools/`
2. Restart the server

### Change LLM settings
1. Update `.env` file (OPENAI_MODEL, OPENAI_TEMPERATURE)
2. Restart the server

### View logs
- Console: See colorized output while running
- Files: Check `logs/combined.log` and `logs/error.log`

## Development Workflow

This project was built incrementally:
1. ✅ Setup: package.json, tsconfig, folder structure
2. ✅ Tools: Implemented calculator, web search, RAG
3. ✅ Agent: Created ReAct agent with memory
4. ✅ UI: Built web interface
5. ✅ Polish: Added logging, documentation

## Known Limitations

- Vector store is in-memory only (not persistent)
- No streaming in MVP
- Simple error handling
- Basic UI without advanced features

## Future Enhancements (Stretch Goals)

- [ ] Persistent vector store (Qdrant)
- [ ] Streaming responses
- [ ] 4th custom tool
- [ ] Enhanced UI with better formatting
- [ ] Agent proposal document
