// Pre-fills the video search cache in MongoDB for the app's suggested words.
// YouTube blocks transcript downloads from cloud hosts (Render), so run this from
// your own computer:  cd backend && node scripts/seed-searches.js [word ...]
// Uses MONGO_URI and API_KEY from backend/.env. Each word costs ~101 YouTube quota units.
require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });
const mongoose = require("mongoose");
const { findVideo } = require("../models/youtubeLib");

const DEFAULT_WORDS = [
  "päivä", "koira", "kissa", "kiitos", "kirja", "talo", "auto", "vesi", "ystävä", "ruoka",
  "aurinko", "sade", "kello", "ikkuna", "metsä", "järvi", "kesä", "talvi", "lapsi", "opettaja",
];

(async () => {
  const words = process.argv.slice(2).length ? process.argv.slice(2) : DEFAULT_WORDS;
  await mongoose.connect(process.env.MONGO_URI);
  for (const word of words) {
    try {
      const res = await findVideo(word);
      console.log(`${word}: ${res.total} clips`);
    } catch (err) {
      console.log(`${word}: failed (${err.message})`);
    }
  }
  await mongoose.disconnect();
})();
