const { body } = require("express-validator");

const bookValidator = [
  body("title").trim().notEmpty().withMessage("Title is required").isLength({ max: 200 }),
  body("description").trim().notEmpty().withMessage("Description is required").isLength({ min: 10 }),
  body("author").trim().notEmpty().withMessage("Author is required"),
  body("category").trim().notEmpty().withMessage("Category is required"),
];

const reviewValidator = [
  body("rating").notEmpty().withMessage("Rating is required").isInt({ min: 1, max: 5 }).withMessage("Rating must be between 1 and 5"),
  body("comment").trim().notEmpty().withMessage("Comment is required").isLength({ max: 500 }),
];

module.exports = { bookValidator, reviewValidator };
