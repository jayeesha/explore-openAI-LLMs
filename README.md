# OpenAI Experiments with Node.js

A collection of hands-on experiments exploring the OpenAI API and LangChain in Node.js — covering conversational AI, function calling, RAG pipelines, and semantic search.

## Experiments

### 1. Basic Chat Completion (`index.js`)
A minimal example of calling the OpenAI Chat Completions API with a system prompt and a user message.

```bash
npm start
```

---

### 2. Interactive CLI Chatbot (`chat.js`)
A multi-turn conversational chatbot in the terminal. Maintains full conversation history across turns.

```bash
npm run chat
```

Type `exit` to end the session.

---

### 3. Function Calling — Math Calculator (`functions.js`)
Demonstrates OpenAI's function calling feature. The model decides when to invoke a `calculate` function and interprets the result to answer math questions.

```bash
npm run functions "What is 12% of 550 plus the square root of 144?"
```

---

### 4. RAG Pipeline — Document Q&A (`documentQA.js`)
A Retrieval-Augmented Generation (RAG) pipeline that answers questions grounded in two sources:
- A YouTube video transcript
- A local PDF document

Uses LangChain for document loading, text splitting, and vector storage (in-memory), with OpenAI Embeddings for semantic retrieval.

```bash
npm run rag "What are the main topics covered?"
```

---

### 5. Semantic Search — Movie Recommendations (`search.js`)
A semantic movie recommendation engine. Queries are embedded and matched against a movie database using cosine similarity — no keyword matching required.

```bash
npm run search "a thriller that keeps you on edge"
```

---

## Stack

- [OpenAI Node.js SDK](https://github.com/openai/openai-node)
- [LangChain.js](https://js.langchain.com/) — document loaders, text splitters, vector stores
- Node.js (ES Modules)

## Setup

```bash
git clone https://github.com/your-username/openai-experiments
cd openai-experiments
npm install
cp .env.example .env
# Add your OpenAI API key to .env
```

Your `.env` file:

```
OPENAI_API_KEY=your_openai_api_key_here
```
