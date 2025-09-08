from enum import Enum
from datetime import date
from sqlmodel import SQLModel, Field, Relationship
from pydantic import BaseModel, field_validator

class GenreURLChoices(Enum):
    ROCK = "rock"
    ELECTRONIC = "electronic"
    HIP_HOP = "hip-hop"
    
class GenreChoices(Enum):
    ROCK = "Rock"
    ELECTRONIC = "Electronic"
    HIP_HOP = "Hip-Hop"

class AlbumBase(SQLModel):
    title: str
    release_year: date
    band_id: int | None = Field(default=None, foreign_key="band.id")
    
class Album(AlbumBase, table=True):
    id: int = Field(default=None, primary_key=True)
    band: "Band" = Relationship(back_populates="albums")

class BandBase(SQLModel):
    name: str = Field(..., description="The name of the band")
    genre: GenreChoices = Field(..., description="The genre of the band")
    
class BandCreate(BandBase):
    albums: list[AlbumBase] | None = None
    @field_validator('genre', mode='before')
    def title_case_genre(cls, value):
        return value.title()
    
class Band(BandBase, table=True):
    id: int = Field(default=None, primary_key=True)
    albums: list[Album] = Relationship(back_populates="band")