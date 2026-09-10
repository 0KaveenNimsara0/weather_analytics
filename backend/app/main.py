from fastapi import FastAPI

from app.routes.weather import router as weather
from app.routes.cache import router as cache
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# weather router
app.include_router(weather)
app.include_router(cache)