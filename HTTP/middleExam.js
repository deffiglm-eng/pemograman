// =============================================================
// MIDDLE EXAM - PEMROGRAMAN BERBASIS PLATFORM
// Topik: Modularization & Package (Node.js - JavaScript)
// Soal 1: Perkebunan Cerdas
// Soal 2: Deteksi SKAK Raja oleh Benteng
// =============================================================

// =============================
// === Modul 1: Perkebunan ===
// =============================

// Object Literal untuk data cuaca
const weatherData = {
  temperatureC: 25,   // suhu dalam °C
  humidityPercent: 60, // kelembapan (%)
  windKmH: 10          // kecepatan angin (km/h)
};

// Array 2D untuk lahan perkebunan
const landGrid = [
  ["subur", "subur", "subur", "kering"],
  ["kering", "kering", "subur", "kering"],
  ["subur", "subur", "subur", "kering"],
  ["tandus", "tandus", "tandus", "tandus"]
];

// Fungsi untuk mengecek apakah cuaca cocok
function isWeatherSuitable(weather) {
  const tempOk = weather.temperatureC >= 20 && weather.temperatureC <= 30;
  const humidityOk = weather.humidityPercent > 50;
  const windOk = weather.windKmH < 15;
  return tempOk && humidityOk && windOk;
}

// Fungsi utama analisis lahan
function analyzePlantation(land, weather) {
  const grid = JSON.parse(JSON.stringify(land)); // clone agar aman
  let totalSubur = 0;
  let warnings = [];

  // periksa tiap baris
  for (let i = 0; i < grid.length; i++) {
    let row = grid[i];
    let suburCount = 0;
    for (let j = 0; j < row.length; j++) {
      if (row[j] === "subur") suburCount++;
    }

    // jika < 50% subur, ubah semua jadi kering
    if (suburCount < row.length / 2) {
      for (let j = 0; j < row.length; j++) {
        grid[i][j] = "kering";
      }
      warnings.push(`Baris ${i + 1} kurang dari 50% subur → seluruh baris menjadi 'kering'`);
    }
  }

  // hitung total subur setelah penyesuaian
  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
      if (grid[i][j] === "subur") totalSubur++;
    }
  }

  const weatherSuitable = isWeatherSuitable(weather);
  const totalDitani = weatherSuitable ? totalSubur : 0;

  if (!weatherSuitable) {
    warnings.push(" Cuaca tidak cocok untuk bercocok tanam!");
  }

  return { totalSubur, totalDitani, weatherSuitable, warnings, grid };
}

// =============================
// === Modul 2: Permainan Catur ===
// =============================

// Array 2D papan catur
const chessBoard = [
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", "R", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", "K", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."]
];

// Fungsi untuk mencari posisi King atau Rook
function findPiece(board, piece) {
  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[i].length; j++) {
      if (board[i][j] === piece) return { r: i, c: j };
    }
  }
  return null;
}

// Fungsi untuk mengecek apakah jalur antara King dan Rook bersih
function isPathClear(board, start, end) {
  if (start.r === end.r) {
    // baris sama → cek kolom di antaranya
    const min = Math.min(start.c, end.c);
    const max = Math.max(start.c, end.c);
    for (let c = min + 1; c < max; c++) {
      if (board[start.r][c] !== ".") return false;
    }
    return true;
  } else if (start.c === end.c) {
    // kolom sama → cek baris di antaranya
    const min = Math.min(start.r, end.r);
    const max = Math.max(start.r, end.r);
    for (let r = min + 1; r < max; r++) {
      if (board[r][start.c] !== ".") return false;
    }
    return true;
  }
  return false;
}

// Fungsi utama cek apakah Raja kena SKAK
function isKingInCheck(board) {
  const king = findPiece(board, "K");
  const rooks = [];
  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[i].length; j++) {
      if (board[i][j] === "R") rooks.push({ r: i, c: j });
    }
  }

  for (const rook of rooks) {
    // Benteng menyerang jika sejajar dan jalur bersih
    if ((rook.r === king.r || rook.c === king.c) && isPathClear(board, rook, king)) {
      return { inCheck: true, rook, king };
    }
  }

  return { inCheck: false };
}

// =============================================================
// =============== BAGIAN UTAMA PROGRAM ========================
// =============================================================

console.log("=== SOAL 1: PERKEBUNAN CERDAS ===");

const result = analyzePlantation(landGrid, weatherData);

console.log(`Total petak subur: ${result.totalSubur}`);
console.log(`Total petak yang ditanami: ${result.totalDitani}`);

if (result.weatherSuitable) {
  console.log(" Cuaca cocok untuk bercocok tanam");
} else {
  console.log(" Cuaca tidak cocok untuk bercocok tanam");
}

if (result.warnings.length > 0) {
  console.log("Peringatan:");
  result.warnings.forEach(w => console.log("- " + w));
}

console.log("\nGrid lahan setelah penyesuaian:");
result.grid.forEach((row, i) => console.log(`Baris ${i + 1}: ${row.join(", ")}`));

console.log("\n=== SOAL 2: CEK SKAK RAJA & BENTENG ===");

const checkResult = isKingInCheck(chessBoard);

if (checkResult.inCheck) {
  console.log(" SKAK!");
  console.log(
    `Benteng di (${checkResult.rook.r},${checkResult.rook.c}) mengancam Raja di (${checkResult.king.r},${checkResult.king.c})`
  );
} else {
  console.log(" Aman — Raja tidak terkena ancaman Benteng.");
}
