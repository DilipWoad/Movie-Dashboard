import { Router } from "express";
import { getMovies, getMoviesWithPoster } from "../controllers/movie.controller.js";


const router = Router();

router.route('/').get(getMoviesWithPoster)
// router.route('/poster').get(getMoviesWithPoster)

export default router