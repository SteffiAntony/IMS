const { body, validationResult, param } = require("express-validator");

const createBookValidation = [
  body("bookName")
    .notEmpty()
    .withMessage((value, { req }) => req.t("bookNameRequired"))
    .isLength({ min: 5, max: 100 })
    .withMessage((value, { req }) => req.t("bookNameLength")),

  body("countInStock")
    .notEmpty()
    .withMessage((value, { req }) => req.t("countInStockRequired"))
    .isInt({ min: 5, max: 100 })
    .withMessage((value, { req }) => req.t("countInStockRange")),

  body("price")
    .notEmpty()
    .withMessage((value, { req }) => req.t("priceRequired"))
    .isFloat({ min: 1, max: 100 })
    .withMessage((value, { req }) => req.t("priceRange")),

  body("image")
    .notEmpty()
    .withMessage((value, { req }) => req.t("imageRequired"))
    .isURL()
    .withMessage((value, { req }) => req.t("imageUrlValid")),
];

const updateBookValidation = [
  body("bookName")
    .optional()
    .isLength({ min: 5, max: 100 })
    .withMessage((value, { req }) => req.t("bookNameLength")),

  body("countInStock")
    .optional()
    .isInt({ min: 5, max: 100 })
    .withMessage((value, { req }) => req.t("countInStockRange")),

  body("price")
    .optional()
    .isFloat({ min: 1, max: 100 })
    .withMessage((value, { req }) => req.t("priceRange")),

  body("image")
    .optional()
    .isURL()
    .withMessage((value, { req }) => req.t("imageUrlValid")),
];

const idValidation = [
  param("id")
    .isMongoId()
    .withMessage((value, { req }) => req.t("bookIdInvalid")),
];

const handleValidationResult = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

module.exports = {
  createBookValidation,
  updateBookValidation,
  idValidation,
  handleValidationResult,
};
