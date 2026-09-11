from fastapi_plugin.fast_api_client import Auth0FastAPI
from app.config import Settings

#configure auth0 for fastapi
auth0 = Auth0FastAPI(
    domain=Settings().AUTH0_DOMAIN,
    audience=Settings().AUTH0_AUDIENCE
)