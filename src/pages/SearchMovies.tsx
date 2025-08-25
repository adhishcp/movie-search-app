import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Grid,
  Typography,
  Box,
} from "@mui/material";
import api from "../api/api";
import MovieCard from "../components/MovieCard";

interface Movie {
  title: string;
  year: string;
  poster: string;
  imdbID: string;
}

const SearchMovies: React.FC = () => {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    setError("");
    if (!query.trim()) return setError("Enter a movie title to search");

    try {
      const res = await api.get(
        `/movies/search?title=${encodeURIComponent(query)}`
      );
      setMovies(res.data.movies);
      if (res.data.movies.length === 0) setError("No movies found");
    } catch (err: any) {
      setError("Error searching movies");
    }
  };

  const handleSave = async (movie: Movie) => {
    try {
      await api.post("/movies/save", movie);
      alert(`Saved movie: ${movie.title}`);
    } catch {
      alert("Failed to save movie; it may be already saved");
    }
  };

  return (
    <Container>
      <Box sx={{ mb: 2, mt: 4, display: "flex", gap: 1 }}>
        <TextField
          label="Search Movies"
          fullWidth
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button variant="contained" onClick={handleSearch}>
          Search
        </Button>
      </Box>
      {error && (
        <Typography color="error" mb={2}>
          {error}
        </Typography>
      )}
      <Grid container spacing={2}>
        {movies.map((movie) => (
          <Grid {...({ item: true, key: movie.imdbID } as any)}>
            <MovieCard {...movie} onSave={handleSave} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default SearchMovies;
