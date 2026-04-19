from flask import Blueprint, request, jsonify
import jwt
import datetime
from functools import wraps
import os

auth_bp = Blueprint('auth', __name__)

# In-memory secret key (should be an environment variable in production)
SECRET_KEY = os.environ.get('SECRET_KEY', 'urbancore-super-secret-key')

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token:
            return jsonify({'message': 'Token is missing!'}), 401
        
        try:
            # Token usually comes as "Bearer <token>"
            if token.startswith('Bearer '):
                token = token.split(" ")[1]
            data = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
        except Exception as e:
            return jsonify({'message': 'Token is invalid!', 'error': str(e)}), 401
        
        return f(*args, **kwargs)
    return decorated

@auth_bp.route('/login', methods=['POST'])
def login():
    auth = request.get_json()

    if not auth or not auth.get('username') or not auth.get('password'):
        return jsonify({'message': 'Could not verify', 'WWW-Authenticate': 'Basic realm="Login required!"'}), 401

    if auth.get('username') == 'guest' and auth.get('password') == 'guest':
        token = jwt.encode({
            'user': auth.get('username'),
            'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=24)
        }, SECRET_KEY, algorithm="HS256")

        return jsonify({
            'token': token,
            'user': {
                'username': 'guest',
                'name': 'Guest User',
                'role': 'admin'
            }
        })

    return jsonify({'message': 'Invalid credentials'}), 401
