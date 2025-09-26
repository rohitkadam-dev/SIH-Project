# backend/src/auth.py

from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token
from .models import User, UserRole

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register_user():
    """
    Handles registration with the new, more detailed user fields.
    """
    data = request.get_json()

    # 1. Check if the user already exists
    if User.objects(email=data.get('email')).first():
        return jsonify({"error": "Email address already registered"}), 409

    # 2. Create a new user instance with the updated fields
    new_user = User(
        email=data['email'],
        password=data['password'],
        first_name=data['first_name'],
        last_name=data['last_name'],
        university_name=data.get('university_name'),
        role=UserRole[data.get('role', 'student').upper()]
    )
    
    # 3. Hash the password and save the user
    new_user.hash_password()
    new_user.save()
    
    return jsonify({"message": "User registered successfully!"}), 201


@auth_bp.route('/login', methods=['POST'])
def login_user():
    """
    Handles user login and returns a JWT token upon success.
    """
    data = request.get_json()
    user = User.objects(email=data.get('email')).first()

    # Check if user exists and the password is correct
    if user and user.check_password(data.get('password')):
        # Create and return an access token
        access_token = create_access_token(identity=str(user.id))
        return jsonify(access_token=access_token), 200
    else:
        # Return an error if credentials are wrong
        return jsonify({"error": "Invalid email or password"}), 401