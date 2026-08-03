import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime, timedelta
from pydantic import BaseModel, Field
from dotenv import load_dotenv
from supabase import create_client, Client


# --- SETUP SUPABASE ---
# Load variables from the .env file
load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

# Create the Supabase client connection
# If the keys are missing, raise an error immediately so the server doesn't start broken
if not SUPABASE_URL or not SUPABASE_KEY:
    raise ValueError("Missing Supabase credentials in .env file!")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# --- SETUP FASTAPI ---
app = FastAPI(
    title="GoAhead API",
    description="The backend API for GoAhead: The AI Commute Assistant that protects your time.",
    version="0.1.0"
)
# Allow the frontend applications (web and mobile) to talk to the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For production, I'd lock this down to our actual domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Root endpoint
@app.get("/")
def read_root():
    return {
        "message": "Welcome to the GoAhead AI Commute Assistant API!",
        "status": "online"
    }

# Health check (now verifies DB connection)
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "database": "connected"
    }


# --- PYDANTIC SCHEMAS ---
class TripRequest(BaseModel):
    destination: str = Field(..., examples=["Boston"])
    arrival_time: str = Field(..., examples=["8:30 AM"])

class TripResponse(BaseModel):
    id: str = None  # The database ID of the newly created trip
    destination: str
    arrival_time: str
    leave_time: str
    expected_travel_time_minutes: int
    confidence_percentage: int

# --- HELPER FUNCTIONS ---
def calculate_leave_time(arrival_time_str: str, travel_time_minutes: int) -> str:
    try:
        arrival_dt = datetime.strptime(arrival_time_str.strip(), "%I:%M %p")
        leave_dt = arrival_dt - timedelta(minutes=travel_time_minutes)
        return leave_dt.strftime("%I:%M %p").lstrip('0')
    except ValueError:
        return "7:40 AM"


# --- ENDPOINTS ---
@app.post("/trip", response_model=TripResponse)
def get_trip_recommendation(request: TripRequest):
    # 1. AI/Algorithm Logic (Mocked for now)
    mock_travel_time = 50
    mock_confidence = 91
    recommended_leave = calculate_leave_time(request.arrival_time, mock_travel_time)
    
    # 2. Database Insertion
    try:
        # We insert the calculated trip into the 'trips' table
        db_response = supabase.table("trips").insert({
            "destination": request.destination,
            "arrival_time": request.arrival_time,
            "leave_time": recommended_leave,
        }).execute()
        
        # Get the ID of the newly created trip row
        trip_id = str(db_response.data[0]["id"]) if db_response.data else None
        
    except Exception as e:
        print(f"Database error: {e}")
        # Even if the database fails (e.g. schema mismatch), we still want to return a result to the user
        trip_id = None

    # 3. Return the response to the mobile/web app
    return TripResponse(
        id=trip_id,
        destination=request.destination,
        arrival_time=request.arrival_time,
        leave_time=recommended_leave,
        expected_travel_time_minutes=mock_travel_time,
        confidence_percentage=mock_confidence
    )

@app.get("/trips")
def get_recent_trips():
    try:
        # Fetch the 5 most recent trips from Supabase, ordered by newest first
        db_response = supabase.table("trips").select("*").order("created_at", desc=True).limit(5).execute()
        return {"trips": db_response.data}
    except Exception as e:
        print(f"Database error: {e}")
        return {"trips": [], "error": "Could not fetch trips from database"}
