"""Agent tools for the demo locker. Python 3 only. Set LOCKER_URL and LOCKER_API_KEY."""
import json, os, urllib.request

def _get(path):
    req = urllib.request.Request(os.environ["LOCKER_URL"].rstrip("/") + path,
                                 headers={"x-api-key": os.environ["LOCKER_API_KEY"]})
    with urllib.request.urlopen(req, timeout=15) as r:
        return json.load(r)

def list_people():
    return _get("/v1/people")

def list_documents(person: int):
    return _get(f"/v1/documents?person={person}")

def get_document(doc_id: str):
    return _get(f"/v1/documents/{doc_id}")

if __name__ == "__main__":
    print(list_people())
    print(list_documents(0))
