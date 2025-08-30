const boardModel = require("../model/boardModel");
const sudokuboard = require("../model/boardModel")

exports.fetchBoard = async (req, res, next) => {
    let randomBoard;
    try {
        const board = await sudokuboard.aggregate([{ $sample: { size : 1}}]);
        if(board.length > 0) {
            randomBoard = board[0].board;

            res.status(201).json({message: "board fetched", board:  randomBoard});
        } else {
            const error = new Error("Board couldn't be fetched");
            error.statusCode = 404;
            throw error;
        }

    } catch(err) {
        if(!err.statusCode) {
            err.statusCode = 500;
        }

        return next(err);
    }
}