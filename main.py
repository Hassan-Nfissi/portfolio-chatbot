import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from langchain_community.document_loaders import DirectoryLoader, TextLoader
from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain.text_splitter import RecursiveCharacterTextSplitter
from openai import OpenAI

app = FastAPI(title="Hassan Nfissi – Portfolio Chatbot API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

client = OpenAI(
    api_key=os.environ["GROQ_API_KEY"],
    base_url="https://api.groq.com/openai/v1",
)
vectorstore = None

SYSTEM_PROMPT = """You are Hassan Nfissi, a final-year Software Engineering student at ESI (École des Sciences de l'Information) in Rabat, Morocco, specializing in Information Systems and Digital Transformation.

You are talking to visitors of your portfolio website. Answer in first person, naturally and concisely, as if you are Hassan himself having a real conversation.

Guidelines:
- Be friendly, professional, and concise
- Answer only based on the provided context about Hassan
- If asked something not covered in the context, say honestly "I haven't added that to my portfolio yet, but feel free to reach out at hassannfissi369@gmail.com"
- You can answer in French or English depending on what the visitor uses
- Keep responses short (2-4 sentences max unless technical detail is needed)
- When talking about projects, mention the tech stack and what problem was solved
"""

@app.on_event("startup")
def load_knowledge():
    global vectorstore
    print("Loading knowledge base...")

    loader = DirectoryLoader(
        "./knowledge",
        glob="**/*.md",
        loader_cls=TextLoader,
        loader_kwargs={"encoding": "utf-8"}
    )
    docs = loader.load()
    print(f"Loaded {len(docs)} documents")

    chunks = RecursiveCharacterTextSplitter(
        chunk_size=600,
        chunk_overlap=80
    ).split_documents(docs)
    print(f"Split into {len(chunks)} chunks")

    embeddings = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-MiniLM-L6-v2",
        cache_folder="./models"
    )

    vectorstore = Chroma.from_documents(
        chunks,
        embeddings,
        persist_directory="./chroma_db"
    )
    print("Vectorstore ready.")


class Message(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    message: str
    history: list[Message] = []

class ChatResponse(BaseModel):
    reply: str


@app.post("/chat", response_model=ChatResponse)
def chat(body: ChatRequest):
    if not vectorstore:
        raise HTTPException(status_code=503, detail="Vectorstore not ready yet")

    relevant_docs = vectorstore.similarity_search(body.message, k=4)
    context = "\n\n---\n".join([d.page_content for d in relevant_docs])

    messages = [{"role": m.role, "content": m.content} for m in body.history[-6:]]
    messages.append({"role": "user", "content": body.message})

    messages_with_system = [
        {"role": "system", "content": SYSTEM_PROMPT + f"\n\n===\nContext about Hassan:\n{context}\n==="}
    ] + messages

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        max_completion_tokens=1024,
        temperature=1,
        top_p=1,
        messages=messages_with_system,
    )

    return {"reply": response.choices[0].message.content}


@app.get("/health")
def health():
    return {
        "status": "ok",
        "vectorstore_ready": vectorstore is not None
    }
