class LBlock extends Block {
    constructor() {
        super(1);
        this.cells = {
            0: [new Position(0, 2), new Position(1, 0), new Position(1, 1), new Position(1, 2)],
            1: [new Position(0, 1), new Position(1, 1), new Position(2, 1), new Position(2, 2)],
            2: [new Position(1, 0), new Position(1, 1), new Position(1, 2), new Position(2, 0)],
            3: [new Position(0, 0), new Position(0, 1), new Position(1, 1), new Position(2, 1)]
        };
        this.move(0, 3);
    }

    reset() {
        this.rotationState = 0;
        this.rowOffset = 0;
        this.columnOffset = 3;
    }
}

class JBlock extends Block {
    constructor() {
        super(2);
        this.cells = {
            0: [new Position(0, 0), new Position(1, 0), new Position(1, 1), new Position(1, 2)],
            1: [new Position(0, 1), new Position(0, 2), new Position(1, 1), new Position(2, 1)],
            2: [new Position(1, 0), new Position(1, 1), new Position(1, 2), new Position(2, 2)],
            3: [new Position(0, 1), new Position(1, 1), new Position(2, 0), new Position(2, 1)]
        };
        this.move(0, 3);
    }

    reset() {
        this.rotationState = 0;
        this.rowOffset = 0;
        this.columnOffset = 3;
    }
}

class IBlock extends Block {
    constructor() {
        super(3);
        this.cells = {
            0: [new Position(1, 0), new Position(1, 1), new Position(1, 2), new Position(1, 3)],
            1: [new Position(0, 2), new Position(1, 2), new Position(2, 2), new Position(3, 2)],
            2: [new Position(2, 0), new Position(2, 1), new Position(2, 2), new Position(2, 3)],
            3: [new Position(0, 1), new Position(1, 1), new Position(2, 1), new Position(3, 1)]
        };
        this.move(-1, 3);
    }

    reset() {
        this.rotationState = 0;
        this.rowOffset = -1;
        this.columnOffset = 3;
    }
}

class OBlock extends Block {
    constructor() {
        super(4);
        this.cells = {
            0: [new Position(0, 0), new Position(0, 1), new Position(1, 0), new Position(1, 1)]
        };
        this.move(0, 4);
    }

    reset() {
        this.rotationState = 0;
        this.rowOffset = 0;
        this.columnOffset = 4;
    }
}

class SBlock extends Block {
    constructor() {
        super(5);
        this.cells = {
            0: [new Position(0, 1), new Position(0, 2), new Position(1, 0), new Position(1, 1)],
            1: [new Position(0, 1), new Position(1, 1), new Position(1, 2), new Position(2, 2)],
            2: [new Position(1, 1), new Position(1, 2), new Position(2, 0), new Position(2, 1)],
            3: [new Position(0, 0), new Position(1, 0), new Position(1, 1), new Position(2, 1)]
        };
        this.move(0, 3);
    }

    reset() {
        this.rotationState = 0;
        this.rowOffset = 0;
        this.columnOffset = 3;
    }
}

class TBlock extends Block {
    constructor() {
        super(6);
        this.cells = {
            0: [new Position(0, 1), new Position(1, 0), new Position(1, 1), new Position(1, 2)],
            1: [new Position(0, 1), new Position(1, 1), new Position(1, 2), new Position(2, 1)],
            2: [new Position(1, 0), new Position(1, 1), new Position(1, 2), new Position(2, 1)],
            3: [new Position(0, 1), new Position(1, 0), new Position(1, 1), new Position(2, 1)]
        };
        this.move(0, 3);
    }

    reset() {
        this.rotationState = 0;
        this.rowOffset = 0;
        this.columnOffset = 3;
    }
}

class ZBlock extends Block {
    constructor() {
        super(7);
        this.cells = {
            0: [new Position(0, 0), new Position(0, 1), new Position(1, 1), new Position(1, 2)],
            1: [new Position(0, 2), new Position(1, 1), new Position(1, 2), new Position(2, 1)],
            2: [new Position(1, 0), new Position(1, 1), new Position(2, 1), new Position(2, 2)],
            3: [new Position(0, 1), new Position(1, 0), new Position(1, 1), new Position(2, 0)]
        };
        this.move(0, 3);
    }

    reset() {
        this.rotationState = 0;
        this.rowOffset = 0;
        this.columnOffset = 3;
    }
}
