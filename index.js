const express = require("express");
const mongoose = require("mongoose");
const i18next = require("i18next");
const backend = require("i18next-fs-backend");
const middleware = require("i18next-http-middleware");

require("dotenv").config();
const app = express();
const connectionString = process.env.CONNECTION_STRING;
const bookRouter = require("./routes/books.routes");
i18next
  .use(backend)
  .use(middleware.LanguageDetector)
  .init({
    fallbackLng: "en",
    backend: {
      loadPath: "./locals/{{lng}}.json",
    },
  });

app.use(middleware.handle(i18next));
app.use(express.json());
app.use("/books", bookRouter);
const port = 3000;

mongoose
  .connect(connectionString)
  .then(() => {
    console.log("connected to MongoDB");
    app.listen(port, () => {
      console.log(`App listening on port ${port}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });
