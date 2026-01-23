from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import os
import shutil

from app.market_gap_scanner import (
    scan_all_markets,
    scan_orange_book_only,
    scan_purple_book_only
)

app = FastAPI(
    title="Gold Rush - FDA Market Gap Scanner",
    description="Gamified discovery of drug market opportunities",
    version="1.0.0"
)

# Disable CORS. Do not remove this for full-stack development.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

# Data directory for sample/uploaded files
DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data")


class MarketOpportunity(BaseModel):
    source: str
    brand_name: str
    ingredient: str
    type: str
    competitors: int
    score: int
    status: str


class ScanResponse(BaseModel):
    opportunities: List[MarketOpportunity]
    total_count: int
    biologics_count: int
    small_molecules_count: int


@app.get("/healthz")
async def healthz():
    return {"status": "ok"}


@app.get("/api/opportunities", response_model=ScanResponse)
async def get_opportunities(filter_type: Optional[str] = None):
    """
    Get all market gap opportunities.
    
    Args:
        filter_type: Optional filter - 'biologics', 'generics', or None for all
    
    Returns:
        List of market opportunities with counts
    """
    orange_products = os.path.join(DATA_DIR, "orange_products.txt")
    orange_patents = os.path.join(DATA_DIR, "orange_patents.txt")
    purple_book = os.path.join(DATA_DIR, "purple_book.csv")
    
    # Check if data files exist
    if not os.path.exists(orange_products) or not os.path.exists(orange_patents):
        raise HTTPException(
            status_code=404, 
            detail="Orange Book data files not found"
        )
    if not os.path.exists(purple_book):
        raise HTTPException(
            status_code=404, 
            detail="Purple Book data file not found"
        )
    
    try:
        df = scan_all_markets(orange_products, orange_patents, purple_book)
        
        if df.empty:
            return ScanResponse(
                opportunities=[],
                total_count=0,
                biologics_count=0,
                small_molecules_count=0
            )
        
        opportunities = df.to_dict('records')
        
        # Apply filter if specified
        if filter_type == 'biologics':
            opportunities = [o for o in opportunities if o['type'] == 'Biologic']
        elif filter_type == 'generics':
            opportunities = [o for o in opportunities if o['type'] == 'Small Molecule']
        
        biologics_count = len([o for o in opportunities if o['type'] == 'Biologic'])
        small_molecules_count = len([o for o in opportunities if o['type'] == 'Small Molecule'])
        
        return ScanResponse(
            opportunities=opportunities,
            total_count=len(opportunities),
            biologics_count=biologics_count,
            small_molecules_count=small_molecules_count
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/opportunities/orange-book", response_model=ScanResponse)
async def get_orange_book_opportunities():
    """Get only Orange Book (small molecule) opportunities."""
    orange_products = os.path.join(DATA_DIR, "orange_products.txt")
    orange_patents = os.path.join(DATA_DIR, "orange_patents.txt")
    
    if not os.path.exists(orange_products) or not os.path.exists(orange_patents):
        raise HTTPException(
            status_code=404, 
            detail="Orange Book data files not found"
        )
    
    try:
        df = scan_orange_book_only(orange_products, orange_patents)
        
        if df.empty:
            return ScanResponse(
                opportunities=[],
                total_count=0,
                biologics_count=0,
                small_molecules_count=0
            )
        
        opportunities = df.to_dict('records')
        
        return ScanResponse(
            opportunities=opportunities,
            total_count=len(opportunities),
            biologics_count=0,
            small_molecules_count=len(opportunities)
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/opportunities/purple-book", response_model=ScanResponse)
async def get_purple_book_opportunities():
    """Get only Purple Book (biologic) opportunities."""
    purple_book = os.path.join(DATA_DIR, "purple_book.csv")
    
    if not os.path.exists(purple_book):
        raise HTTPException(
            status_code=404, 
            detail="Purple Book data file not found"
        )
    
    try:
        df = scan_purple_book_only(purple_book)
        
        if df.empty:
            return ScanResponse(
                opportunities=[],
                total_count=0,
                biologics_count=0,
                small_molecules_count=0
            )
        
        opportunities = df.to_dict('records')
        
        return ScanResponse(
            opportunities=opportunities,
            total_count=len(opportunities),
            biologics_count=len(opportunities),
            small_molecules_count=0
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/upload/orange-book")
async def upload_orange_book(
    products_file: UploadFile = File(...),
    patents_file: UploadFile = File(...)
):
    """Upload Orange Book data files."""
    try:
        products_path = os.path.join(DATA_DIR, "orange_products.txt")
        patents_path = os.path.join(DATA_DIR, "orange_patents.txt")
        
        with open(products_path, "wb") as f:
            shutil.copyfileobj(products_file.file, f)
        
        with open(patents_path, "wb") as f:
            shutil.copyfileobj(patents_file.file, f)
        
        return {"message": "Orange Book files uploaded successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/upload/purple-book")
async def upload_purple_book(file: UploadFile = File(...)):
    """Upload Purple Book CSV file."""
    try:
        purple_path = os.path.join(DATA_DIR, "purple_book.csv")
        
        with open(purple_path, "wb") as f:
            shutil.copyfileobj(file.file, f)
        
        return {"message": "Purple Book file uploaded successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
