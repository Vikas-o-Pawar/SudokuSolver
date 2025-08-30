const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require('cors');

// routes
const boardRoute = require('./routes/fillBoard');
const SudokuBoard = require("./model/boardModel")

app.use(express.json());
app.use(cors());
app.use('/board', boardRoute);

// const board1 = [
//   [5, 3, 0, 0, 7, 0, 0, 0, 0],
//   [6, 0, 0, 1, 9, 5, 0, 0, 0],
//   [0, 9, 8, 0, 0, 0, 0, 6, 0],
//   [8, 0, 0, 0, 6, 0, 0, 0, 3],
//   [4, 0, 0, 8, 0, 3, 0, 0, 1],
//   [7, 0, 0, 0, 2, 0, 0, 0, 6],
//   [0, 6, 0, 0, 0, 0, 2, 8, 0],
//   [0, 0, 0, 4, 1, 9, 0, 0, 5],
//   [0, 0, 0, 0, 8, 0, 0, 7, 9]
// ];

// const board2 = [
//   [8, 2, 7, 1, 5, 4, 3, 9, 6],
//   [9, 6, 5, 3, 2, 7, 1, 4, 8],
//   [3, 4, 1, 6, 8, 9, 7, 5, 2],
//   [5, 9, 3, 4, 6, 8, 2, 7, 1],
//   [4, 7, 2, 5, 1, 3, 6, 8, 9],
//   [6, 1, 8, 9, 7, 2, 4, 3, 5],
//   [7, 8, 6, 2, 3, 5, 9, 1, 4],
//   [1, 5, 4, 7, 9, 6, 8, 2, 3],
//   [2, 3, 9, 8, 4, 1, 5, 6, 7]
// ];
// async function insertBoards() {
//   try {
//     await SudokuBoard.insertMany([
//       { board: board1 },
//       { board: board2 }
//     ]);
//     console.log('Boards inserted successfully');
//   } catch (error) {
//     console.error('Error inserting boards:', error.message);
//   } finally {
//     mongoose.connection.close();
//   }
// }

// insertBoards();

app.use((error, req, res, next) => {
    const status = error.statusCode || 500;
    const message = error.message;

    res.status(status).json({message: message});
});

mongoose.connect("mongodb://localhost:27017/board").
then(result => {
    app.listen(3000);
})
.catch(err => {
    console.log(err);
})