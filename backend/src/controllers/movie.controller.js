import { getDb } from "../config/db.js";

const getMovies = async (req, res) => {
  try {
    //connection pool
    const db = getDb();

    const movies = await db.collection("movies").find().limit(5).toArray();
    return res.status(200).json(movies);
  } catch (error) {
    console.error("Error fetching movies:", error);
    res.status(500).json({ error: "Could not fetch the documents" });
  }
};

const getMoviesWithPoster = async (req, res) => {
  try {
    const db = getDb();

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const skip = (page-1)*limit;

    const movies = await db
      .collection("movies")
      .find({ 
        $and:[
            {"imdb.rating": { $gt: 8 }},
            { poster: { $exists: true }}
        ]
       })
      .skip(skip)
      .limit(limit)
      .toArray();

    const totalMoviesCount = await db.collection('movies').countDocuments();

    return res.status(200).json({
        movies:movies,
        currentPage:page,
        totalPage:Math.ceil(totalMoviesCount/limit),
        totalMovies:totalMoviesCount
    });

  } catch (error) {
    console.error("Error fetching movies:", error);
    res.status(500).json({ error: "Could not fetch the documents" });
  }
};
export { getMovies,getMoviesWithPoster };
