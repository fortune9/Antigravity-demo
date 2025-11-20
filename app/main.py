from fastapi import FastAPI, UploadFile, File, HTTPException, Form
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path
from app.ocr import ocr_processor

app = FastAPI(title="Deep Learning OCR Web App")

# Mount static files
app.mount("/static", StaticFiles(directory="app/static"), name="static")

# CORS (allow all for simplicity in this demo)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def read_index():
    return FileResponse("app/templates/index.html")


@app.post("/api/ocr")
async def ocr_endpoint(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        text = ocr_processor.process_image(contents)
        return JSONResponse(content={"text": text})
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/save")
async def save_text(text: str = Form(...), filename: str = Form("recognized_text.txt")):
    try:
        # In a real web app, we would stream this back as a download.
        # For this demo, we'll create a temporary file and return it.
        temp_file = Path(f"temp_{filename}")
        with open(temp_file, "w", encoding="utf-8") as f:
            f.write(text)

        return FileResponse(
            path=temp_file,
            filename=filename,
            media_type="application/octet-stream",
            background=None,  # In production, use a background task to cleanup
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
