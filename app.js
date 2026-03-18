// Main application entry point
const express = require("express");

const routes = require("./routes/routes");
const initKafka = require("./kafka/init");

const app = express();

app.use(express.json());
app.use("/api", routes);

const PORT = 4000;

const start = async () => {

  await initKafka();

  app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
  });

};

start();