import express from 'express';
import cors from 'cors';

export const app = express();

app.use(cors())
//config backend
app.use(express.json({limit:'20kb'}));

app.use(express.urlencoded({limit:'20kb',extended:true}));

// routes
import movieRouter from "./routes/movie.route.js";

app.use('/api/v1/movies',movieRouter);

 