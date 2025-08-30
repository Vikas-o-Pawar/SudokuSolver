export class SudokuSolver {

  solve(board: (string | number)[][]): boolean {
    const n = board.length;
    let row = -1, col = -1;
    let foundEmpty = false;

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (board[i][j] === 0) {
          row = i;
          col = j;
          foundEmpty = true;
          break;
        }
      }
      if (foundEmpty) break;
    }

    if (!foundEmpty) return true;

    for (let number = 1; number <= 9; number++) {
      if (this.isSafe(board, row, col, number)) {
        board[row][col] = number;
        if (this.solve(board)) return true;
        board[row][col] = 0; // backtrack
      }
    }

    return false; // no valid number found
  }

  private isSafe(board: (string | number)[][], row: number, col: number, num: number): boolean {
    for (let i = 0; i < board.length; i++) {
      if (board[row][i] === num || board[i][col] === num) return false;
    }

    const sqrt = Math.floor(Math.sqrt(board.length));
    const rowStart = row - (row % sqrt);
    const colStart = col - (col % sqrt);

    for (let r = rowStart; r < rowStart + sqrt; r++) {
      for (let c = colStart; c < colStart + sqrt; c++) {
        if (board[r][c] === num) return false;
      }
    }

    return true;
  }

  /** returns false immediately if any duplicate 1–9 appears in row/col/box */
validateInitial(board: (number| string)[][]): boolean {
  // check rows
  for (let r = 0; r < 9; r++) {
    const seen = new Set<(number | string)>()
    for (let c = 0; c < 9; c++) {
      const v = board[r][c]
      if (v !== 0) {
        if (seen.has(v)) return false
        seen.add(v)
      }
    }
  }
  // check cols
  for (let c = 0; c < 9; c++) {
    const seen = new Set<(number | string)>()
    for (let r = 0; r < 9; r++) {
      const v = board[r][c]
      if (v !== 0) {
        if (seen.has(v)) return false
        seen.add(v)
      }
    }
  }
  // check 3×3 boxes
  for (let br = 0; br < 3; br++) {
    for (let bc = 0; bc < 3; bc++) {
      const seen = new Set<(number | string)>()
      for (let r = br * 3; r < br * 3 + 3; r++) {
        for (let c = bc * 3; c < bc * 3 + 3; c++) {
          const v = board[r][c]
          if (v !== 0) {
            if (seen.has(v)) return false
            seen.add(v)
          }
        }
      }
    }
  }
  return true
}


  display(board: (string | number)[][]): void {
    board.forEach(row => console.log(row.join(' ')));
  }
}