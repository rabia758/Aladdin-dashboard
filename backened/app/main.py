from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import countries, indicators, portfolio

app = FastAPI(title="Aladdin AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # later restrict to your frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# include routers
app.include_router(countries.router, prefix="/countries", tags=["Countries"])
app.include_router(indicators.router, prefix="/indicators", tags=["Indicators"])
app.include_router(portfolio.router, prefix="/portfolio", tags=["Portfolio"])

@app.get("/")
def home():
    return {"message": "Welcome to Aladdin AI Backend 🚀"}
