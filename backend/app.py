import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from datetime import timedelta
from models import db, User, Mission, UserProgress, Points, bcrypt
from dotenv import load_dotenv
import pymysql
pymysql.install_as_MySQLdb()

load_dotenv()

app = Flask(__name__)
# Replace with your MySQL credentials
# Format: mysql+pymysql://username:password@localhost/dbname
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'mysql+pymysql://root:sqlpass%40123@localhost/PRacticeHub')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', 'super-secret-key')
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=24)

CORS(app)
db.init_app(app)
bcrypt.init_app(app)
jwt = JWTManager(app)

# Initialize database
with app.app_context():
    db.create_all()

# --- AUTH ROUTES ---

@app.route('/register', methods=['POST'])
def register():
    data = request.json
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')
    role = data.get('role', 'user') # default 'user'

    if not name or not email or not password:
        return jsonify({"msg": "All fields are required"}), 400

    if User.query.filter_by(email=email).first():
        return jsonify({"msg": "User already exists"}), 400

    hashed_password = bcrypt.generate_password_hash(password).decode('utf-8')
    new_user = User(name=name, email=email, password=hashed_password, role=role)
    db.session.add(new_user)
    db.session.commit()

    # Initial points entry
    new_points = Points(user_id=new_user.id, total_points=0)
    db.session.add(new_points)
    db.session.commit()

    return jsonify({"msg": "User registered successfully"}), 201

@app.route('/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')

    user = User.query.filter_by(email=email).first()
    if user and bcrypt.check_password_hash(user.password, password):
        access_token = create_access_token(identity={"id": user.id, "role": user.role})
        return jsonify({
            "token": access_token, 
            "user": {"id": user.id, "name": user.name, "email": user.email, "role": user.role}
        }), 200
    
    return jsonify({"msg": "Invalid credentials"}), 401


# --- MISSION ROUTES ---

@app.route('/missions', methods=['GET'])
@jwt_required()
def get_missions():
    missions = Mission.query.all()
    output = []
    for m in missions:
        output.append({
            "id": m.id,
            "title": m.title,
            "description": m.description,
            "points": m.points
        })
    return jsonify(output), 200

@app.route('/complete-mission', methods=['POST'])
@jwt_required()
def complete_mission():
    current_user = get_jwt_identity()
    user_id = current_user['id']
    data = request.json
    mission_id = data.get('mission_id')

    if not mission_id:
        return jsonify({"msg": "Mission ID is required"}), 400

    # Check if mission exists
    mission = Mission.query.get(mission_id)
    if not mission:
        return jsonify({"msg": "Mission not found"}), 404

    # Check if already completed
    existing_progress = UserProgress.query.filter_by(user_id=user_id, mission_id=mission_id).first()
    if existing_progress and existing_progress.status == 'completed':
        return jsonify({"msg": "Mission already completed"}), 400

    if not existing_progress:
        progress = UserProgress(user_id=user_id, mission_id=mission_id, status='completed')
        db.session.add(progress)
    else:
        existing_progress.status = 'completed'

    # Update total points
    points_entry = Points.query.filter_by(user_id=user_id).first()
    if points_entry:
        points_entry.total_points += mission.points
    else:
        points_entry = Points(user_id=user_id, total_points=mission.points)
        db.session.add(points_entry)

    db.session.commit()
    return jsonify({"msg": "Mission completed!", "points_earned": mission.points}), 200


# --- LEADERBOARD ---

@app.route('/leaderboard', methods=['GET'])
def leaderboard():
    results = db.session.query(User.name, Points.total_points).join(Points, User.id == Points.user_id).order_by(Points.total_points.desc()).limit(10).all()
    output = [{"name": r[0], "points": r[1]} for r in results]
    return jsonify(output), 200


# --- DASHBOARD & USER DATA ---

@app.route('/dashboard', methods=['GET'])
@jwt_required()
def get_dashboard_data():
    current_user = get_jwt_identity()
    user_id = current_user['id']
    
    user = User.query.get(user_id)
    points = Points.query.filter_by(user_id=user_id).first()
    
    # Completed missions list
    completed_missions = db.session.query(Mission.title, Mission.points).join(UserProgress, Mission.id == UserProgress.mission_id).filter(UserProgress.user_id == user_id, UserProgress.status == 'completed').all()
    
    completed_missions_list = [{"title": m.title, "points": m.points} for m in completed_missions]
    
    # Stats
    total_missions = Mission.query.count()
    completed_count = len(completed_missions_list)
    pending_count = total_missions - completed_count

    return jsonify({
        "name": user.name,
        "total_points": points.total_points if points else 0,
        "missions_completed": completed_count,
        "missions_pending": pending_count,
        "completed_missions_list": completed_missions_list
    }), 200


# --- ADMIN PANEL ROUTES ---

@app.route('/admin/missions', methods=['POST'])
@jwt_required()
def admin_add_mission():
    current_user = get_jwt_identity()
    if current_user['role'] != 'admin':
        return jsonify({"msg": "Admin access required"}), 403

    data = request.json
    new_mission = Mission(
        title=data.get('title'),
        description=data.get('description'),
        points=data.get('points', 0)
    )
    db.session.add(new_mission)
    db.session.commit()
    return jsonify({"msg": "Mission added successfully"}), 201

@app.route('/admin/users', methods=['GET'])
@jwt_required()
def admin_get_users():
    current_user = get_jwt_identity()
    if current_user['role'] != 'admin':
        return jsonify({"msg": "Admin access required"}), 403

    users = User.query.all()
    output = [{"id": u.id, "name": u.name, "email": u.email, "role": u.role} for u in users]
    return jsonify(output), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)
