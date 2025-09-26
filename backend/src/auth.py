# backend/src/auth.py

from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from .models import User, UserRole, Campus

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

    # 2. Get or create campus (required field)
    campus_name = data.get('campus_name', 'Default Campus')
    campus = Campus.objects(name=campus_name).first()
    if not campus:
        campus = Campus(name=campus_name, location=data.get('campus_location', 'Unknown')).save()

    # 3. Create a new user instance with the updated fields
    new_user = User(
        email=data['email'],
        password=data['password'],
        first_name=data['first_name'],
        last_name=data['last_name'],
        campus=campus,
        department=data.get('department'),  # For faculty
        personal_email=data.get('personal_email'),  # For students
        role=UserRole[data.get('role', 'student').upper()]
    )
    
    # 4. Hash the password and save the user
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
        # Create and return an access token with user info
        access_token = create_access_token(identity=str(user.id))
        return jsonify({
            "access_token": access_token,
            "user": {
                "id": str(user.id),
                "email": user.email,
                "first_name": user.first_name,
                "last_name": user.last_name,
                "role": user.role.value,
                "campus": user.campus.name
            }
        }), 200
    else:
        # Return an error if credentials are wrong
        return jsonify({"error": "Invalid email or password"}), 401

@auth_bp.route('/profile', methods=['GET'])
@jwt_required()
def get_profile():
    """Get current user profile"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    if not user:
        return jsonify({"error": "User not found"}), 404
    
    return jsonify({
        "id": str(user.id),
        "email": user.email,
        "first_name": user.first_name,
        "last_name": user.last_name,
        "role": user.role.value,
        "campus": user.campus.name,
        "department": user.department,
        "personal_email": user.personal_email
    }), 200