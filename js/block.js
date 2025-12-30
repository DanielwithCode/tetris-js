class Block {
    constructor(id) {
        this.id = id;
        this.cells = {};
        this.cellSize = 30;
        this.rowOffset = 0;
        this.columnOffset = 0;
        this.rotationState = 0;
        this.colors = Colors.getCellColors();
    }

    move(rows, columns) {
        this.rowOffset += rows;
        this.columnOffset += columns;
    }

    getCellPositions() {
        const tiles = this.cells[this.rotationState];
        const movedTiles = [];
        for (const position of tiles) {
            const newPosition = new Position(
                position.row + this.rowOffset,
                position.column + this.columnOffset
            );
            movedTiles.push(newPosition);
        }
        return movedTiles;
    }

    rotate() {
        this.rotationState += 1;
        if (this.rotationState === Object.keys(this.cells).length) {
            this.rotationState = 0;
        }
    }

    undoRotation() {
        this.rotationState -= 1;
        if (this.rotationState === -1) {
            this.rotationState = Object.keys(this.cells).length - 1;
        }
    }

    reset() {
        this.rotationState = 0;
        this.rowOffset = 0;
        this.columnOffset = 0;
    }

    draw(ctx, offsetX, offsetY) {
        const tiles = this.getCellPositions();
        for (const tile of tiles) {
            ctx.fillStyle = this.colors[this.id];
            ctx.fillRect(
                offsetX + tile.column * this.cellSize,
                offsetY + tile.row * this.cellSize,
                this.cellSize - 1,
                this.cellSize - 1
            );
        }
    }
}
