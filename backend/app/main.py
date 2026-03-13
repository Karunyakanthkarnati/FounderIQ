"""FastAPI application entry point."""
import os
import logging

# Force gRPC to use native DNS resolver (IPv4) to avoid IPv6 connection issues
os.environ.setdefault("GRPC_DNS_RESOLVER", "native")

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import init_firebase
from app.routes import router
from app.config import settings

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)

logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize Firebase on startup."""
    logger.info("Initializing Firebase...")
    init_firebase()
    logger.info("Firebase initialized")
    yield
    logger.info("Shutting down...")


app = FastAPI(
    title="AI Startup Idea Validator",
    description="Evaluate startup ideas using AI-powered market research, competitor analysis, and feasibility metrics",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)


@app.get("/")
async def root():
    return {
        "name": "AI Startup Idea Validator",
        "version": "1.0.0",
        "status": "running",
        "docs": "/docs",
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=True,
        timeout_keep_alive=300,  # 5 min keep-alive for long analysis requests
    )
