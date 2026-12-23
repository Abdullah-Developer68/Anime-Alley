// Runs the real backend on a temporary in-memory database
const { MongoMemoryReplSet } = require("mongodb-memory-server");
const products = require("./data/products.json");

// Dummy keys, so no real service is used
Object.assign(process.env, {
  PORT: "3000",
  JWT_KEY: "test-key",
  STRIPE_SECRET_KEY: "test-key",
  GOOGLE_CLIENT_ID: "test-id",
  GOOGLE_CLIENT_SECRET: "test-key",
});

const start = async () => {
  const database = await MongoMemoryReplSet.create();
  process.env.MONGODB_URI = database.getUri("anime-alley-test");

  const dbConnect = require("../server/db/dbConnect.js");
  const Product = require("../server/db/models/product.model.js");
  await dbConnect();
  await Product.insertMany(products);

  require("../server/app.js");

  // All tests share one IP, so clear the request limits every second
  const RateLimit = require("../server/db/models/rateLimit.model.js");
  setInterval(() => RateLimit.deleteMany().exec(), 1000);
};

start();
