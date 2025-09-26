# In __init__.py

from flask import Flask, send_from_directory
from flask_cors import CORS
from dotenv import load_dotenv
import os
from .models import db_sql, db_mongo, bcrypt 
from .auth import auth_bp # <-- FIX 2: Import the blueprint
from flask_jwt_extended import JWTManager
load_dotenv()

def create_app():
    app = Flask(__name__)
    CORS(app, resources={
        r"/api/*": {
            "origins": ["http://localhost:5173"],
            "methods": ["GET", "POST", "PUT", "DELETE"],
            "allow_headers": ["Content-Type", "Authorization"]
        }
    })

    # --- Configuration ---
    app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY')
    app.config['JWT_SECRET_KEY'] = os.environ.get('JWT_SECRET_KEY', 'dev-secret-change-me')
    
    # --- FIX 1: Set database config safely, without using eval() ---
    app.config['MONGODB_HOST'] = os.environ.get('MONGO_URI', 'mongodb://localhost:27017/student_portfolio')
    app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get('SQLALCHEMY_DATABASE_URI')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    # --- Initialize Extensions ---
    db_mongo.init_app(app)
    db_sql.init_app(app)
    bcrypt.init_app(app)
    jwt = JWTManager(app)

    # --- FIX 2: Register the authentication blueprint ---
    app.register_blueprint(auth_bp, url_prefix='/api/auth')

    # Add route to serve React app
    @app.route('/', defaults={'path': ''})
    @app.route('/<path:path>')
    def serve(path):
        if path != "" and os.path.exists(app.static_folder + '/' + path):
            return send_from_directory(app.static_folder, path)
        return send_from_directory(app.static_folder, 'index.html')

    # Configure static folder for React build
    app.static_folder = '../frontend/build'
    app.static_url_path = ''

    # Keep existing routes
    @app.route('/ping')
    def ping():
        return "Pong! The server is alive."

    @app.route('/api/test', methods=['GET'])
    def test_connection():
        return {'message': 'Successfully connected to Flask backend!'}

    return app