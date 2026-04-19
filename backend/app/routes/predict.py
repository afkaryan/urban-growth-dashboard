from flask import Blueprint, request
from app.services.data_service import DataService
from app.services.ml_service import MLService
from app.utils.formatter import success_response, error_response

predict_bp = Blueprint('predict', __name__)
ml_service = MLService()

@predict_bp.route('/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return error_response("No file uploaded", 400)
    
    file = request.files['file']
    if file.filename == '':
        return error_response("Empty filename", 400)

    try:
        # 1. Parse Data
        df = DataService.parse_file(file)
        
        # 2. Validate
        required_cols = ['area', 'price_per_sqft', 'rent', 'infra_score']
        DataService.validate_columns(df, required_cols)
        
        # 3. Preprocess
        df = DataService.preprocess(df)
        
        if df.empty:
            return error_response("Dataset is empty after cleaning", 400)

        # 4. Predict / Score
        df = ml_service.calculate_growth_score(df)
        df = ml_service.refine_with_regression(df)
        df = ml_service.get_rankings(df)

        # 5. Format Response
        results = df[['area', 'growth_score', 'rank', 'price_per_sqft', 'rent', 'infra_score']].to_dict(orient='records')
        return success_response(results)

    except Exception as e:
        return error_response(str(e), 500)
