# Multi-Tool AI Agent - MVP

## Overview
A multi-tool chatbot agent built with **LangChain.js** demonstrating the **ReAct pattern** (Reasoning + Acting). This is the MVP for the Dev Units 7 & 8 assignment.

## Goals
- Build a production-ready multi-tool agent using LangChain.js
- Demonstrate ReAct pattern (tool selection based on reasoning)
- Implement conversation memory for multi-turn interactions
- Create a web-based chat interface
- Practice RAG (Retrieval-Augmented Generation) with source attribution

## Core Features

### 1. Three Required Tools ✅

#### Calculator Tool
- **Purpose**: Evaluate mathematical expressions
- **Implementation**: Using `mathjs` library
- **Capabilities**: Arithmetic, trigonometry, logarithms, complex expressions
- **Examples**:
  - `2 + 2`
  - `sqrt(144)`
  - `sin(pi/2)`
  - `(5 * 3) + 2`

#### Web Search Tool
- **Purpose**: Search the internet for current information
- **Implementation**: Tavily API integration
- **Capabilities**: Real-time web search with AI-generated summaries
- **Examples**:
  - "latest news about AI"
  - "weather in New York"
  - "current events"

#### RAG (Document Search) Tool
- **Purpose**: Semantic search over ingested documents
- **Implementation**: Vector embeddings + MemoryVectorStore
- **Capabilities**:
  - Similarity search
  - Source attribution (filename + chunk index)
  - Top-k retrieval
- **Documents**: 5+ markdown files included
- **Examples**: "What do the documents say about grace and works?"

### 2. Conversation Memory ✅
- **Implementation**: BufferMemory from LangChain
- **Capabilities**: Multi-turn conversations with context retention
- **Use case**: Follow-up questions that reference previous exchanges

### 3. Web User Interface ✅
- **Implementation**: Express.js server + vanilla HTML/CSS/JS
- **Features**:
  - Real-time chat interface
  - Message history display
  - Typing indicators
  - Clear conversation button
  - Suggestion chips for example queries
- **Endpoints**:
  - `POST /api/chat` - Send message to agent
  - `POST /api/clear` - Clear conversation memory

### 4. Structured Logging ✅
- **Implementation**: Winston logger
- **What's logged**:
  - Tool calls (tool name, arguments)
  - Tool results
  - Agent reasoning steps
  - Errors and warnings
- **Output**: Console (colored) + files (`logs/combined.log`, `logs/error.log`)

## Technical Stack

### Core Technologies
- **Runtime**: Node.js (18+)
- **Language**: TypeScript
- **Framework**: LangChain.js
- **LLM**: OpenAI GPT-4 Turbo
- **Embeddings**: OpenAI text-embedding-3-small
- **Vector Store**: MemoryVectorStore (in-memory)
- **Web Server**: Express.js
- **Logging**: Winston

### Key Dependencies
```json
{
  "langchain": "^0.3.7",
  "@langchain/openai": "^0.3.16",
  "@langchain/community": "^0.3.19",
  "express": "^4.21.2",
  "mathjs": "^14.0.1",
  "winston": "^3.17.0"
}
```

## Success Criteria

### Functionality ✅
1. ✅ Calculator tool evaluates expressions correctly
2. ✅ Web search returns current information from Tavily
3. ✅ RAG tool searches 5+ documents with source attribution
4. ✅ Conversation memory enables follow-up questions
5. ✅ Web UI provides smooth chat experience
6. ✅ Agent uses ReAct pattern to select appropriate tools

### Code Quality ✅
1. ✅ TypeScript with proper type definitions
2. ✅ Structured logging throughout
3. ✅ Error handling in all tools
4. ✅ Clean separation of concerns (tools, agent, server, utils)
5. ✅ Configuration management with environment variables

### Documentation ✅
1. ✅ context.md - Orients AI tools to the project
2. ✅ PRD.md - Product requirements and use cases
3. ✅ ROADMAP.md - Development phases with progress
4. ✅ README.md - Setup and usage instructions
5. ✅ .gitignore - Proper exclusions

### Repository ✅
1. ✅ Incremental git history (5+ commits)
2. ✅ Meaningful commit messages
3. ✅ Logical progression (setup → tools → agent → UI → docs)

## Out of Scope (for MVP)

- ❌ Streaming responses (stretch goal)
- ❌ Persistent vector store (stretch goal)
- ❌ 4th custom tool (stretch goal)
- ❌ User authentication
- ❌ Multi-user support
- ❌ Mobile optimization
- ❌ Advanced error recovery
- ❌ Rate limiting
- ❌ Caching layer

## Architecture Overview

```
┌─────────────────────────────────────────┐
│          Web Browser (User)             │
└────────────────┬────────────────────────┘
                 │ HTTP
                 ▼
┌─────────────────────────────────────────┐
│        Express Web Server               │
│  • POST /api/chat                       │
│  • POST /api/clear                      │
└────────────────┬────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────┐
│         ChatAgent (ReAct)               │
│  • LLM: OpenAI GPT-4                    │
│  • Memory: BufferMemory                 │
│  • Pattern: ReAct (Reasoning + Acting)  │
└────────────────┬────────────────────────┘
                 │
        ┌────────┴────────┬──────────────┐
        │                 │              │
        ▼                 ▼              ▼
┌──────────────┐  ┌─────────────┐  ┌─────────────┐
│  Calculator  │  │ Web Search  │  │  RAG Tool   │
│    (mathjs)  │  │  (Tavily)   │  │ (VectorDB)  │
└──────────────┘  └─────────────┘  └─────────────┘
```

## Data Flow

### User Query → Agent Response
1. User types message in web UI
2. Frontend sends POST to `/api/chat`
3. Server passes message to ChatAgent
4. Agent analyzes query (Thought)
5. Agent selects appropriate tool (Action)
6. Tool executes and returns result (Observation)
7. Agent formulates final answer
8. Response sent back to UI
9. Conversation saved in memory

## Next Steps (Post-MVP)

### Stretch Goals
1. **Streaming**: Real-time token-by-token responses
2. **Persistent Vector Store**: Replace MemoryVectorStore with Qdrant
3. **4th Tool**: Add custom tool (weather, currency, etc.)
4. **Agent Proposal**: Write analysis of agent pattern benefits

### Future Enhancements
1. **Better UI**: Rich markdown rendering, code highlighting
2. **Conversation Persistence**: Save/load conversations from database
3. **Advanced RAG**: Re-ranking, hybrid search, query rewriting
4. **Multi-modal**: Support images, PDFs, audio
5. **API Mode**: REST API for external integrations
6. **Analytics**: Track tool usage, query types, performance metrics

## Deliverables Checklist

- ✅ Working multi-tool agent with ReAct pattern
- ✅ Three tools: calculator, web search, RAG
- ✅ Conversation memory (multi-turn context)
- ✅ Web UI (chat interface)
- ✅ Structured logging (tool calls, args, results)
- ✅ Git repository with incremental history
- ✅ Complete documentation (context.md, PRD, Roadmap, README)
- ✅ 5+ documents for RAG with source attribution
- ⏳ 2-minute demo video (to be recorded)

## Testing Plan

### Manual Testing
- ✅ Calculator: Various math expressions
- ✅ Web Search: Current events queries
- ✅ RAG: Document-based questions
- ✅ Memory: Follow-up questions
- ✅ UI: Message sending, clear history, suggestion chips

### Edge Cases
- ✅ Invalid calculator expressions → Error handling
- ✅ Web search failures → Graceful error messages
- ✅ No matching documents → "No results found"
- ✅ Long conversations → Memory handles correctly

## Success Metrics

- **Functionality**: 100% of core features working
- **Tool Selection**: Agent chooses correct tool >90% of time
- **Response Quality**: Accurate answers with proper sources
- **User Experience**: Smooth, responsive web interface
- **Code Quality**: Clean, well-documented, properly typed
- **Documentation**: Complete, clear, helpful

## Conclusion

This MVP successfully demonstrates:
- ✅ ReAct pattern implementation with LangChain.js
- ✅ Multi-tool agent with intelligent tool selection
- ✅ RAG with source attribution
- ✅ Conversation memory for contextual interactions
- ✅ Production-ready code with proper logging and error handling
- ✅ Complete documentation and git history

**Status**: MVP COMPLETE - Ready for submission after demo video recording
