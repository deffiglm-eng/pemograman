// modules/handler.js
// Berisi fungsi untuk menangani berbagai jenis URL request

const winners = require("../data/winners");

// Fungsi untuk menampilkan semua data
function getAllWinners() {
  return JSON.stringify(winners, null, 2);
}

// Fungsi untuk menampilkan data berdasarkan negara
function getByCountry() {
  const grouped = {};
  winners.forEach((w) => {
    if (!grouped[w.country]) grouped[w.country] = [];
    grouped[w.country].push(w);
  });
  return JSON.stringify(grouped, null, 2);
}

// Fungsi untuk menampilkan data berdasarkan nama
function getByName() {
  const grouped = {};
  winners.forEach((w) => {
    if (!grouped[w.name]) grouped[w.name] = [];
    grouped[w.name].push(w);
  });
  return JSON.stringify(grouped, null, 2);
}

// Fungsi utama handler
function handleRequest(url) {
  if (url === "/") {
    return getAllWinners();
  } else if (url === "/country") {
    return getByCountry();
  } else if (url === "/name") {
    return getByName();
  } else {
    return "Bad Request";
  }
}

module.exports = {
  handleRequest
};
