# Demo Video Guide

## Overview
Create a **2-minute unedited screen recording** demonstrating your multi-tool AI agent in action.

## Requirements
- ⏱️ **Duration**: ~2 minutes (can be slightly shorter/longer)
- 🎬 **Format**: Screen recording (unedited is fine!)
- 📹 **What to show**: Web UI with actual interactions
- 🎯 **Goal**: Demonstrate all tools and key features

## Recording Tools

Choose any screen recording software:
- **Mac**: QuickTime Player (File → New Screen Recording)
- **Windows**: Xbox Game Bar (Win + G)
- **Cross-platform**: OBS Studio, Loom, ScreenPal

## Suggested Script (2 minutes)

### Part 1: Introduction (15 seconds)
1. Open browser to `http://localhost:3000`
2. Show the chat interface
3. Briefly show the three tools displayed (Calculator, Web Search, Document Search)

**Optional narration**: "This is my multi-tool AI agent built with LangChain.js. It has three tools: calculator, web search, and document search with RAG."

---

### Part 2: Calculator Tool (20 seconds)
1. Type: `What is 25 * 47?`
2. Press Send
3. Wait for response showing the calculation result
4. Optionally try another: `Calculate sqrt(144)`

**What this shows**: Calculator tool working correctly

---

### Part 3: Web Search Tool (25 seconds)
1. Type: `What's the latest news about artificial intelligence?`
2. Press Send
3. Wait for response with web search results and sources
4. Show that sources/URLs are included in the response

**What this shows**: Web search tool using Tavily API

---

### Part 4: RAG Tool with Source Attribution (30 seconds)
1. Type: `What do the documents say about grace and works?`
2. Press Send
3. Wait for response
4. **Point out** or highlight the source attribution in the response (filename, chunk index)

**Optional**: Ask a second document question to show variety

**What this shows**:
- RAG tool searching documents
- Source attribution working correctly
- 5+ documents are ingested

---

### Part 5: Conversation Memory (25 seconds)
1. Type: `What is 100 + 50?`
2. Press Send, get answer (150)
3. Type follow-up: `Now multiply that by 2`
4. Press Send, get answer (300)

**What this shows**:
- Agent remembers previous conversation
- Multi-turn context is working

---

### Part 6: Optional - Clear Memory (5 seconds)
1. Click "Clear History" button
2. Show conversation cleared
3. Optionally type a new message to show fresh start

**What this shows**: Memory management working

---

## Tips for a Great Demo

### Do's ✅
- ✅ Start with the web UI already loaded
- ✅ Show actual responses from the agent
- ✅ Demonstrate each of the three tools
- ✅ Show conversation memory with a follow-up question
- ✅ Point out source attribution in RAG responses
- ✅ Keep it simple and clear

### Don'ts ❌
- ❌ Don't edit the video (unedited is acceptable and expected)
- ❌ Don't worry about perfect narration (optional anyway)
- ❌ Don't spend time explaining code or architecture
- ❌ Don't show error cases (unless recovering from them)
- ❌ Don't rush - it's okay if responses take a few seconds

## Quick Test Queries

Use these tested queries for reliable demos:

**Calculator:**
- `What is 25 * 47?` → 1175
- `Calculate sqrt(144)` → 12
- `What is (5 * 3) + 2?` → 17

**Web Search:**
- `What's the latest news about artificial intelligence?`
- `What is the weather in New York?`
- `Who is the current president of France?`

**Document Search (adjust to your documents):**
- `What do the documents say about grace and works?`
- `Summarize King Benjamin's teachings`
- `What does the collection say about godly sorrow?`

**Conversation Memory:**
- First: `What is 100 + 50?`
- Then: `Multiply that by 2`
- Or: `Now divide it by 3`

## Recording Checklist

Before you start recording:

- [ ] Server is running (`npm run web`)
- [ ] Browser is open to `http://localhost:3000`
- [ ] You've tested all queries work correctly
- [ ] Screen recording software is ready
- [ ] Close unnecessary apps/notifications
- [ ] Clear any previous conversation in the UI

## Example Flow (Copy-Paste Ready)

Open this file during recording and copy-paste these queries:

```
What is 25 * 47?
```

```
What's the latest news about artificial intelligence?
```

```
What do the documents say about grace and works?
```

```
What is 100 + 50?
```

```
Multiply that by 2
```

## After Recording

1. **Review the video** - Make sure all tools were demonstrated
2. **Check the length** - Should be around 2 minutes
3. **Verify audio/visual quality** - Should be clear and visible
4. **Upload** - To YouTube (unlisted), Google Drive, or video platform
5. **Add link to README.md** - Update the demo video section

## What Graders Look For

✅ All three tools demonstrated (calculator, web search, RAG)
✅ Source attribution visible in RAG results
✅ Conversation memory working (follow-up question)
✅ Web UI functional and responsive
✅ Agent selecting appropriate tools for questions

## Common Pitfalls to Avoid

❌ Forgetting to show source attribution in RAG responses
❌ Not demonstrating conversation memory
❌ Only showing one or two tools
❌ Video too long (>3 minutes)
❌ Screen too small/text unreadable

## Final Tips

- **Practice run**: Do a test recording first
- **Time it**: Make sure you can fit everything in ~2 minutes
- **Backup plan**: If a tool fails during recording, have an alternative query ready
- **Confidence**: Unedited means mistakes are okay - just keep going!

---

**Good luck with your demo! 🎥**

Remember: The goal is to show that your agent works, not to create a perfect video. Keep it simple, demonstrate all features, and you'll do great!
