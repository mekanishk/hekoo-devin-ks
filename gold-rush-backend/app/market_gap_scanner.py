import pandas as pd
from datetime import datetime
from typing import List, Dict, Any


def scan_all_markets(
    orange_products_path: str,
    orange_patents_path: str,
    purple_book_path: str
) -> pd.DataFrame:
    """
    Scan Orange Book and Purple Book data to find market gap opportunities.
    
    Args:
        orange_products_path: Path to Orange Book products file (tilde-delimited)
        orange_patents_path: Path to Orange Book patents file (tilde-delimited)
        purple_book_path: Path to Purple Book CSV file
    
    Returns:
        DataFrame with market gap opportunities sorted by score
    """
    results: List[Dict[str, Any]] = []
    today = datetime.now()

    # ==========================================
    # LOGIC 1: ORANGE BOOK (Small Molecules)
    # ==========================================
    print("Scanning Orange Book...")
    df_prod = pd.read_csv(
        orange_products_path, 
        sep='~', 
        encoding='latin1', 
        on_bad_lines='skip'
    )
    df_pat = pd.read_csv(
        orange_patents_path, 
        sep='~', 
        encoding='latin1', 
        on_bad_lines='skip'
    )

    # Clean columns
    df_prod.columns = [c.strip() for c in df_prod.columns]
    df_pat.columns = [c.strip() for c in df_pat.columns]

    # Identify RLDs (Reference Listed Drugs) vs Generics
    # RLD = 1, Active Status = RX/OTC
    active_rlds = df_prod[
        (df_prod['RLD'] == 1) & 
        (df_prod['Type'].isin(['RX', 'OTC']))
    ]
    
    # Get Patent Expiry
    df_pat['Patent_Expire_Date_Text'] = pd.to_datetime(
        df_pat['Patent_Expire_Date_Text'], 
        errors='coerce'
    )
    latest_patents = df_pat.groupby(
        ['Appl_No', 'Product_No']
    )['Patent_Expire_Date_Text'].max().reset_index()
    
    # Merge
    rld_status = pd.merge(
        active_rlds, 
        latest_patents, 
        on=['Appl_No', 'Product_No'], 
        how='left'
    )
    
    # Filter for Expired/No Patent
    orange_gaps = rld_status[
        (rld_status['Patent_Expire_Date_Text'] < today) | 
        (rld_status['Patent_Expire_Date_Text'].isna())
    ]

    for idx, row in orange_gaps.iterrows():
        # Check for Competition (Generics with same Ingredient + Form)
        # Exclude the RLD's own application number
        competitors = df_prod[
            (df_prod['Ingredient'] == row['Ingredient']) &
            (df_prod['DF;Route'] == row['DF;Route']) &
            (df_prod['Appl_No'] != row['Appl_No'])
        ]
        
        comp_count = competitors['Appl_No'].nunique()
        
        if comp_count == 0:
            results.append({
                "source": "Orange Book",
                "brand_name": row['Trade_Name'],
                "ingredient": row['Ingredient'],
                "type": "Small Molecule",
                "competitors": 0,
                "score": 100,
                "status": "GOLD RUSH"
            })

    # ==========================================
    # LOGIC 2: PURPLE BOOK (Biologics)
    # ==========================================
    print("Scanning Purple Book...")
    # Load Purple Book CSV
    df_bio = pd.read_csv(purple_book_path)
    
    # Clean standard column names
    df_bio.columns = [c.strip() for c in df_bio.columns]
    
    # Filter for Active products
    if 'Product Status' in df_bio.columns:
        df_bio = df_bio[df_bio['Product Status'] == 'Active']
    
    # Split into Reference Products (351(a)) and Biosimilars (351(k))
    license_col = 'License Type' if 'License Type' in df_bio.columns else 'Bla Type'
    
    refs = df_bio[df_bio[license_col] == '351(a)']
    biosims = df_bio[df_bio[license_col] == '351(k)']
    
    for idx, row in refs.iterrows():
        # Check Exclusivity Date (if present)
        is_expired = True
        excl_date_str = str(row.get('Exclusivity Expiration Date', ''))
        
        if excl_date_str and excl_date_str.lower() != 'nan':
            try:
                excl_date = pd.to_datetime(excl_date_str)
                if excl_date > today:
                    is_expired = False
            except Exception:
                pass  # If date parse fails, assume expired/unknown for now
        
        if is_expired:
            # Check for Biosimilar Competition (Same 'Proper Name')
            my_ingredient = row['Proper Name']
            
            # Find biosimilars matching this ingredient
            my_competitors = biosims[biosims['Proper Name'] == my_ingredient]
            comp_count = len(my_competitors)
            
            # SCORING (Biologics are worth more, so prioritize them)
            score = 0
            if comp_count == 0:
                score = 110  # Bonus score for Biologics!
            elif comp_count < 2:
                score = 85
            
            if score > 0:
                results.append({
                    "source": "Purple Book",
                    "brand_name": row['Proprietary Name'],
                    "ingredient": row['Proper Name'],
                    "type": "Biologic",
                    "competitors": comp_count,
                    "score": score,
                    "status": "BIOLOGIC GOLD"
                })

    # Return combined sorted list
    if results:
        return pd.DataFrame(results).sort_values(
            by='score', 
            ascending=False
        ).head(50)
    return pd.DataFrame(results)


def scan_orange_book_only(
    orange_products_path: str,
    orange_patents_path: str
) -> pd.DataFrame:
    """Scan only Orange Book data for small molecule opportunities."""
    results: List[Dict[str, Any]] = []
    today = datetime.now()

    print("Scanning Orange Book...")
    df_prod = pd.read_csv(
        orange_products_path, 
        sep='~', 
        encoding='latin1', 
        on_bad_lines='skip'
    )
    df_pat = pd.read_csv(
        orange_patents_path, 
        sep='~', 
        encoding='latin1', 
        on_bad_lines='skip'
    )

    df_prod.columns = [c.strip() for c in df_prod.columns]
    df_pat.columns = [c.strip() for c in df_pat.columns]

    active_rlds = df_prod[
        (df_prod['RLD'] == 1) & 
        (df_prod['Type'].isin(['RX', 'OTC']))
    ]
    
    df_pat['Patent_Expire_Date_Text'] = pd.to_datetime(
        df_pat['Patent_Expire_Date_Text'], 
        errors='coerce'
    )
    latest_patents = df_pat.groupby(
        ['Appl_No', 'Product_No']
    )['Patent_Expire_Date_Text'].max().reset_index()
    
    rld_status = pd.merge(
        active_rlds, 
        latest_patents, 
        on=['Appl_No', 'Product_No'], 
        how='left'
    )
    
    orange_gaps = rld_status[
        (rld_status['Patent_Expire_Date_Text'] < today) | 
        (rld_status['Patent_Expire_Date_Text'].isna())
    ]

    for idx, row in orange_gaps.iterrows():
        competitors = df_prod[
            (df_prod['Ingredient'] == row['Ingredient']) &
            (df_prod['DF;Route'] == row['DF;Route']) &
            (df_prod['Appl_No'] != row['Appl_No'])
        ]
        
        comp_count = competitors['Appl_No'].nunique()
        
        if comp_count == 0:
            results.append({
                "source": "Orange Book",
                "brand_name": row['Trade_Name'],
                "ingredient": row['Ingredient'],
                "type": "Small Molecule",
                "competitors": 0,
                "score": 100,
                "status": "GOLD RUSH"
            })

    if results:
        return pd.DataFrame(results).sort_values(
            by='score', 
            ascending=False
        ).head(50)
    return pd.DataFrame(results)


def scan_purple_book_only(purple_book_path: str) -> pd.DataFrame:
    """Scan only Purple Book data for biologic opportunities."""
    results: List[Dict[str, Any]] = []
    today = datetime.now()

    print("Scanning Purple Book...")
    df_bio = pd.read_csv(purple_book_path)
    df_bio.columns = [c.strip() for c in df_bio.columns]
    
    if 'Product Status' in df_bio.columns:
        df_bio = df_bio[df_bio['Product Status'] == 'Active']
    
    license_col = 'License Type' if 'License Type' in df_bio.columns else 'Bla Type'
    
    refs = df_bio[df_bio[license_col] == '351(a)']
    biosims = df_bio[df_bio[license_col] == '351(k)']
    
    for idx, row in refs.iterrows():
        is_expired = True
        excl_date_str = str(row.get('Exclusivity Expiration Date', ''))
        
        if excl_date_str and excl_date_str.lower() != 'nan':
            try:
                excl_date = pd.to_datetime(excl_date_str)
                if excl_date > today:
                    is_expired = False
            except Exception:
                pass
        
        if is_expired:
            my_ingredient = row['Proper Name']
            my_competitors = biosims[biosims['Proper Name'] == my_ingredient]
            comp_count = len(my_competitors)
            
            score = 0
            if comp_count == 0:
                score = 110
            elif comp_count < 2:
                score = 85
            
            if score > 0:
                results.append({
                    "source": "Purple Book",
                    "brand_name": row['Proprietary Name'],
                    "ingredient": row['Proper Name'],
                    "type": "Biologic",
                    "competitors": comp_count,
                    "score": score,
                    "status": "BIOLOGIC GOLD"
                })

    if results:
        return pd.DataFrame(results).sort_values(
            by='score', 
            ascending=False
        ).head(50)
    return pd.DataFrame(results)
