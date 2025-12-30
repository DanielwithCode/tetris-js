class Grid {
    constructor() {
        this.numRows = 20;
        this.numCols = 10;
        this.cellSize = 30;
        this.grid = Array.from({ length: this.numRows }, () =>
            Array(this.numCols).fill(0)
        );
        this.colors = Colors.getCellColors();
    }

    printGrid() {
        for (let row = 0; row < this.numRows; row++) {
            let rowString = '';
            for (let column = 0; column < this.numCols; column++) {
                rowString += this.grid[row][column] + ' ';
            }
            console.log(rowString);
        }
    }

    isInside(row, column) {
        return row >= 0 && row < this.numRows && column >= 0 && column < this.numCols;
    }

    isEmpty(row, column) {
        return this.grid[row][column] === 0;
    }

    isRowFull(row) {
        for (let column = 0; column < this.numCols; column++) {
            if (this.grid[row][column] === 0) {
                return false;
            }
        }
        return true;
    }

    clearRow(row) {
        for (let column = 0; column < this.numCols; column++) {
            this.grid[row][column] = 0;
        }
    }

    moveRowDown(row, numRows) {
        for (let column = 0; column < this.numCols; column++) {
            this.grid[row + numRows][column] = this.grid[row][column];
            this.grid[row][column] = 0;
        }
    }

    clearFullRows() {
        let completed = 0;
        for (let row = this.numRows - 1; row >= 0; row--) {
            if (this.isRowFull(row)) {
                this.clearRow(row);
                completed += 1;
            } else if (completed > 0) {
                this.moveRowDown(row, completed);
            }
        }
        return completed;
    }

    reset() {
        for (let row = 0; row < this.numRows; row++) {
            for (let column = 0; column < this.numCols; column++) {
                this.grid[row][column] = 0;
            }
        }
    }

    draw(ctx) {
        for (let row = 0; row < this.numRows; row++) {
            for (let column = 0; column < this.numCols; column++) {
                const cellValue = this.grid[row][column];
                const x = column * this.cellSize + 11;
                const y = row * this.cellSize + 11;

                // Fill cell
                ctx.fillStyle = this.colors[cellValue];
                ctx.fillRect(x, y, this.cellSize - 1, this.cellSize - 1);

                // Draw subtle border for empty cells
                if (cellValue === 0) {
                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
                    ctx.lineWidth = 0.5;
                    ctx.strokeRect(x, y, this.cellSize - 1, this.cellSize - 1);
                }
            }
        }
    }
}
