# backend/src/clubs.py

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from .models import Club, User, Campus, ClubLeader

clubs_bp = Blueprint('clubs', __name__)

@clubs_bp.route('/', methods=['GET'])
@jwt_required()
def get_clubs():
    """Get all clubs"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    # Filter by user's campus
    clubs = Club.objects(campus=user.campus)
    
    return jsonify([{
        "id": str(club.id),
        "name": club.name,
        "description": club.description,
        "campus": club.campus.name,
        "rating": club.rating,
        "faculty_advisors": [str(advisor.id) for advisor in club.faculty_advisors],
        "leaders": [{"student": str(leader.student.id), "role": leader.role} for leader in club.leaders],
        "member_count": len(club.members)
    } for club in clubs]), 200

@clubs_bp.route('/', methods=['POST'])
@jwt_required()
def create_club():
    """Create a new club"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    if user.role.value != 'faculty':
        return jsonify({"error": "Only faculty can create clubs"}), 403
    
    data = request.get_json()
    
    if Club.objects(name=data.get('name'), campus=user.campus).first():
        return jsonify({"error": "Club already exists in this campus"}), 409
    
    club = Club(
        name=data['name'],
        description=data.get('description', ''),
        campus=user.campus,
        rating=0,
        faculty_advisors=[user],
        leaders=[],
        members=[]
    ).save()
    
    return jsonify({
        "id": str(club.id),
        "name": club.name,
        "description": club.description,
        "campus": club.campus.name,
        "rating": club.rating
    }), 201

@clubs_bp.route('/<club_id>', methods=['GET'])
@jwt_required()
def get_club(club_id):
    """Get a specific club"""
    club = Club.objects(id=club_id).first()
    if not club:
        return jsonify({"error": "Club not found"}), 404
    
    return jsonify({
        "id": str(club.id),
        "name": club.name,
        "description": club.description,
        "campus": club.campus.name,
        "rating": club.rating,
        "faculty_advisors": [{
            "id": str(advisor.id),
            "name": f"{advisor.first_name} {advisor.last_name}",
            "email": advisor.email
        } for advisor in club.faculty_advisors],
        "leaders": [{
            "student": {
                "id": str(leader.student.id),
                "name": f"{leader.student.first_name} {leader.student.last_name}"
            },
            "role": leader.role
        } for leader in club.leaders],
        "members": [{
            "id": str(member.id),
            "name": f"{member.first_name} {member.last_name}",
            "email": member.email
        } for member in club.members]
    }), 200

@clubs_bp.route('/<club_id>/join', methods=['POST'])
@jwt_required()
def join_club(club_id):
    """Join a club as a student"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    if user.role.value != 'student':
        return jsonify({"error": "Only students can join clubs"}), 403
    
    club = Club.objects(id=club_id).first()
    if not club:
        return jsonify({"error": "Club not found"}), 404
    
    if user in club.members:
        return jsonify({"error": "Already a member of this club"}), 409
    
    club.members.append(user)
    club.save()
    
    return jsonify({"message": "Successfully joined club"}), 200

@clubs_bp.route('/<club_id>/leave', methods=['POST'])
@jwt_required()
def leave_club(club_id):
    """Leave a club"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    club = Club.objects(id=club_id).first()
    if not club:
        return jsonify({"error": "Club not found"}), 404
    
    if user not in club.members:
        return jsonify({"error": "Not a member of this club"}), 409
    
    club.members.remove(user)
    # Also remove from leaders if they are one
    club.leaders = [leader for leader in club.leaders if str(leader.student.id) != str(user.id)]
    club.save()
    
    return jsonify({"message": "Successfully left club"}), 200

@clubs_bp.route('/<club_id>/add-leader', methods=['POST'])
@jwt_required()
def add_leader(club_id):
    """Add a student as a club leader (faculty only)"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    if user.role.value != 'faculty':
        return jsonify({"error": "Only faculty can add leaders"}), 403
    
    club = Club.objects(id=club_id).first()
    if not club:
        return jsonify({"error": "Club not found"}), 404
    
    if user not in club.faculty_advisors:
        return jsonify({"error": "Not authorized to manage this club"}), 403
    
    data = request.get_json()
    student_id = data.get('student_id')
    role = data.get('role', 'Leader')
    
    student = User.objects(id=student_id).first()
    if not student or student.role.value != 'student':
        return jsonify({"error": "Student not found"}), 404
    
    if student not in club.members:
        return jsonify({"error": "Student must be a member first"}), 409
    
    # Check if already a leader
    if any(str(leader.student.id) == str(student_id) for leader in club.leaders):
        return jsonify({"error": "Student is already a leader"}), 409
    
    club.leaders.append(ClubLeader(student=student, role=role))
    club.save()
    
    return jsonify({"message": "Leader added successfully"}), 200
