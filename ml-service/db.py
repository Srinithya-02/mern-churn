import os
from pymongo import MongoClient

# 🔥 FORCE YOUR ATLAS CONNECTION STRING HERE
MONGO_URI = "mongodb+srv://23211a12d2_db_user:23211a12d2_db@mernml.rjyufes.mongodb.net/?appName=MernML"

DB_NAME = "churn_app"

client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=5000)
db = client[DB_NAME]

# Single users collection for both admin & user
users_collection = db["Users"]

# Other collections
offers_collection = db["offers"]
feedback_collection = db["feedback"]

def ping():
    client.admin.command("ping")
    print("✅ Connected to MongoDB:", DB_NAME)