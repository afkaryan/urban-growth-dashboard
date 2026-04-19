import pandas as pd
import io
import hashlib
from typing import Tuple, List

class DataService:
    _cache = {}

    @classmethod
    def get_file_hash(cls, file_content: bytes) -> str:
        return hashlib.md5(file_content).hexdigest()

    @classmethod
    def parse_file(cls, file) -> pd.DataFrame:
        content = file.read()
        file_hash = cls.get_file_hash(content)
        
        # Check cache
        if file_hash in cls._cache:
            return cls._cache[file_hash].copy()

        # Parse
        file.seek(0)
        filename = file.filename
        if filename.endswith('.csv'):
            df = pd.read_csv(io.BytesIO(content), low_memory=False)
        elif filename.endswith(('.xls', '.xlsx')):
            df = pd.read_excel(io.BytesIO(content))
        else:
            raise ValueError("Unsupported file format. Please upload CSV or XLSX.")
        
        # Simple store in cache (limited to 5 items to prevent memory bloat)
        if len(cls._cache) >= 5:
            cls._cache.clear() # Naive cache eviction
        cls._cache[file_hash] = df
        
        return df

    @staticmethod
    def validate_columns(df: pd.DataFrame, required_columns: List[str]) -> bool:
        missing = [col for col in required_columns if col not in df.columns]
        if missing:
            raise ValueError(f"Missing columns: {', '.join(missing)}")
        return True

    @staticmethod
    def preprocess(df: pd.DataFrame) -> pd.DataFrame:
        required = ['area', 'price_per_sqft', 'rent', 'infra_score']
        # Efficient cleaning
        df = df.dropna(subset=required).copy()
        
        for col in required[1:]: # Skip 'area'
            df[col] = pd.to_numeric(df[col], errors='coerce')
        
        return df.dropna(subset=required)
