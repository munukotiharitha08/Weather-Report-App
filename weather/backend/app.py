from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
import requests
from datetime import datetime

app = Flask(__name__)
CORS(app)

# -------- MySQL Connection --------
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="admin",
    database="students"
)

cursor = db.cursor(dictionary=True)

# -------- Weather API --------
API_KEY = "0fb68e0875afd98b6cebe349fb400cf4"
BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

@app.route("/")
def home():
    return "Weather Report Backend is Running!"

@app.route("/weather", methods=["GET"])
def get_weather():
    city = request.args.get("city")

    if not city:
        return jsonify({"error": "City name is required"}), 400

    params = {
        "q": city,
        "appid": API_KEY,
        "units": "metric"
    }

    response = requests.get(BASE_URL, params=params)

    if response.status_code != 200:
        return jsonify({"error": "City not found"}), 404

    data = response.json()

    weather = {
        "city": data["name"],
        "temperature": data["main"]["temp"],
        "description": data["weather"][0]["description"],
        "humidity": data["main"]["humidity"],
        "wind_speed": data["wind"]["speed"],
        "time": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    }

    cursor.execute("""
        INSERT INTO weather_reports 
        (city, temperature, description, humidity, wind_speed)
        VALUES (%s,%s,%s,%s,%s)
    """, (
        weather["city"],
        weather["temperature"],
        weather["description"],
        weather["humidity"],
        weather["wind_speed"]
    ))

    db.commit()

    return jsonify(weather)

@app.route("/reports", methods=["GET"])
def get_reports():
    cursor.execute("SELECT * FROM weather_reports ORDER BY report_time DESC")
    data = cursor.fetchall()
    return jsonify(data)

if __name__ == "__main__":
    app.run(debug=True)
