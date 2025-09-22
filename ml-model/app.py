from fastapi import FastAPI
from forecast_model import forecast_weather

app = FastAPI()

@app.get("/predict")
def predict(city: str = "Pune"):
    forecast = forecast_weather(city)
    return {"forecast": forecast}

