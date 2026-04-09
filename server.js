const express = require("express");
const products = require("./data");

const app = express();
const PORT = 3000;

app.get("/search", (req, res) => {

  const { q, category, minPrice, maxPrice } = req.query;

  // Edge case: minPrice > maxPrice
  if (minPrice && maxPrice) {
    if (Number(minPrice) > Number(maxPrice)) {
      return res.status(400).json({
        success: false,
        error: "Invalid price range: minPrice cannot be greater than maxPrice",
      });
    }
  }

  // Start with ALL products
  let results = [...products];

  // Filter by name
  if (q && q.trim() !== "") {
    results = results.filter((p) =>
      p.name.toLowerCase().includes(q.toLowerCase())
    );
  }

  // Filter by category
  if (category && category.trim() !== "") {
    results = results.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  // Filter by min price
  if (minPrice) {
    results = results.filter((p) => p.price >= Number(minPrice));
  }

  // Filter by max price
  if (maxPrice) {
    results = results.filter((p) => p.price <= Number(maxPrice));
  }

  return res.status(200).json({
    success: true,
    totalFound: results.length,
    results: results,
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
  console.log(`🔍 Try: http://localhost:${PORT}/search`);
  console.log(`🔍 Try: http://localhost:${PORT}/search?q=laptop`);
});