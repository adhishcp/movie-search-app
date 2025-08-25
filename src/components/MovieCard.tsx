import React from "react";
import { Card, CardMedia, CardContent, Typography, CardActions, Button } from "@mui/material";

interface MovieCardProps {
  title: string;
  year: string;
  poster: string;
  imdbID: string;
  onSave?: (movie: { title: string; year: string; poster: string; imdbID: string }) => void;
  onDelete?: (imdbID: string) => void;
  saved?: boolean;
}

const MovieCard: React.FC<MovieCardProps> = ({ title, year, poster, imdbID, onSave, onDelete, saved }) => {
  return (
    <Card sx={{ width: 220 }}>
      <CardMedia
        component="img"
        height="300"
        image={poster !== "N/A" ? poster : "https://via.placeholder.com/220x300?text=No+Image"}
        alt={title}
      />
      <CardContent>
        <Typography variant="subtitle1" noWrap>{title}</Typography>
        <Typography variant="body2" color="text.secondary">{year}</Typography>
      </CardContent>
      <CardActions>
        {!saved && onSave && (
          <Button size="small" onClick={() => onSave({ title, year, poster, imdbID })}>
            Save
          </Button>
        )}
        {saved && onDelete && (
          <Button size="small" color="error" onClick={() => onDelete(imdbID)}>
            Delete
          </Button>
        )}
      </CardActions>
    </Card>
  );
};

export default MovieCard;
