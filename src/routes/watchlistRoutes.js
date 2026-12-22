import express from "express";
import {
  addToWatchlist,
  removeFromWatchlist,
  updateWatchlist,
} from "../controllers/watchlistController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequestMiddleware.js";
import {
  addToWatchlistSchema,
  updateWatchlistSchema,
} from "../validator/watchlistValidators.js";

const router = express.Router();

router.use(authMiddleware); // Apply authMiddleware to all routes in this router

router.post("/", validateRequest(addToWatchlistSchema), addToWatchlist);
router.delete("/:id", removeFromWatchlist);
router.put("/:id", validateRequest(updateWatchlistSchema), updateWatchlist);
// router.post("/login", login);
// router.post("/logout", logout);

export default router;
