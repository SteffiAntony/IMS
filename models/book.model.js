const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  bookName: {
    type: String,
    required: [true, "Book name is required"],
    minlength: [5, "book name must be at least 5 character long"],
    maxlength: [100, "Book name should not exceed 100 characters"],
  },
  countInStock: {
    type: Number,
    required: [true, "BStock count is required"],
    minlength: [5, "Stock count cannot be less that 1"],
    maxlength: [200, "Stock count should not exceed 200"],
  },
  price: {
    type: Number,
    required: [true, "price is required"],
    minlength: [1, "price cannot be negative "],
    maxlength: [100, "price should not exceed $100 "],
  },
  dateCreated: {
    type: Date,
    default: Date.now,
  },
  image: {
    type: String,
    default: "",
    validate: {
      validator: function (v) {
        if (!v) return true;
        return /(https?:\/\/.*\.(?:png|jpg))/i.test(v);
      },
      message: "image must be a valid URL",
    },
  },
});

bookSchema.virtual("id").get(function () {
  return this._id.toHexString();
});

bookSchema.set("toJSON", {
  virtuals: true,
});

module.exports = mongoose.model("Book", bookSchema);
