const express = require("express");
const axios = require("axios");

const router = express.Router();

const API_KEY = process.env.TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";


// Get popular movies
router.get("/popular", async (req, res) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}`
    );

    res.json(response.data.results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Get movie details
router.get("/:id", async (req, res) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/movie/${req.params.id}?api_key=${API_KEY}`
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
