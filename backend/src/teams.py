# backend/src/teams.py

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from .models import Team, Club, User, Campus, TeamLeader

teams_bp = Blueprint('teams', __name__)

@teams_bp.route('/', methods=['GET'])
@jwt_required()
def get_teams():
    """Get all teams for user's campus"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    teams = Team.objects(campus=user.campus)
    
    return jsonify([{
        "id": str(team.id),
        "name": team.name,
        "club": team.club.name,
        "campus": team.campus.name,
        "rating": team.rating,
        "leaders": [{"student": str(leader.student.id), "role": leader.role} for leader in team.leaders],
        "member_count": len(team.members)
    } for team in teams]), 200

@teams_bp.route('/club/<club_id>', methods=['GET'])
@jwt_required()
def get_teams_by_club(club_id):
    """Get all teams for a specific club"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    club = Club.objects(id=club_id).first()
    if not club:
        return jsonify({"error": "Club not found"}), 404
    
    teams = Team.objects(club=club)
    
    return jsonify([{
        "id": str(team.id),
        "name": team.name,
        "club": team.club.name,
        "campus": team.campus.name,
        "rating": team.rating,
        "leaders": [{"student": str(leader.student.id), "role": leader.role} for leader in team.leaders],
        "member_count": len(team.members)
    } for team in teams]), 200

@teams_bp.route('/', methods=['POST'])
@jwt_required()
def create_team():
    """Create a new team"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    if user.role.value != 'faculty':
        return jsonify({"error": "Only faculty can create teams"}), 403
    
    data = request.get_json()
    club_id = data.get('club_id')
    
    club = Club.objects(id=club_id).first()
    if not club:
        return jsonify({"error": "Club not found"}), 404
    
    if user not in club.faculty_advisors:
        return jsonify({"error": "Not authorized to create teams for this club"}), 403
    
    if Team.objects(name=data.get('name'), club=club).first():
        return jsonify({"error": "Team already exists in this club"}), 409
    
    team = Team(
        name=data['name'],
        club=club,
        campus=user.campus,
        rating=0,
        leaders=[],
        members=[]
    ).save()
    
    return jsonify({
        "id": str(team.id),
        "name": team.name,
        "club": team.club.name,
        "campus": team.campus.name,
        "rating": team.rating
    }), 201

@teams_bp.route('/<team_id>', methods=['GET'])
@jwt_required()
def get_team(team_id):
    """Get a specific team"""
    team = Team.objects(id=team_id).first()
    if not team:
        return jsonify({"error": "Team not found"}), 404
    
    return jsonify({
        "id": str(team.id),
        "name": team.name,
        "club": {
            "id": str(team.club.id),
            "name": team.club.name
        },
        "campus": team.campus.name,
        "rating": team.rating,
        "leaders": [{
            "student": {
                "id": str(leader.student.id),
                "name": f"{leader.student.first_name} {leader.student.last_name}"
            },
            "role": leader.role
        } for leader in team.leaders],
        "members": [{
            "id": str(member.id),
            "name": f"{member.first_name} {member.last_name}",
            "email": member.email
        } for member in team.members]
    }), 200

@teams_bp.route('/<team_id>/join', methods=['POST'])
@jwt_required()
def join_team(team_id):
    """Join a team as a student"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    if user.role.value != 'student':
        return jsonify({"error": "Only students can join teams"}), 403
    
    team = Team.objects(id=team_id).first()
    if not team:
        return jsonify({"error": "Team not found"}), 404
    
    if user not in team.club.members:
        return jsonify({"error": "Must be a member of the club first"}), 409
    
    if user in team.members:
        return jsonify({"error": "Already a member of this team"}), 409
    
    team.members.append(user)
    team.save()
    
    return jsonify({"message": "Successfully joined team"}), 200

@teams_bp.route('/<team_id>/leave', methods=['POST'])
@jwt_required()
def leave_team(team_id):
    """Leave a team"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    team = Team.objects(id=team_id).first()
    if not team:
        return jsonify({"error": "Team not found"}), 404
    
    if user not in team.members:
        return jsonify({"error": "Not a member of this team"}), 409
    
    team.members.remove(user)
    # Also remove from leaders if they are one
    team.leaders = [leader for leader in team.leaders if str(leader.student.id) != str(user.id)]
    team.save()
    
    return jsonify({"message": "Successfully left team"}), 200

@teams_bp.route('/<team_id>/add-leader', methods=['POST'])
@jwt_required()
def add_team_leader(team_id):
    """Add a student as a team leader (faculty only)"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    if user.role.value != 'faculty':
        return jsonify({"error": "Only faculty can add team leaders"}), 403
    
    team = Team.objects(id=team_id).first()
    if not team:
        return jsonify({"error": "Team not found"}), 404
    
    if user not in team.club.faculty_advisors:
        return jsonify({"error": "Not authorized to manage this team"}), 403
    
    data = request.get_json()
    student_id = data.get('student_id')
    role = data.get('role', 'Team Leader')
    
    student = User.objects(id=student_id).first()
    if not student or student.role.value != 'student':
        return jsonify({"error": "Student not found"}), 404
    
    if student not in team.members:
        return jsonify({"error": "Student must be a team member first"}), 409
    
    # Check if already a leader
    if any(str(leader.student.id) == str(student_id) for leader in team.leaders):
        return jsonify({"error": "Student is already a team leader"}), 409
    
    team.leaders.append(TeamLeader(student=student, role=role))
    team.save()
    
    return jsonify({"message": "Team leader added successfully"}), 200
