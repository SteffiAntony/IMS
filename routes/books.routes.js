const express = require("express");
const mongoose = require("mongoose");
const {
  createBookValidation,
  updateBookValidation,
  idValidation,
  handleValidationResult,
} = require("../validators/book.validator");
const { param } = require("express-validator");
const router = express.Router();
const BookModel = require("../models/book.model");

router.post(
  "/",
  createBookValidation,
  handleValidationResult,
  async (req, res) => {
    try {
      const newBook = await BookModel.create(req.body);
      res.status(201).send(newBook);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },
);

router.get("/", async (req, res) => {
  try {
    const books = await BookModel.find();
    res.status(200).send(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get("/:id", idValidation, handleValidationResult, async (req, res) => {
  try {
    const book = await BookModel.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: req.t("bookNotFound") });
    }
    res.status(200).send(book);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete(
  "/:id",
  idValidation,
  handleValidationResult,
  async (req, res) => {
    try {
      const deletedBook = await BookModel.findByIdAndDelete(req.params.id);
      if (!deletedBook) {
        return res.status(404).json({ message: req.t("bookNotFound") });
      }
      res.status(200).json({ message: req.t("bookDeleted") });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },
);

router.put(
  "/:id",
  idValidation,
  updateBookValidation,
  handleValidationResult,
  async (req, res) => {
    try {
      const updateBook = await BookModel.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true },
      );
      if (!updateBook) {
        return res.status(404).json({ message: req.t("bookNotFound") });
      }
      res.status(200).json({ message: req.t("bookUpdated") });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },
);

module.exports = router;
