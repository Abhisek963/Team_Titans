import urllib.request
import json
import sys

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

BASE_URL = "http://localhost:8000/api/v1"

endpoints_to_test = [
    ("POST", "/auth/login", {"email": "member3@vibeforge.ai", "password": "password123"}, "Auth Login"),
    ("POST", "/auth/register", {"name": "Test User", "email": "testuser_verify@vibeforge.ai", "password": "password123"}, "Auth Register"),
    ("GET", "/dashboard/metrics", None, "Dashboard Metrics"),
    ("GET", "/dashboard/activity", None, "Dashboard Activity"),
    ("GET", "/dashboard/notifications", None, "Dashboard Notifications"),
    ("POST", "/chat", {"query": "Why was authentication changed?"}, "Chat RAG Query"),
    ("GET", "/upload/history", None, "Upload History"),
    ("POST", "/github/connect", {"organization": "TeamTitansAI"}, "GitHub Connect"),
    ("GET", "/github/repositories", None, "GitHub Repositories"),
    ("POST", "/github/sync", {"repo_name": "company-memory-ai"}, "GitHub Sync"),
    ("POST", "/slack/connect", {"workspace_name": "Vibeforge"}, "Slack Connect"),
    ("POST", "/slack/sync", {"channel": "architecture"}, "Slack Sync"),
    ("POST", "/email/connect", {"server": "imap.vibeforge.ai"}, "Email Connect"),
    ("POST", "/email/sync", {"folder": "Engineering-Discussions"}, "Email Sync"),
    ("GET", "/graph", None, "Knowledge Graph Overview"),
    ("GET", "/graph/status", None, "Graph Connection Status"),
    ("GET", "/search?q=auth", None, "Global Search GET Query"),
    ("POST", "/search/", {"q": "jwt", "category": "all"}, "Global Search POST Query"),
    ("POST", "/search", {"query": "database", "category": "commits"}, "Global Search POST Query (No Slash)"),
    ("GET", "/settings", None, "Get Settings"),
    ("PUT", "/settings", {"company_name": "Vibeforge AI"}, "Update Settings"),
    ("GET", "/users", None, "Admin Get Users"),
    ("GET", "/projects", None, "Projects List"),
    ("GET", "/projects/neural-sync-v4", None, "Project Detail"),
]


passed = 0
failed = 0

print("==================================================")
print("🚀 RUNNING END-TO-END BACKEND API VERIFICATION")
print("==================================================")

# Check if live server is running
server_running = False
try:
    with urllib.request.urlopen("http://localhost:8000/api/health", timeout=0.5) as resp:
        if resp.status == 200:
            server_running = True
except Exception:
    server_running = False

if server_running:
    print("ℹ️ Testing against live server running at http://localhost:8000")
    for method, path, body, name in endpoints_to_test:
        url = f"{BASE_URL}{path}"
        headers = {"Content-Type": "application/json"}
        data = json.dumps(body).encode("utf-8") if body else None
        req = urllib.request.Request(url, data=data, headers=headers, method=method)
        try:
            with urllib.request.urlopen(req, timeout=5) as response:
                status = response.status
                if status in (200, 201):
                    print(f"✅ PASS [{status}] {name:<30} -> {path}")
                    passed += 1
                else:
                    print(f"❌ FAIL [{status}] {name:<30} -> {path}")
                    failed += 1
        except Exception as e:
            print(f"❌ FAIL {name:<30} -> {path} : {e}")
            failed += 1
else:
    print("ℹ️ Live server offline; testing using FastAPI TestClient")
    from fastapi.testclient import TestClient
    from main import app
    client = TestClient(app)

    for method, path, body, name in endpoints_to_test:
        full_path = f"/api/v1{path}"
        try:
            if method == "GET":
                res = client.get(full_path)
            elif method == "POST":
                res = client.post(full_path, json=body)
            elif method == "PUT":
                res = client.put(full_path, json=body)
            elif method == "DELETE":
                res = client.delete(full_path)
            else:
                res = client.request(method, full_path, json=body)

            if res.status_code in (200, 201):
                print(f"✅ PASS [{res.status_code}] {name:<30} -> {full_path}")
                passed += 1
            else:
                print(f"❌ FAIL [{res.status_code}] {name:<30} -> {full_path}")
                failed += 1
        except Exception as e:
            print(f"❌ FAIL {name:<30} -> {full_path} : {e}")
            failed += 1

print("==================================================")
print(f"VERIFICATION COMPLETE: {passed} PASSED, {failed} FAILED")
print("==================================================")

if failed > 0:
    sys.exit(1)
