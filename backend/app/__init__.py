from flask import Flask, jsonify
from flask_cors import CORS

import os

def create_app():
    app = Flask(__name__)
    
    # Configure CORS for production
    frontend_url = os.environ.get('FRONTEND_URL', '*')
    CORS(app, resources={r"/api/*": {"origins": frontend_url}})

    # Register Blueprints
    from app.routes.predict import predict_bp
    from app.routes.auth import auth_bp
    app.register_blueprint(predict_bp, url_prefix='/api')
    app.register_blueprint(auth_bp, url_prefix='/api')

    @app.route('/', methods=['GET'])
    def index():
        return jsonify({
            "status": "online",
            "message": "UrbanCore AI Backend is running",
            "endpoints": {
                "health": "/health",
                "predict": "/api/predict"
            }
        }), 200

    @app.route('/health', methods=['GET'])
    def health():
        return {"status": "healthy"}, 200

    return app
