require("dotenv").config();

console.log("API KEY:", process.env.TMDB_API_KEY);

const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());


const BASE_URL = "https://api.themoviedb.org/3";

const headers = {
  Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
  "Content-Type": "application/json;charset=utf-8",
};



// Test route
app.get("/", (req, res) => {
  res.send("Backend working");
});



// Popular movies
app.get("/api/movies/popular", async (req, res) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/movie/popular`,
      { headers }
    );


    res.json(response.data.results);
  
  } catch (error) {
    console.log(error.response?.data || error.message);

    res.status(500).json({
      error: error.response?.data || error.message
    });
  }

});


// Movie details
app.get("/api/movies/:id", async (req, res) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/movie/${req.params.id}`,
      { headers }
    );

    res.json(response.data);
  } catch (error) {
     res.status(500).json({
      error: error.response?.data || error.message
    });

  }
});


// Search movies
app.get("/api/search", async (req, res) => {
  try {

    const query = req.query.q;

    if (!query) {
      return res.status(400).json({
        error: "Search query is required"
      });
    }

    const response = await axios.get(
      `${BASE_URL}/search/movie`,
      {
        headers,
        params: {
          query: query,
          include_adult: false,
          language: "en-US",
          page: 1
        }
      }
    );

    res.json(response.data.results);

  } catch (error) {

    console.log(error.response?.data || error.message);

    res.status(500).json({
      error: error.response?.data || error.message
    });

  }
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
