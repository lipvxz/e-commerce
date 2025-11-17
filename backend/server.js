const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const productRoutes = require("./routes/productRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// Rotas
app.use("/api/products", productRoutes);

// Conexão com MongoDB
mongoose.connect(process.env.DB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log("MongoDB conectado!");
  app.listen(5000, () => console.log("Servidor rodando na porta 5000"));
})
.catch(err => console.error(err));
