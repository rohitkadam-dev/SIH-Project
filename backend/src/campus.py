# backend/src/campus.py

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from .models import Campus, User

campus_bp = Blueprint('campus', __name__)

@campus_bp.route('/', methods=['GET'])
@jwt_required()
def get_campuses():
    """Get all campuses"""
    campuses = Campus.objects.all()
    return jsonify([{
        "id": str(campus.id),
        "name": campus.name,
        "location": campus.location
    } for campus in campuses]), 200

@campus_bp.route('/', methods=['POST'])
@jwt_required()
def create_campus():
    """Create a new campus (admin only)"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    if user.role.value != 'faculty':  # Assuming faculty can create campuses
        return jsonify({"error": "Unauthorized"}), 403
    
    data = request.get_json()
    
    if Campus.objects(name=data.get('name')).first():
        return jsonify({"error": "Campus already exists"}), 409
    
    campus = Campus(
        name=data['name'],
        location=data.get('location', 'Unknown')
    ).save()
    
    return jsonify({
        "id": str(campus.id),
        "name": campus.name,
        "location": campus.location
    }), 201

@campus_bp.route('/<campus_id>', methods=['GET'])
@jwt_required()
def get_campus(campus_id):
    """Get a specific campus"""
    campus = Campus.objects(id=campus_id).first()
    if not campus:
        return jsonify({"error": "Campus not found"}), 404
    
    return jsonify({
        "id": str(campus.id),
        "name": campus.name,
        "location": campus.location
    }), 200

@campus_bp.route('/<campus_id>', methods=['PUT'])
@jwt_required()
def update_campus(campus_id):
    """Update a campus (admin only)"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    if user.role.value != 'faculty':
        return jsonify({"error": "Unauthorized"}), 403
    
    campus = Campus.objects(id=campus_id).first()
    if not campus:
        return jsonify({"error": "Campus not found"}), 404
    
    data = request.get_json()
    campus.name = data.get('name', campus.name)
    campus.location = data.get('location', campus.location)
    campus.save()
    
    return jsonify({
        "id": str(campus.id),
        "name": campus.name,
        "location": campus.location
    }), 200
