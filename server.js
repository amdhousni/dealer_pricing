/**
 * Dealer Pricing microservice.
 *
 * Node.js/Express backend of the dealer evaluation application. It returns the
 * price a dealer offers for a product, or the prices of every dealer selling it.
 */

const express = require("express");
const cors = require("cors");

const prices = require("./prices.json");

const app = express();
app.use(cors());

const PORT = process.env.PORT || 8080;

const lookup = (name) => {
  const key = name.toLowerCase();
  return Object.keys(prices).find((dealer) => dealer.toLowerCase() === key);
};

const priceOf = (dealer, product) => {
  const dealerKey = lookup(dealer);
  if (!dealerKey) return null;
  const productKey = Object.keys(prices[dealerKey]).find(
    (item) => item.toLowerCase() === product.toLowerCase()
  );
  if (!productKey) return null;
  return { dealer: dealerKey, product: productKey, price: prices[dealerKey][productKey] };
};

app.get("/", (req, res) => {
  res.json({
    service: "Dealer Pricing",
    endpoints: ["/price/<dealer>/<product>", "/allprice/<product>"],
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/price/:dealer/:product", (req, res) => {
  const offer = priceOf(req.params.dealer, req.params.product);
  if (!offer) {
    return res.status(404).json({
      message: `No price found for ${req.params.product} at ${req.params.dealer}`,
    });
  }
  return res.json({
    message: `The price of ${offer.product} at ${offer.dealer} is $${offer.price}`,
    dealer: offer.dealer,
    product: offer.product,
    price: offer.price,
  });
});

app.get("/allprice/:product", (req, res) => {
  const offers = Object.entries(prices)
    .map(([dealer, catalogue]) => {
      const productKey = Object.keys(catalogue).find(
        (item) => item.toLowerCase() === req.params.product.toLowerCase()
      );
      return productKey ? { key: dealer, value: catalogue[productKey] } : null;
    })
    .filter(Boolean);

  if (offers.length === 0) {
    return res
      .status(404)
      .json({ message: `No prices found for ${req.params.product}` });
  }
  return res.json({ product: req.params.product, prices: offers });
});

app.listen(PORT, () => {
  console.log(`Dealer Pricing microservice listening on port ${PORT}`);
});
