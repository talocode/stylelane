from __future__ import annotations
import json, os, urllib.error, urllib.request
from typing import Any

class StyleLaneError(Exception):
    def __init__(self, message: str, *, status: int | None = None) -> None:
        super().__init__(message)
        self.status = status

class StyleLaneClient:
    def __init__(self, api_key: str | None = None, base_url: str | None = None, *, timeout: float = 60.0) -> None:
        self.api_key = api_key or os.environ.get("TALOCODE_API_KEY")
        self.base_url = (base_url or os.environ.get("TALOCODE_BASE_URL") or "https://api.talocode.site").rstrip("/")
        self.timeout = timeout

    def _headers(self) -> dict[str, str]:
        h = {"Content-Type": "application/json"}
        if self.api_key: h["Authorization"] = f"Bearer {self.api_key}"
        return h

    def _request(self, method: str, path: str, body: dict[str, Any] | None = None) -> dict[str, Any]:
        data = json.dumps(body).encode() if body is not None else None
        req = urllib.request.Request(f"{self.base_url}{path}", data=data, headers=self._headers(), method=method)
        try:
            with urllib.request.urlopen(req, timeout=self.timeout) as resp:
                raw = resp.read().decode()
                return json.loads(raw) if raw else {}
        except urllib.error.HTTPError as e:
            msg = str(e)
            try:
                d = json.loads(e.read().decode()); err = d.get("error")
                msg = err if isinstance(err, str) else (err or {}).get("message", msg)
            except Exception: pass
            raise StyleLaneError(msg, status=e.code) from e

    def health(self): return self._request("GET", "/v1/stylelane/health")
    def pricing(self): return self._request("GET", "/v1/stylelane/pricing")
    def capabilities(self): return self._request("GET", "/v1/stylelane/capabilities")
    def generate(self, project_name: str | None = None, language: str | None = None, **kw: Any):
        body = dict(kw)
        if project_name: body["projectName"] = project_name
        if language: body["language"] = language
        if "test_command" in body:
            body["testCommand"] = body.pop("test_command")
        return self._request("POST", "/v1/stylelane/generate", body)
    def check(self, text: str, **kw: Any):
        return self._request("POST", "/v1/stylelane/check", {"text": text, **kw})

def create_stylelane_client(api_key: str | None = None, base_url: str | None = None, **kw: Any) -> StyleLaneClient:
    return StyleLaneClient(api_key=api_key, base_url=base_url, **kw)
