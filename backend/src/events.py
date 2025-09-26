# backend/src/events.py

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from .models import Event, Club, User
from datetime import datetime

events_bp = Blueprint('events', __name__)

@events_bp.route('/', methods=['GET'])
@jwt_required()
def get_events():
    """Get all events for user's campus"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    # Get all clubs in user's campus
    campus_clubs = Club.objects(campus=user.campus)
    events = Event.objects(club__in=campus_clubs).order_by('-date')
    
    return jsonify([{
        "id": str(event.id),
        "name": event.name,
        "date": event.date.isoformat(),
        "timing": event.timing,
        "club": {
            "id": str(event.club.id),
            "name": event.club.name
        },
        "participant_count": len(event.participants),
        "is_participant": user in event.participants
    } for event in events]), 200

@events_bp.route('/club/<club_id>', methods=['GET'])
@jwt_required()
def get_events_by_club(club_id):
    """Get all events for a specific club"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    club = Club.objects(id=club_id).first()
    if not club:
        return jsonify({"error": "Club not found"}), 404
    
    events = Event.objects(club=club).order_by('-date')
    
    return jsonify([{
        "id": str(event.id),
        "name": event.name,
        "date": event.date.isoformat(),
        "timing": event.timing,
        "club": {
            "id": str(event.club.id),
            "name": event.club.name
        },
        "participant_count": len(event.participants),
        "is_participant": user in event.participants
    } for event in events]), 200

@events_bp.route('/', methods=['POST'])
@jwt_required()
def create_event():
    """Create a new event"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    if user.role.value != 'faculty':
        return jsonify({"error": "Only faculty can create events"}), 403
    
    data = request.get_json()
    club_id = data.get('club_id')
    
    club = Club.objects(id=club_id).first()
    if not club:
        return jsonify({"error": "Club not found"}), 404
    
    if user not in club.faculty_advisors:
        return jsonify({"error": "Not authorized to create events for this club"}), 403
    
    try:
        event_date = datetime.fromisoformat(data['date'].replace('Z', '+00:00'))
    except ValueError:
        return jsonify({"error": "Invalid date format"}), 400
    
    event = Event(
        name=data['name'],
        date=event_date,
        timing=data.get('timing', ''),
        club=club,
        participants=[]
    ).save()
    
    return jsonify({
        "id": str(event.id),
        "name": event.name,
        "date": event.date.isoformat(),
        "timing": event.timing,
        "club": {
            "id": str(event.club.id),
            "name": event.club.name
        }
    }), 201

@events_bp.route('/<event_id>', methods=['GET'])
@jwt_required()
def get_event(event_id):
    """Get a specific event"""
    event = Event.objects(id=event_id).first()
    if not event:
        return jsonify({"error": "Event not found"}), 404
    
    return jsonify({
        "id": str(event.id),
        "name": event.name,
        "date": event.date.isoformat(),
        "timing": event.timing,
        "club": {
            "id": str(event.club.id),
            "name": event.club.name
        },
        "participants": [{
            "id": str(participant.id),
            "name": f"{participant.first_name} {participant.last_name}",
            "email": participant.email
        } for participant in event.participants]
    }), 200

@events_bp.route('/<event_id>/join', methods=['POST'])
@jwt_required()
def join_event(event_id):
    """Join an event as a student"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    if user.role.value != 'student':
        return jsonify({"error": "Only students can join events"}), 403
    
    event = Event.objects(id=event_id).first()
    if not event:
        return jsonify({"error": "Event not found"}), 404
    
    if user not in event.club.members:
        return jsonify({"error": "Must be a member of the club first"}), 409
    
    if user in event.participants:
        return jsonify({"error": "Already participating in this event"}), 409
    
    event.participants.append(user)
    event.save()
    
    return jsonify({"message": "Successfully joined event"}), 200

@events_bp.route('/<event_id>/leave', methods=['POST'])
@jwt_required()
def leave_event(event_id):
    """Leave an event"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    event = Event.objects(id=event_id).first()
    if not event:
        return jsonify({"error": "Event not found"}), 404
    
    if user not in event.participants:
        return jsonify({"error": "Not participating in this event"}), 409
    
    event.participants.remove(user)
    event.save()
    
    return jsonify({"message": "Successfully left event"}), 200

@events_bp.route('/<event_id>', methods=['PUT'])
@jwt_required()
def update_event(event_id):
    """Update an event (faculty only)"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    if user.role.value != 'faculty':
        return jsonify({"error": "Only faculty can update events"}), 403
    
    event = Event.objects(id=event_id).first()
    if not event:
        return jsonify({"error": "Event not found"}), 404
    
    if user not in event.club.faculty_advisors:
        return jsonify({"error": "Not authorized to update this event"}), 403
    
    data = request.get_json()
    
    if 'name' in data:
        event.name = data['name']
    if 'timing' in data:
        event.timing = data['timing']
    if 'date' in data:
        try:
            event.date = datetime.fromisoformat(data['date'].replace('Z', '+00:00'))
        except ValueError:
            return jsonify({"error": "Invalid date format"}), 400
    
    event.save()
    
    return jsonify({
        "id": str(event.id),
        "name": event.name,
        "date": event.date.isoformat(),
        "timing": event.timing,
        "club": {
            "id": str(event.club.id),
            "name": event.club.name
        }
    }), 200

@events_bp.route('/<event_id>', methods=['DELETE'])
@jwt_required()
def delete_event(event_id):
    """Delete an event (faculty only)"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    if user.role.value != 'faculty':
        return jsonify({"error": "Only faculty can delete events"}), 403
    
    event = Event.objects(id=event_id).first()
    if not event:
        return jsonify({"error": "Event not found"}), 404
    
    if user not in event.club.faculty_advisors:
        return jsonify({"error": "Not authorized to delete this event"}), 403
    
    event.delete()
    
    return jsonify({"message": "Event deleted successfully"}), 200
