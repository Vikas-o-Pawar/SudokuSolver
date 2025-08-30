const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const boardSchema = new Schema({
  board: {
    type: [[Number]], // This defines an array of arrays of numbers
    required: true,
    validate: {
      validator: board =>
        Array.isArray(board) &&
        board.length === 9 &&
        board.every(
          row => Array.isArray(row) && row.length === 9 && row.every(num => typeof num === 'number')
        ),
      message: 'Board must be a 9x9 grid of numbers.'
    }
  }
});

module.exports = mongoose.model("sudokuboard", boardSchema);