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