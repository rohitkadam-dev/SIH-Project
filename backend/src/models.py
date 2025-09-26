# models.py

from flask_sqlalchemy import SQLAlchemy
from flask_mongoengine import MongoEngine
from flask_bcrypt import Bcrypt
import enum

# Initialize extensions, but we will bind them to the app later
db_sql = SQLAlchemy()
db_mongo = MongoEngine()
bcrypt = Bcrypt()

# --- MongoDB Models ---

class UserRole(enum.Enum):
    STUDENT = 'student'
    FACULTY_CLUB = 'faculty-club'
    FACULTY_NON_CLUB = 'faculty-non-club'

class User(db_mongo.Document):
    """
    User model for MongoDB. Stores login credentials and role.
    """
    email = db_mongo.EmailField(required=True, unique=True)
    password = db_mongo.StringField(required=True, min_length=6)
    first_name = db_mongo.StringField(required=True)
    last_name = db_mongo.StringField(required=True)
    role = db_mongo.EnumField(UserRole, default=UserRole.STUDENT)
    
    # Method to hash the password before saving
    def hash_password(self):
        self.password = bcrypt.generate_password_hash(self.password).decode('utf-8')

    # Method to check the hashed password
    def check_password(self, password):
        return bcrypt.check_password_hash(self.password, password)

class DocumentStatus(enum.Enum):
    PENDING = 'pending'
    VERIFIED = 'verified'
    REJECTED = 'rejected'

class Document(db_mongo.Document):
    """
    Document model for MongoDB. Stores details of uploaded files.
    """
    user_id = db_mongo.ReferenceField(User, required=True)
    document_type = db_mongo.StringField(required=True, choices=('Research Papers', 'GitHub Project', 'Online Course Certificate', 'Off-Campus Hackathons', 'Internship Certificates'))
    title = db_mongo.StringField(required=True)
    description = db_mongo.StringField()
    file_url = db_mongo.StringField(required=True) # URL from Amazon S3
    status = db_mongo.EnumField(DocumentStatus, default=DocumentStatus.PENDING)
    uploaded_at = db_mongo.DateTimeField(auto_now_add=True)
    verified_by = db_mongo.ReferenceField(User) # Faculty who verified it
    verified_at = db_mongo.DateTimeField()


# --- MySQL Models ---

class Club(db_sql.Model):
    """
    Club model for MySQL.
    """
    __tablename__ = 'clubs'
    id = db_sql.Column(db_sql.Integer, primary_key=True)
    name = db_sql.Column(db_sql.String(100), unique=True, nullable=False)
    description = db_sql.Column(db_sql.Text, nullable=True)
    faculty_advisor_id = db_sql.Column(db_sql.String(255)) # Storing Mongo User ID as string

class Event(db_sql.Model):
    """
    Event model for MySQL.
    """
    __tablename__ = 'events'
    id = db_sql.Column(db_sql.Integer, primary_key=True)
    name = db_sql.Column(db_sql.String(150), nullable=False)
    date = db_sql.Column(db_sql.DateTime, nullable=False)
    club_id = db_sql.Column(db_sql.Integer, db_sql.ForeignKey('clubs.id'), nullable=False)
    club = db_sql.relationship('Club', backref=db_sql.backref('events', lazy=True)) 
from flask_sqlalchemy import SQLAlchemy
from flask_mongoengine import MongoEngine
from flask_bcrypt import Bcrypt
import enum
import datetime

# Initialize extensions, but we will bind them to the app later
db_sql = SQLAlchemy()
db_mongo = MongoEngine()
bcrypt = Bcrypt()

# --- Enums (kept as requested) ---

class UserRole(enum.Enum):
    STUDENT = 'student'
    FACULTY = 'faculty' # Simplified from the diagram for clarity

class DocumentStatus(enum.Enum):
    PENDING = 'pending'
    VERIFIED = 'verified'
    REJECTED = 'rejected'

# --- Embedded Documents for nesting in other models ---

class ClubLeader(db_mongo.EmbeddedDocument):
    """Represents a leader within a club, linking a user with a role."""
    student = db_mongo.ReferenceField('User', required=True)
    role = db_mongo.StringField(required=True, default='Leader')

class TeamLeader(db_mongo.EmbeddedDocument):
    """Represents a leader within a team, linking a user with a role."""
    student = db_mongo.ReferenceField('User', required=True)
    role = db_mongo.StringField(required=True, default='Team Leader')

# --- Main MongoDB Models (Collections) ---

class Campus(db_mongo.Document):
    """
    Campus model from the diagram.
    """
    name = db_mongo.StringField(required=True, unique=True)
    location = db_mongo.StringField(required=True)
    meta = {'collection': 'campuses'}

class User(db_mongo.Document):
    """
    Consolidated User model from your original file and the new diagram.
    """
    # From your original User model
    email = db_mongo.EmailField(required=True, unique=True)
    password = db_mongo.StringField(required=True, min_length=6)
    first_name = db_mongo.StringField(required=True)
    last_name = db_mongo.StringField(required=True)
    role = db_mongo.EnumField(UserRole, default=UserRole.STUDENT)
    
    # New fields from the diagram
    campus = db_mongo.ReferenceField(Campus, required=True)
    department = db_mongo.StringField() # For Faculty
    personal_email = db_mongo.EmailField() # For Students

    meta = {'collection': 'users'}
    
    # Method to hash the password before saving (kept from your original file)
    def hash_password(self):
        self.password = bcrypt.generate_password_hash(self.password).decode('utf-8')

    # Method to check the hashed password (kept from your original file)
    def check_password(self, password):
        return bcrypt.check_password_hash(self.password, password)

class Club(db_mongo.Document):
    """
    Club model based on the diagram, replacing the MySQL version.
    """
    name = db_mongo.StringField(required=True)
    description = db_mongo.StringField()
    campus = db_mongo.ReferenceField(Campus, required=True)
    rating = db_mongo.IntField(min_value=0, max_value=5, default=0)
    
    # Replaces junction tables using lists of references
    faculty_advisors = db_mongo.ListField(db_mongo.ReferenceField(User))
    leaders = db_mongo.ListField(db_mongo.EmbeddedDocumentField(ClubLeader))
    members = db_mongo.ListField(db_mongo.ReferenceField(User))
    
    meta = {'collection': 'clubs'}

class Team(db_mongo.Document):
    """
    Team model from the diagram. Teams are associated with a club.
    """
    name = db_mongo.StringField(required=True)
    club = db_mongo.ReferenceField(Club, required=True)
    campus = db_mongo.ReferenceField(Campus, required=True)
    rating = db_mongo.IntField(min_value=0, max_value=5, default=0)

    # Replaces junction tables
    leaders = db_mongo.ListField(db_mongo.EmbeddedDocumentField(TeamLeader))
    members = db_mongo.ListField(db_mongo.ReferenceField(User))
    
    meta = {'collection': 'teams'}

class Event(db_mongo.Document):
    """
    Event model based on the diagram, replacing the MySQL version.
    """
    name = db_mongo.StringField(required=True)
    date = db_mongo.DateTimeField(required=True)
    timing = db_mongo.StringField(required=True)
    club = db_mongo.ReferenceField(Club, required=True)
    
    # Replaces the Event_Participant junction table
    participants = db_mongo.ListField(db_mongo.ReferenceField(User))
    
    meta = {'collection': 'events'}

class DocumentUpload(db_mongo.Document):
    """
    Renamed from 'Document' to avoid conflicts. Merges your Document model with the Upload/Verified tables from the diagram.
    """
    student = db_mongo.ReferenceField(User, required=True)
    document_type = db_mongo.StringField(required=True, choices=('Research Papers', 'GitHub Project', 'Online Course Certificate', 'Off-Campus Hackathons', 'Internship Certificates'))
    title = db_mongo.StringField(required=True)
    description = db_mongo.StringField()
    file_url = db_mongo.StringField(required=True) # URL from a service like Amazon S3
    status = db_mongo.EnumField(DocumentStatus, default=DocumentStatus.PENDING)
    uploaded_at = db_mongo.DateTimeField(default=datetime.datetime.utcnow)
    
    # Verification details are embedded here
    verified_by = db_mongo.ReferenceField(User) # Faculty who verified it
    verified_at = db_mongo.DateTimeField()
    
    meta = {'collection': 'document_uploads'}

