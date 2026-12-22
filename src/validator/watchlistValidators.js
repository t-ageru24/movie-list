import { z } from "zod";

const addToWatchlistSchema = z.object({
  movieId: z.string().min(1, "Movie ID is required"),
  status: z
    .enum(["PLANNED", "WATCHING", "COMPLETED", "DROPPED"], {
      error: "Status must be one of: PLANNED, WATCHING, COMPLETED, DROPPED",
    })
    .optional(),
  rating: z.coerce
    .number()
    .int("Rating must be a whole number or integer")
    .min(0)
    .max(10)
    .optional(),
  notes: z.string().optional(),
});

const updateWatchlistSchema = z.object({
  status: z
    .enum(["PLANNED", "WATCHING", "COMPLETED", "DROPPED"], {
      error: "Status must be one of: PLANNED, WATCHING, COMPLETED, DROPPED",
    })
    .optional(),
  rating: z.coerce
    .number()
    .int("Rating must be a whole number or integer")
    .min(0)
    .max(10)
    .optional(),
  notes: z.string().optional(),
});

export { addToWatchlistSchema, updateWatchlistSchema };
