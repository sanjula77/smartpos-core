from fastapi import FastAPI

app = FastAPI(title="SmartPOS Local API", version="1.0.0")

@app.get("/api/v1/health")
async def health_check():
    return {"status": "ok", "message": "SmartPOS Backend is running offline."}