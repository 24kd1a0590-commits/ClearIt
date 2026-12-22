from fastapi import UploadFile, File, HTTPException
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import pymupdf
from fastapi import UploadFile, File, HTTPException


app = FastAPI(
    title="ClearIt API",
    description="AI-powered document action assistant",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Welcome to ClearIt API"}

@app.get("/health")
def health():
    return {"status": "healthy"}

@app.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed"
        )

    content = await file.read()

    try:
        pdf = pymupdf.open(
            stream=content,
            filetype="pdf"
        )

        extracted_text = ""

        for page in pdf:
            extracted_text += page.get_text() + "\n"

        page_count = len(pdf)
        pdf.close()

        if not extracted_text.strip():
            raise HTTPException(
                status_code=422,
                detail="No readable text found in this PDF. It may be scanned."
            )

        return {
            "message": "PDF uploaded and text extracted successfully",
            "filename": file.filename,
            "content_type": file.content_type,
            "size": len(content),
            "status": "uploaded",
            "page_count": page_count,
            "character_count": len(extracted_text),
            "extracted_text": extracted_text
        }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Unable to read PDF: {str(e)}"
        )
