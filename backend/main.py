from fastapi import FastAPI
from datetime import datetime, timedelta
from pydantic import BaseModel, Field

# setting up the FastAPI application
app = FastAPI(
    title="GoAhead API",
    description="The backend API for GoAhead: The AI Commute Assistant that protects your time.",
    version="0.1.0"
)

#  define a root GET endpoint
@app.get("/")
def read_root():
    return {
        "message": "Welcome to the GoAhead AI Commute Assistant API!",
        "status": "online"
    }

# define a health check endpoint
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "database": "disconnected" # todo edit this later
    }


# --- PYDANTIC SCHEMAS ---
# checks and validates the incoming request data
class TripRequest(BaseModel): # blue print for what a "trip request" should look like
    destination: str = Field(..., examples=["Boston"])
    arrival_time: str = Field(..., examples=["8:30 AM"])

# blue print for what the response should look like
class TripResponse(BaseModel):
    destination: str
    arrival_time: str
    leave_time: str
    expected_travel_time_minutes: int
    confidence_percentage: int

# --- HELPER FUNCTIONS ---
def calculate_leave_time(arrival_time_str: str, travel_time_minutes: int) -> str: # takes arrival time and travel time and returns leave time as string
    """
    analyzes a time string like '8:30 AM', subtracts travel minutes,
    and returns the formatted leave time like '7:40 AM'.
    """
    try:
        # takes the string "8:30 AM" and converts into a time object 8:30 AM
        arrival_dt = datetime.strptime(arrival_time_str.strip(), "%I:%M %p")
        # subtracts travel time 
        leave_dt = arrival_dt - timedelta(minutes=travel_time_minutes)
        # format back to "7:40 AM" (lstrip('0') removes leading zero if present, "07:40" -> "7:40")
        return leave_dt.strftime("%I:%M %p").lstrip('0')
    except ValueError: # used to handle errors
        # fallback if user submits time in incorrect format
        return "7:40 AM" # this is the default time that will be returned if the user submits an incorrect format


# --- ENDPOINTS ---
@app.post("/trip", response_model=TripResponse)
def get_trip_recommendation(request: TripRequest):
    # For now, I will mock the travel time. Later, I will fetch real maps traffic!
    mock_travel_time = 50  # 50 minutes
    mock_confidence = 91  # 91% confidence
    recommended_leave = calculate_leave_time(request.arrival_time, mock_travel_time)
    return TripResponse(
        destination=request.destination,
        arrival_time=request.arrival_time,
        leave_time=recommended_leave,
        expected_travel_time_minutes=mock_travel_time,
        confidence_percentage=mock_confidence
    )