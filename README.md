# Hassan Nfissi – Portfolio Chatbot

A RAG (Retrieval-Augmented Generation) chatbot for my portfolio website. Visitors can chat with an AI version of me that answers questions about my background, projects, and skills.

## Stack

| Layer | Tech |
|-------|------|
| Backend | FastAPI (Python) |
| Vector store | ChromaDB (local) |
| Embeddings | `sentence-transformers/all-MiniLM-L6-v2` (local, no API key) |
| LLM | Groq API – `llama-3.1-8b-instant` |
| Frontend | React + Vite + Framer Motion |
| Deployment | Docker |

## Project structure

```
portfolio-chatbot/
├── main.py              # FastAPI backend
├── requirements.txt
├── Dockerfile
├── .dockerignore
├── knowledge/           # Markdown files loaded into the vector store
│   ├── about.md
│   ├── education.md
│   ├── experience.md
│   ├── projects.md
│   └── skills.md
└── frontend/            # React chat UI
    └── src/
```

## Local development

### Backend

```bash
# 1. Create and activate a virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Set your Groq API key
echo "GROQ_API_KEY=your-groq-key-here" > .env

# 4. Run
uvicorn main:app --reload
```

API will be available at `http://localhost:8000`. Swagger docs at `/docs`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

UI will be available at `http://localhost:5173`.

## Production (Docker)

```bash
# 1. Set your Groq API key
echo "GROQ_API_KEY=your-groq-key-here" > .env

# 2. Build and run
docker compose up -d --build
```

First run downloads the embedding model (~90 MB) — takes a few minutes.

```bash
# Health check
curl http://localhost:8000/health

# Test the chat
curl -X POST http://localhost:8000/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Tell me about your PFE project"}'
```

## Add or update knowledge

Edit any `.md` file in `./knowledge/` and restart the container:

```bash
docker compose restart chatbot
```

## API reference

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Check API + vectorstore status |
| POST | `/chat` | Send a message (supports `history` array) |
| GET | `/docs` | Swagger UI |

### Chat request format

```json
{
  "message": "What's your tech stack?",
  "history": [
    { "role": "user", "content": "Tell me about yourself" },
    { "role": "assistant", "content": "I'm Hassan..." }
  ]
}
```

## Nginx + HTTPS (optional, VPS deployment)

```nginx
server {
    listen 80;
    server_name chatbot.yourdomain.com;

    location / {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

```bash
certbot --nginx -d chatbot.yourdomain.com
```
