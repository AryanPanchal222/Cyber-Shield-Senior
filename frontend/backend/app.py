from flask import Flask, request
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
import os

app = Flask(__name__)
CORS(app)

# Database
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///cybershield.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

# Upload Folder
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")

os.makedirs(UPLOAD_FOLDER, exist_ok=True)

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

db = SQLAlchemy(app)


# =====================
# DATABASE MODELS
# =====================

class SOSAlert(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    latitude = db.Column(db.Float)
    longitude = db.Column(db.Float)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)


class ScamReport(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    description = db.Column(db.String(500))
    image = db.Column(db.String(300))
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)


# =====================
# HEALTH CHECK
# =====================

@app.route("/health")
def health():
    return {"status": "working"}


# =====================
# SOS ROUTES
# =====================

@app.route("/sos", methods=["POST"])
def sos():

    data = request.json

    alert = SOSAlert(
        latitude=data["latitude"],
        longitude=data["longitude"]
    )

    db.session.add(alert)
    db.session.commit()

    return {
        "message": "Emergency Alert Sent Successfully!"
    }


@app.route("/alerts")
def alerts():

    data = SOSAlert.query.all()

    return [
        {
            "id": x.id,
            "latitude": x.latitude,
            "longitude": x.longitude,
            "timestamp": x.timestamp
        }
        for x in data
    ]


# =====================
# SCAM REPORT ROUTES
# =====================

@app.route("/report-scam", methods=["POST"])
def report_scam():

    print("REPORT ROUTE HIT")

    description = request.form.get("description")
    image = request.files.get("image")

    print("Description:", description)
    print("Image:", image)

    filename = None

    if image:

        filename = image.filename

        save_path = os.path.join(
            app.config["UPLOAD_FOLDER"],
            filename
        )

        print("Saving to:", save_path)

        image.save(save_path)

    report = ScamReport(
        description=description,
        image=filename
    )

    db.session.add(report)
    db.session.commit()

    print("Saved Successfully")

    return {
        "message": "Scam Report Submitted Successfully"
    }


@app.route("/scam-reports")
def scam_reports():

    reports = ScamReport.query.all()

    return [
        {
            "id": r.id,
            "description": r.description,
            "image": r.image,
            "timestamp": r.timestamp
        }
        for r in reports
    ]


# =====================
# MAIN
# =====================

if __name__ == "__main__":

    with app.app_context():
        db.create_all()

    app.run(debug=True)