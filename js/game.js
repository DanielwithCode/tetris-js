class Game {
    constructor() {
        this.grid = new Grid();
        this.blocks = [
            new IBlock(), new JBlock(), new LBlock(), new OBlock(),
            new SBlock(), new TBlock(), new ZBlock()
        ];
        this.currentBlock = this.getRandomBlock();
        this.nextBlock = this.getRandomBlock();
        this.holdBlock = null;
        this.canHold = true;
        this.gameOver = false;
        this.score = 0;
        this.lockTimer = null;
        this.lockDelay = 300; // 0.5 seconds
    }

    moveDown() {
        this.currentBlock.move(1, 0);
        if (!this.blockInside() || !this.blockFits()) {
            this.currentBlock.move(-1, 0);
            // Start lock delay timer
            if (!this.lockTimer) {
                this.lockTimer = setTimeout(() => {
                    this.lockBlock();
                }, this.lockDelay);
            }
        } else {
            // Block moved successfully, clear lock timer
            this.clearLockTimer();
        }
    }

    moveLeft() {
        this.currentBlock.move(0, -1);
        if (!this.blockInside() || !this.blockFits()) {
            this.currentBlock.move(0, 1);
        } else {
            // Reset lock timer on successful move
            this.resetLockTimer();
        }
    }

    moveRight() {
        this.currentBlock.move(0, 1);
        if (!this.blockInside() || !this.blockFits()) {
            this.currentBlock.move(0, -1);
        } else {
            // Reset lock timer on successful move
            this.resetLockTimer();
        }
    }

    hardDrop() {
        let dropDistance = 0;
        while (true) {
            this.currentBlock.move(1, 0);
            if (!this.blockInside() || !this.blockFits()) {
                this.currentBlock.move(-1, 0);
                break;
            }
            dropDistance++;
        }
    }

    clearLockTimer() {
        if (this.lockTimer) {
            clearTimeout(this.lockTimer);
            this.lockTimer = null;
        }
    }

    resetLockTimer() {
        // If block is on ground, reset the lock timer
        this.currentBlock.move(1, 0);
        const isOnGround = !this.blockInside() || !this.blockFits();
        this.currentBlock.move(-1, 0);

        if (isOnGround) {
            this.clearLockTimer();
            this.lockTimer = setTimeout(() => {
                this.lockBlock();
            }, this.lockDelay);
        }
    }

    updateScore(linesCleared, moveDownPoints) {
        if (linesCleared === 1) {
            this.score += 50;
        } else if (linesCleared === 2) {
            this.score += 100;
        } else if (linesCleared === 3) {
            this.score += 170;
        } else if (linesCleared === 4) {
            this.score += 300;
        }
        this.score += moveDownPoints;
    }

    getRandomBlock() {
        if (this.blocks.length === 0) {
            this.blocks = [
                new IBlock(), new JBlock(), new LBlock(), new OBlock(),
                new SBlock(), new TBlock(), new ZBlock()
            ];
        }
        const randomIndex = Math.floor(Math.random() * this.blocks.length);
        const block = this.blocks[randomIndex];
        this.blocks.splice(randomIndex, 1);
        return block;
    }

    hold() {
        if (!this.canHold) {
            return;
        }

        if (this.holdBlock === null) {
            // First time holding - save current block and get next block
            this.holdBlock = this.currentBlock;
            this.holdBlock.reset(); // Reset hold block to initial state for display
            this.currentBlock = this.nextBlock;
            this.nextBlock = this.getRandomBlock();
        } else {
            // Swap current block with hold block
            const temp = this.currentBlock;
            this.currentBlock = this.holdBlock;
            this.holdBlock = temp;
            this.holdBlock.reset(); // Reset hold block to initial state for display
        }

        // Reset the current block to initial position
        this.currentBlock.reset();
        this.canHold = false;
    }

    lockBlock() {
        this.clearLockTimer();
        const tiles = this.currentBlock.getCellPositions();
        for (const position of tiles) {
            this.grid.grid[position.row][position.column] = this.currentBlock.id;
        }
        this.currentBlock = this.nextBlock;
        this.nextBlock = this.getRandomBlock();
        this.canHold = true; // Allow hold again after locking
        const rowsCleared = this.grid.clearFullRows();
        if (rowsCleared > 0) {
            this.updateScore(rowsCleared, 0);
        }
        if (!this.blockFits()) {
            this.gameOver = true;
        }
    }

    reset() {
        this.clearLockTimer();
        this.grid.reset();
        this.blocks = [
            new IBlock(), new JBlock(), new LBlock(), new OBlock(),
            new SBlock(), new TBlock(), new ZBlock()
        ];
        this.currentBlock = this.getRandomBlock();
        this.nextBlock = this.getRandomBlock();
        this.holdBlock = null;
        this.canHold = true;
        this.score = 0;
        this.gameOver = false;
    }

    blockFits() {
        const tiles = this.currentBlock.getCellPositions();
        for (const tile of tiles) {
            if (!this.grid.isEmpty(tile.row, tile.column)) {
                return false;
            }
        }
        return true;
    }

    rotate() {
        this.currentBlock.rotate();
        if (!this.blockInside() || !this.blockFits()) {
            this.currentBlock.undoRotation();
        } else {
            // Reset lock timer on successful rotation
            this.resetLockTimer();
        }
    }

    rotateCounterClockwise() {
        this.currentBlock.undoRotation();
        if (!this.blockInside() || !this.blockFits()) {
            this.currentBlock.rotate();
        } else {
            // Reset lock timer on successful rotation
            this.resetLockTimer();
        }
    }

    blockInside() {
        const tiles = this.currentBlock.getCellPositions();
        for (const tile of tiles) {
            if (!this.grid.isInside(tile.row, tile.column)) {
                return false;
            }
        }
        return true;
    }

    draw(ctx) {
        this.grid.draw(ctx);
        this.currentBlock.draw(ctx, 11, 11);

        // Draw next block
        if (this.nextBlock.id === 3) {
            this.nextBlock.draw(ctx, 255, 290);
        } else if (this.nextBlock.id === 4) {
            this.nextBlock.draw(ctx, 255, 280);
        } else {
            this.nextBlock.draw(ctx, 270, 270);
        }

        // Draw hold block
        if (this.holdBlock !== null) {
            if (this.holdBlock.id === 3) {
                this.holdBlock.draw(ctx, 255, 470);
            } else if (this.holdBlock.id === 4) {
                this.holdBlock.draw(ctx, 255, 460);
            } else {
                this.holdBlock.draw(ctx, 270, 450);
            }
        }
    }
}
