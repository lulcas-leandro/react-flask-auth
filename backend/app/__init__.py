from flask import Flask
from app.config import Config
from app.extensions import db, migrate, jwt, bcrypt, cors
def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    bcrypt.init_app(app)
    cors.init_app(app, resources={r"/*": {"origins": "http://localhost:5173"}})
    
    return app