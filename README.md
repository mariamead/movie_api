# Movie-Ratings-Watchlist API

The Movie-Ratings-Watchlist API allows users to search for movies, rate them, and manage a 
personalized watchlist. It also supports user profiles, role-based permissions, and administrative controls.

This project demonstrates the application of concepts learned in the Backend Development course, 
integrating multiple modules into a final project.

## Features

- User profile creation
- Search all movies or by ID
- Add movies to a watchlist
- Rate or review movies.

## Role-Based Access 

- Users: Lookup movies, create watchlists, ratings, comments and user profile.
- Moderator: Manage and moderate ratings and comments
- Admins: Oversee and control the application

## Installation

- Clone the repository
```bash 
git clone https://github.com/MariaMead/movie_api.git
cd movie_api

```

- Install dependencies
```bash
npm install
```

- Start the server
```bash
npm start
```


## API Endpoints

- Returns a list of movies

```bash
GET /api/v1/movies
```

- Response
```json
[
    {
        "id": "m20j1MMBaDpsrD3tWebM",
        "title": "Inception",
        "description": "A mind-bending thriller about infiltrating dreams",
        "genre": "Sci-Fi",
        "createdAt": "2025-12-01T14:50:35.399Z",
    }
]
```
- Create user profile

```bash
POST /api/v1/userProfiles
```

- Required body example
```bash

{
    "username": "yourUserName",
    "name": "Your Name",
    "email": "yourEmail@example.com"
}

```