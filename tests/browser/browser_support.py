"""Shared browser options for the local regression suite."""
import os

BASE = os.environ.get("UFC_TEST_BASE_URL", "http://127.0.0.1:8764").rstrip("/")

def chromium_options():
    path = os.environ.get("UFC_TEST_CHROMIUM_PATH")
    return {"executable_path": path} if path else {}
