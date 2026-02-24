from flask import request, jsonify
from app.auth import auth_bp
from app.models.user import User
from app.extensions import bcrypt, db
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    
    if not data or not data.get('username') or not data.get('email') or not data.get('password'):
        return jsonify({'message': 'Dados incompletos'}), 400
    
    if User.query.filter_by(email=data.get('email')).first():
        return jsonify({'message': 'Email já cadastrado'}), 409
    
    hashed_pw = bcrypt.generate_password_hash(data.get('password')).decode('utf-8')
    user = User(username=data.get('username'), email=data.get('email'), password=hashed_pw)
    db.session.add(user)
    db.session.commit()
    return jsonify({'message': 'Usuário criado com sucesso'}), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    
    if not data or not data.get('email') or not data.get('password'):
        return jsonify ({'message': 'Dados incompletos'}), 400
    
    user = User.query.filter_by(email=data.get('email')).first()
    
    if user and bcrypt.check_password_hash(user.password, data.get('password')):
        token = create_access_token(identity=str(user.id))
        return jsonify({'token':token}), 200
    
    return jsonify({'message': 'Email ou senha incorretos'}), 401

@auth_bp.route('/profile', methods=['GET'])
@jwt_required()
def profile():
    user_id = int(get_jwt_identity())
    
    user = User.query.get(user_id)
    
    return jsonify({'id': user.id, 'username': user.username, 'email': user.email}), 200