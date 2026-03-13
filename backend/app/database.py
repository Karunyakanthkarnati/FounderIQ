"""Firebase Firestore database initialization."""
import os
import firebase_admin
from firebase_admin import credentials, firestore
from app.config import settings

# Force gRPC to use IPv4 to avoid IPv6 connectivity issues on Windows
os.environ.setdefault("GRPC_DNS_RESOLVER", "native")
os.environ.setdefault("GRPC_ARG_DNS_ENABLE_SRV_QUERIES", "false")

db = None


def init_firebase():
    """Initialize Firebase Admin SDK and Firestore client."""
    global db
    if not firebase_admin._apps:
        cred = credentials.Certificate(settings.FIREBASE_CREDENTIALS)
        firebase_admin.initialize_app(cred)
    db = firestore.client()
    return db


def get_db():
    """Return the Firestore client instance."""
    global db
    if db is None:
        init_firebase()
    return db
