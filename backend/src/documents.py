# backend/src/documents.py

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from .models import DocumentUpload, User, DocumentStatus
from datetime import datetime

documents_bp = Blueprint('documents', __name__)

@documents_bp.route('/', methods=['GET'])
@jwt_required()
def get_documents():
    """Get all documents for current user"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    if user.role.value == 'student':
        documents = DocumentUpload.objects(student=user).order_by('-uploaded_at')
    else:
        # Faculty can see all documents in their campus
        documents = DocumentUpload.objects().order_by('-uploaded_at')
    
    return jsonify([{
        "id": str(doc.id),
        "title": doc.title,
        "description": doc.description,
        "document_type": doc.document_type,
        "file_url": doc.file_url,
        "status": doc.status.value,
        "uploaded_at": doc.uploaded_at.isoformat(),
        "verified_by": {
            "id": str(doc.verified_by.id),
            "name": f"{doc.verified_by.first_name} {doc.verified_by.last_name}"
        } if doc.verified_by else None,
        "verified_at": doc.verified_at.isoformat() if doc.verified_at else None,
        "student": {
            "id": str(doc.student.id),
            "name": f"{doc.student.first_name} {doc.student.last_name}",
            "email": doc.student.email
        }
    } for doc in documents]), 200

@documents_bp.route('/pending', methods=['GET'])
@jwt_required()
def get_pending_documents():
    """Get all pending documents for faculty verification"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    if user.role.value != 'faculty':
        return jsonify({"error": "Only faculty can view pending documents"}), 403
    
    documents = DocumentUpload.objects(status=DocumentStatus.PENDING).order_by('-uploaded_at')
    
    return jsonify([{
        "id": str(doc.id),
        "title": doc.title,
        "description": doc.description,
        "document_type": doc.document_type,
        "file_url": doc.file_url,
        "uploaded_at": doc.uploaded_at.isoformat(),
        "student": {
            "id": str(doc.student.id),
            "name": f"{doc.student.first_name} {doc.student.last_name}",
            "email": doc.student.email
        }
    } for doc in documents]), 200

@documents_bp.route('/', methods=['POST'])
@jwt_required()
def upload_document():
    """Upload a new document"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    if user.role.value != 'student':
        return jsonify({"error": "Only students can upload documents"}), 403
    
    data = request.get_json()
    
    # In a real app, you'd handle file upload here
    # For now, we'll just store the file URL
    document = DocumentUpload(
        student=user,
        title=data['title'],
        description=data.get('description', ''),
        document_type=data['document_type'],
        file_url=data.get('file_url', ''),  # This would come from file upload service
        status=DocumentStatus.PENDING
    ).save()
    
    return jsonify({
        "id": str(document.id),
        "title": document.title,
        "description": document.description,
        "document_type": document.document_type,
        "status": document.status.value,
        "uploaded_at": document.uploaded_at.isoformat()
    }), 201

@documents_bp.route('/<document_id>/verify', methods=['POST'])
@jwt_required()
def verify_document(document_id):
    """Verify or reject a document (faculty only)"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    if user.role.value != 'faculty':
        return jsonify({"error": "Only faculty can verify documents"}), 403
    
    document = DocumentUpload.objects(id=document_id).first()
    if not document:
        return jsonify({"error": "Document not found"}), 404
    
    if document.status != DocumentStatus.PENDING:
        return jsonify({"error": "Document is not pending verification"}), 409
    
    data = request.get_json()
    action = data.get('action')  # 'approve' or 'reject'
    
    if action == 'approve':
        document.status = DocumentStatus.VERIFIED
        document.verified_by = user
        document.verified_at = datetime.utcnow()
    elif action == 'reject':
        document.status = DocumentStatus.REJECTED
        document.verified_by = user
        document.verified_at = datetime.utcnow()
    else:
        return jsonify({"error": "Invalid action. Use 'approve' or 'reject'"}), 400
    
    document.save()
    
    return jsonify({
        "id": str(document.id),
        "status": document.status.value,
        "verified_by": {
            "id": str(document.verified_by.id),
            "name": f"{document.verified_by.first_name} {document.verified_by.last_name}"
        },
        "verified_at": document.verified_at.isoformat()
    }), 200

@documents_bp.route('/<document_id>', methods=['GET'])
@jwt_required()
def get_document(document_id):
    """Get a specific document"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    document = DocumentUpload.objects(id=document_id).first()
    if not document:
        return jsonify({"error": "Document not found"}), 404
    
    # Students can only see their own documents, faculty can see all
    if user.role.value == 'student' and document.student != user:
        return jsonify({"error": "Not authorized to view this document"}), 403
    
    return jsonify({
        "id": str(document.id),
        "title": document.title,
        "description": document.description,
        "document_type": document.document_type,
        "file_url": document.file_url,
        "status": document.status.value,
        "uploaded_at": document.uploaded_at.isoformat(),
        "verified_by": {
            "id": str(document.verified_by.id),
            "name": f"{document.verified_by.first_name} {document.verified_by.last_name}"
        } if document.verified_by else None,
        "verified_at": document.verified_at.isoformat() if document.verified_at else None,
        "student": {
            "id": str(document.student.id),
            "name": f"{document.student.first_name} {document.student.last_name}",
            "email": document.student.email
        }
    }), 200

@documents_bp.route('/<document_id>', methods=['DELETE'])
@jwt_required()
def delete_document(document_id):
    """Delete a document (student only, their own documents)"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    if user.role.value != 'student':
        return jsonify({"error": "Only students can delete their own documents"}), 403
    
    document = DocumentUpload.objects(id=document_id).first()
    if not document:
        return jsonify({"error": "Document not found"}), 404
    
    if document.student != user:
        return jsonify({"error": "Not authorized to delete this document"}), 403
    
    if document.status == DocumentStatus.VERIFIED:
        return jsonify({"error": "Cannot delete verified documents"}), 409
    
    document.delete()
    
    return jsonify({"message": "Document deleted successfully"}), 200

@documents_bp.route('/stats', methods=['GET'])
@jwt_required()
def get_document_stats():
    """Get document statistics for current user"""
    user_id = get_jwt_identity()
    user = User.objects(id=user_id).first()
    
    if user.role.value == 'student':
        total = DocumentUpload.objects(student=user).count()
        verified = DocumentUpload.objects(student=user, status=DocumentStatus.VERIFIED).count()
        pending = DocumentUpload.objects(student=user, status=DocumentStatus.PENDING).count()
        rejected = DocumentUpload.objects(student=user, status=DocumentStatus.REJECTED).count()
    else:
        # Faculty stats for their campus
        total = DocumentUpload.objects().count()
        verified = DocumentUpload.objects(status=DocumentStatus.VERIFIED).count()
        pending = DocumentUpload.objects(status=DocumentStatus.PENDING).count()
        rejected = DocumentUpload.objects(status=DocumentStatus.REJECTED).count()
    
    return jsonify({
        "total": total,
        "verified": verified,
        "pending": pending,
        "rejected": rejected
    }), 200
