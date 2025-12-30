class Colors {
    // Grid colors - very transparent to show background
    static transparent = 'rgba(255, 255, 255, 0.05)';
    static gridBorder = 'rgba(255, 255, 255, 0.15)';

    // Block colors - vibrant and modern
    static yellow = 'rgba(255, 220, 69, 0.95)';      // L Block - Bright Yellow
    static red = 'rgba(255, 92, 92, 0.95)';          // J Block - Coral Red
    static orange = 'rgba(255, 159, 64, 0.95)';      // I Block - Vibrant Orange
    static blue = 'rgba(74, 144, 226, 0.95)';        // O Block - Sky Blue
    static green = 'rgba(92, 219, 149, 0.95)';       // S Block - Mint Green
    static purple = 'rgba(171, 71, 188, 0.95)';      // T Block - Purple
    static cyan = 'rgba(69, 225, 235, 0.95)';        // Z Block - Cyan

    // UI colors
    static white = 'rgb(255, 255, 255)';
    static darkBlue = 'rgba(20, 20, 40, 0.4)';
    static lightBlue = 'rgba(255, 255, 255, 0.08)';

    static getCellColors() {
        return [
            this.transparent,
            this.yellow,
            this.red,
            this.orange,
            this.blue,
            this.green,
            this.purple,
            this.cyan,
            this.white,
            this.darkBlue,
            this.lightBlue
        ];
    }
}
