# Product Requirements Document: Multi-Tool AI Agent

## 1. Overview

### Product Name
Multi-Tool AI Chatbot Agent

### Version
1.0.0 (MVP)

### Purpose
An intelligent conversational agent that demonstrates the ReAct (Reasoning + Acting) pattern by combining multiple tools to answer diverse user queries. This agent can perform calculations, search the web for current information, and retrieve information from a curated document collection.

## 2. Problem Statement

Users often need to interact with multiple specialized tools to complete tasks:
- Finding information requires switching between search engines and document collections
- Performing calculations requires opening calculator apps
- Maintaining context across different information sources is manual and tedious

### Solution
A unified conversational interface that intelligently selects and uses the appropriate tool based on the user's question, while maintaining conversation context across multiple interactions.

## 3. Target Users

- Students working on research projects who need to reference documents and perform calculations
- Learners exploring AI agent patterns and LangChain.js
- Developers building chatbot applications with multiple capabilities
- Anyone who needs a conversational interface to access diverse information sources

## 4. Core Features

### 4.1 Calculator Tool 🧮

**What it does:**
- Evaluates mathematical expressions of varying complexity
- Supports basic arithmetic, trigonometry, logarithms, and more

**Use cases:**
- "What is 25 * 47?"
- "Calculate the square root of 144"
- "What is sin(pi/2)?"

**Technical implementation:**
- Uses `mathjs` library for expression evaluation
- Returns formatted results with clear answers
- Handles errors gracefully for invalid expressions

### 4.2 Web Search Tool 🔍

**What it does:**
- Searches the internet for current information
- Returns summarized results with sources

**Use cases:**
- "What's the latest news about artificial intelligence?"
- "Who won the Super Bowl this year?"
- "What is the weather in New York?"

**Technical implementation:**
- Integrates with Tavily API for web search
- Returns AI-generated summaries and top result snippets
- Includes source URLs for verification

### 4.3 RAG (Document Search) Tool 📚

**What it does:**
- Performs semantic search over ingested documents
- Returns relevant passages with source attribution
- Enables question-answering based on private document collections

**Use cases:**
- "What do the documents say about grace and works?"
- "Summarize King Benjamin's teachings from the documents"
- "Find information about godly sorrow in the collection"

**Technical implementation:**
- Documents chunked and embedded at startup
- Semantic search using OpenAI embeddings
- Returns top 3 relevant chunks with source filenames and chunk indices
- In-memory vector store (MemoryVectorStore)

**Documents included (minimum 5):**
- 2025-11-04 Class (Guilt Gap).md
- 2025-10-30 Class (King Benjamin Part 2).md
- 2025-10-28 Class (King Benjamin).md
- 2025-10-23 Class (Grace vs Works).md
- 2025-10-21 Class (Godly Sorrow).md

### 4.4 Conversation Memory 💬

**What it does:**
- Maintains context across multiple conversation turns
- Enables follow-up questions that reference previous exchanges

**Use cases:**
- User: "What is 25 * 47?"
- Agent: "The result is 1175"
- User: "Now multiply that by 2" ← Memory enables this
- Agent: "2350"

**Technical implementation:**
- BufferMemory from LangChain
- Stores full conversation history
- Passed to agent on each interaction

### 4.5 Web User Interface 🖥️

**What it does:**
- Provides a chat-based web interface for interacting with the agent
- Displays conversation history
- Allows clearing conversation memory

**Features:**
- Real-time message exchange
- Visual indicators for user vs. agent messages
- Typing indicators during processing
- Suggestion chips for common queries
- Clear conversation history button

**Technical implementation:**
- Express.js server with REST API
- Vanilla HTML/CSS/JavaScript frontend
- POST /api/chat endpoint for messages
- POST /api/clear endpoint for memory reset

## 5. Technical Requirements

### 5.1 Technology Stack
- **Language**: TypeScript
- **Runtime**: Node.js
- **Framework**: LangChain.js
- **LLM**: OpenAI GPT-4 Turbo
- **Embeddings**: OpenAI text-embedding-3-small
- **Web Framework**: Express.js
- **Vector Store**: MemoryVectorStore (in-memory)
- **Logging**: Winston (structured logging)

### 5.2 Agent Pattern
- **Pattern**: ReAct (Reasoning + Acting)
- **Implementation**: `createReactAgent()` from LangChain
- **Prompt**: hwchase17/react from LangChain Hub

### 5.3 API Keys Required
- OpenAI API key (for LLM and embeddings)
- Tavily API key (for web search)

### 5.4 Logging Requirements
All tool calls must be logged with:
- Tool name
- Arguments passed
- Results returned
- Timestamp
- Structured format (JSON)

Logs should be written to:
- Console (with colors for development)
- File (`logs/combined.log` and `logs/error.log`)

### 5.5 Repository Requirements
- `.gitignore` configured (no secrets, no node_modules)
- Incremental git history (5+ meaningful commits)
- README.md with setup and usage instructions
- context.md for AI tools
- This PRD.md
- ROADMAP.md with progress tracking

## 6. User Stories

### US-1: Perform Calculations
**As a** user
**I want to** ask mathematical questions
**So that** I can get quick answers without opening a calculator

**Acceptance Criteria:**
- Agent correctly evaluates basic arithmetic (addition, subtraction, multiplication, division)
- Agent handles complex expressions (trigonometry, logarithms, roots)
- Agent provides clear, formatted answers
- Errors are handled gracefully with helpful messages

### US-2: Search the Web
**As a** user
**I want to** ask questions about current events or general knowledge
**So that** I can get up-to-date information from the internet

**Acceptance Criteria:**
- Agent searches the web using Tavily API
- Results include AI-generated summary
- Results include source URLs for verification
- Search errors are handled gracefully

### US-3: Search Documents
**As a** user
**I want to** ask questions about my document collection
**So that** I can quickly find relevant information without manual searching

**Acceptance Criteria:**
- Agent performs semantic search (not just keyword matching)
- Results include source attribution (filename, chunk index)
- Agent returns top 3 most relevant chunks
- Handles queries with no matching documents gracefully

### US-4: Maintain Conversation Context
**As a** user
**I want to** ask follow-up questions that reference previous messages
**So that** I can have natural, contextual conversations

**Acceptance Criteria:**
- Agent remembers previous questions and answers
- Agent can reference "that", "it", "the previous result", etc.
- Conversation history can be cleared manually
- Memory persists for the duration of the session

### US-5: Use Web Interface
**As a** user
**I want to** interact with the agent through a web browser
**So that** I have an intuitive, user-friendly experience

**Acceptance Criteria:**
- Web interface loads at http://localhost:3000
- Messages display clearly (user vs. agent)
- Input field is easy to use
- Clear history button works
- Suggestion chips provide quick example queries

## 7. Success Criteria

The project is considered successful when:

1. ✅ All three tools work correctly (calculator, web search, document search)
2. ✅ Agent uses ReAct pattern to select appropriate tools
3. ✅ Conversation memory enables follow-up questions
4. ✅ Web UI provides smooth chat experience
5. ✅ Structured logging captures all tool interactions
6. ✅ At least 5 documents are ingested and searchable
7. ✅ Source attribution is included in document search results
8. ✅ Repository has proper infrastructure (gitignore, README, docs)
9. ✅ Git history shows incremental development (5+ commits)
10. ✅ Demo video showcases all features

## 8. Out of Scope (for MVP)

- Streaming responses (stretch goal)
- Persistent vector store (stretch goal)
- 4th custom tool (stretch goal)
- User authentication
- Multi-user support
- Advanced error recovery
- Mobile-responsive design optimization
- Dark mode
- Export conversation history

## 9. Future Enhancements

### Phase 2 (Stretch Goals)
- Streaming responses in web UI
- Persistent Qdrant vector store
- 4th custom tool (e.g., weather, currency conversion)
- Agent proposal document

### Phase 3 (Post-MVP)
- User authentication
- Conversation persistence across sessions
- Advanced RAG with re-ranking
- Hybrid search (vector + keyword)
- Multi-modal support (images, PDFs)
- API endpoint for external integrations

## 10. Metrics for Success

- **Functionality**: 100% of core features working
- **Tool selection**: Agent chooses correct tool >90% of the time
- **Response time**: <10 seconds for typical queries
- **Error rate**: <5% of queries result in errors
- **Documentation quality**: Clear README, all docs present
- **Git history**: 5+ commits showing logical progression

## 11. Risks and Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| API rate limits (OpenAI/Tavily) | High | Use environment variables for keys; document rate limits |
| Agent selects wrong tool | Medium | Test with diverse queries; improve tool descriptions |
| Memory overflow with long conversations | Low | BufferMemory is sufficient for demo; note limitation in docs |
| Documents not loading | High | Add error handling; validate file paths at startup |
| Web search fails | Medium | Graceful error messages; suggest retrying |

## 12. Timeline

This project follows the roadmap in ROADMAP.md with 6 phases:
1. Setup & Infrastructure (completed)
2. Tools Implementation (completed)
3. Agent Integration (completed)
4. Web UI (completed)
5. Polish & Documentation (in progress)
6. Testing & Demo (upcoming)

Total estimated time: 8-12 hours for A-level completion.
