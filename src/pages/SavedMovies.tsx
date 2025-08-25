import React, { useEffect, useState } from "react";
import { Container, Typography } from "@mui/material";
import api from "../api/api";
import MovieCard from "../components/MovieCard";
import Grid from "@mui/material/Grid";

interface SavedMovie {
  _id: string;
  title: string;
  year: string;
  poster: string;
  imdbID: string;
}

const SavedMovies: React.FC = () => {
  const [movies, setMovies] = useState<SavedMovie[]>([]);
  const [error, setError] = React.useState("");

  const fetchSavedMovies = async () => {
    try {
      const res = await api.get("/movies/list");
      setMovies(res.data.movies);
    } catch {
      setError("Failed to load saved movies");
    }
  };

  useEffect(() => {
    fetchSavedMovies();
  }, []);

  const handleDelete = async (imdbID: string) => {
    try {
      const movie = movies.find((m) => m.imdbID === imdbID);
      if (!movie) return;
      await api.delete(`/movies/${movie._id}`);
      setMovies(movies.filter((m) => m._id !== movie._id));
    } catch {
      alert("Failed to delete movie");
    }
  };

  return (
    <Container>
      <Typography variant="h4" mt={4} mb={3}>
        Saved Movies
      </Typography>
      {error && <Typography color="error">{error}</Typography>}
      <Grid container spacing={2}>
        {movies.map((movie) => (
          <Grid {...({ item: true, key: movie.imdbID } as any)}>
            <MovieCard {...movie} saved onDelete={handleDelete} />
          </Grid>
        ))}
      </Grid>
      {movies.length === 0 && <Typography>No saved movies</Typography>}
    </Container>
  );
};

export default SavedMovies;
