from fastapi import FastAPI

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
