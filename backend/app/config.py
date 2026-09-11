from pydantic_settings import BaseSettings, SettingsConfigDict


# application settings get from env file
class Settings(BaseSettings):
    OPENWEATHER_API_KEY: str
    OPENWEATHER_BASE_URL: str
    
    AUTH0_DOMAIN: str
    AUTH0_AUDIENCE: str

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8"
    )


settings = Settings()