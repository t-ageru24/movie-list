import { prisma } from "../config/db.js";

const addToWatchlist = async (req, res) => {
  const { movieId, status, rating, notes } = req.body;
  const { userId } = req;

  if (!userId || !movieId) {
    return res.status(400).json({ error: "userId and movieId are required" });
  }

  const movie = await prisma.movie.findUnique({
    where: { id: movieId },
  });

  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  // Check if the movie is already in the user's watchlist
  const existingInWatchlist = await prisma.watchListItem.findUnique({
    where: {
      userId_movieId: {
        userId: userId,
        movieId: movieId,
      },
    },
  });

  if (existingInWatchlist) {
    return res.status(400).json({ error: "Movie already in the watchlist" });
  }

  const watchlistItem = await prisma.watchListItem.create({
    data: {
      userId,
      movieId: movie.id,
      status,
      rating,
      notes,
    },
  });
  res.status(201).json({ status: "Movie added to watchlist", watchlistItem });
};

//remove from watchlist, update status, rating, and notes can be added here in the future
const removeFromWatchlist = async (req, res) => {
  const watchListItem = await prisma.watchListItem.findUnique({
    where: { id: req.params.id },
  });

  //only the user who added the movie to the watchlist can remove it
  if (!watchListItem || watchListItem.userId !== req.userId) {
    return res.status(403).json({
      error: "You are not authorized to remove this movie from the watchlist",
    });
  }

  if (!userId || !movieId) {
    return res.status(400).json({ error: "userId and movieId are required" });
  }

  const watchlistItem = await prisma.watchListItem.delete({
    where: {
      userId_movieId: {
        userId: userId,
        movieId: movieId,
      },
    },
  });

  res.json({ status: "Movie removed from watchlist", watchlistItem });
};

//update watchlist item
const updateWatchlist = async (req, res) => {
  const { status, rating, notes } = req.body;
  const { id } = req.params;

  const watchlistItem = await prisma.watchListItem.update({
    where: { id },
    data: {
      status,
      rating,
      notes,
    },
  });

  res.json({ status: "Watchlist item updated", watchlistItem });
};

export { addToWatchlist, removeFromWatchlist, updateWatchlist };
