import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { SudokuSolver } from './sudokuAlgorithm';
import { FormsModule } from '@angular/forms';
import { MyNavbarComponent } from './my-navbar/my-navbar.component';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [NgFor, FormsModule, MyNavbarComponent, CommonModule, HttpClientModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  standalone: true
})


export class AppComponent {
  title = 'sudokusolver';

  // invalidBoard: (number|string)[][] = 
  // [[5, 1, 6, 8, 4, 9, 7, 3, 2],
  // [3, 0, 7, 6, 0, 5, 0, 0, 0],
  // [8, 0, 9, 7, 0, 0, 0, 6, 5],
  // [1, 3, 5, 0, 6, 0, 9, 0, 7],
  // [4, 7, 2, 5, 9, 1, 0, 0, 6],
  // [9, 6, 8, 3, 7, 0, 0, 5, 0],
  // [2, 5, 3, 1, 8, 6, 0, 7, 4],
  // [6, 8, 4, 2, 5, 7, 0, 0, 0],
  // [7, 9, 1, 0, 3, 0, 5, 0, 0],]

  emptyBoard: (number|string)[][] = Array.from({length: 9}, () => Array(9).fill(null));


  
  resetSudoku(): void {
    this.emptyBoard = Array.from({length: 9}, () => Array(9).fill(''));
  }

  

  solveBoard(): void {
    const solver = new SudokuSolver();

    for(let i = 0; i < 9; i++) {
      for(let j=0; j < 9; j++) {
        if(this.emptyBoard[i][j] === undefined || this.emptyBoard[i][j] === '') {
          this.emptyBoard[i][j] = 0;
        } 

        const value = this.emptyBoard[i][j];
        if(typeof value === 'string') {
          this.emptyBoard[i][j] = parseInt(value) || 0;
        }
      }
    }

    const sudoku = new SudokuSolver();
    let isValidBoard = sudoku.validateInitial(this.emptyBoard);

    if(isValidBoard && sudoku.solve(this.emptyBoard)) {
      sudoku.display(this.emptyBoard);
    } else {
      alert("Can't solve")
    }


    if(!isValidBoard) {
      this.emptyBoard = Array.from({length: 9}, () => Array(9).fill(''));
    }
  }

  autoFillBoard() {
    this.http.get<{board: (number | string)[][] }>('http://localhost:3000/board/fetchBoard')
      .subscribe({
        next: (response) => {
          this.emptyBoard = response.board
        },
        error: (error) => {
          console.log('Error fetching board', error);
        }
      });
  }

  


  constructor(private http: HttpClient) {
  }


             
}
