import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline

class MLService:
    def __init__(self):
        # Professional ML Pipeline: Scale features then apply Regression
        self.pipeline = Pipeline([
            ('scaler', StandardScaler()),
            ('regressor', LinearRegression())
        ])
        self.is_trained = False

    def calculate_growth_score(self, df: pd.DataFrame) -> pd.DataFrame:
        """
        User-specified Growth Formula:
        growth_score = (rent/1000) + (infra_score*2) - (price_per_sqft/5000)
        """
        df['growth_score'] = (df['rent'] / 1000) + (df['infra_score'] * 2) - (df['price_per_sqft'] / 5000)
        df['growth_score'] = df['growth_score'].round(2)
        return df

    def refine_with_regression(self, df: pd.DataFrame) -> pd.DataFrame:
        """
        Train regression model on the hybrid scores to find latent relationships.
        """
        if len(df) > 5:
            X = df[['price_per_sqft', 'rent', 'infra_score']]
            y = df['growth_score']
            
            # Use the pipeline for clean execution
            self.pipeline.fit(X, y)
            df['predicted_potential'] = self.pipeline.predict(X).round(2)
            self.is_trained = True
        else:
            df['predicted_potential'] = df['growth_score']
            
        return df

    def get_rankings(self, df: pd.DataFrame) -> pd.DataFrame:
        # Use rank() method for handle ties gracefully
        df = df.copy()
        df['rank'] = df['growth_score'].rank(ascending=False, method='min').astype(int)
        return df.sort_values(by='rank')
