from models import GenreURLChoices, BandBase, BandCreate, Band, GenreChoices, Album
from typing import Annotated
from fastapi import FastAPI, HTTPException, Path, Query, Depends
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from db import init_db, get_session
from sqlmodel import Session, select

@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db() 
    yield

app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BANDS = [
    {"id": 1, "name": "The Beatles", "genre": GenreChoices.ROCK.value},
    {"id": 2, "name": "Led Zeppelin", "genre": GenreChoices.ELECTRONIC.value},
    {"id": 3, "name": "Pink Floyd", "genre": GenreChoices.ROCK.value,
     "albums": [{"id": 1, "title": "The Dark Side of the Moon", "band_id": 3, "release_year": 1973}]},
    {"id": 4, "name": "Queen", "genre": GenreChoices.HIP_HOP.value},
]

@app.get("/bands")
async def bands(
    genre: GenreURLChoices | None = None,
    q: Annotated[str | None, Query(min_length=1, max_length=10)] = None,
    session: Session = Depends(get_session)
) -> list[Band]:
    band_list = session.exec(select(Band)).all()
    if genre:
        band_list = [band for band in band_list if band.genre.value.lower() == genre.value.lower()]
    if q:
        band_list = [band for band in band_list if q.lower() in band.name.lower()]
    if band_list:
        return band_list # type: ignore
    return band_list # type: ignore

@app.get("/bands/search", status_code=206)
async def about(band_id: Annotated[int, Query(title="The Band ID")],
                session: Session = Depends(get_session)) -> Band:
    band = session.get(Band, band_id)
    if band is None:
        raise HTTPException(status_code=404, detail="Band not found")
    return band

# @app.get("/bands/genre/{genre}")
# async def genre(genre: GenreURLChoices) -> list[BandWithID]:
#     filtered_bands = [BandWithID(**band) for band in BANDS if band["genre"].lower() == genre.value.lower()]
#     if filtered_bands:
#         return filtered_bands
#     raise HTTPException(status_code=404, detail="No bands found for this genre")

@app.post("/bands", status_code=201)
async def create_band(
    band_data: BandCreate,
    session: Session = Depends(get_session)
) -> Band:
    band = Band(name=band_data.name, genre=band_data.genre)
    session.add(band)
    if band_data.albums:
        for album_data in band_data.albums:
            album = Album(
                title=album_data.title, release_year=album_data.release_year, band=band
            ) # type: ignore
            session.add(album)
    session.commit()
    session.refresh(band)
    return band