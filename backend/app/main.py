from fastapi import FastAPI

from app.routes.weather import router as weather

app = FastAPI()

# weather router
app.include_router(weather)