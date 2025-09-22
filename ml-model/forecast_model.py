import pandas as pd
from prophet import Prophet
from datetime import datetime, timedelta
import random

def fetch_weather(city="Pune"):
    today = datetime.now()
    data = []
    for i in range(20):
        date = today - timedelta(days=20 - i)
        temp = random.uniform(25, 35)
        data.append({"ds": date, "y": temp})
    return pd.DataFrame(data)

def forecast_weather(city="Pune", days=7):
    df = fetch_weather(city)
    model = Prophet()
    model.fit(df)
    future = model.make_future_dataframe(periods=days, freq="D")
    forecast = model.predict(future)
    result = forecast.tail(days)[["ds", "yhat"]]
    return [{"date": str(row.ds.date()), "temp": round(row.yhat, 2)} for _, row in result.iterrows()]