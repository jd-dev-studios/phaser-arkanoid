const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'game-container',
    physics: {
        default: 'arcade',
        arcade: {
            debug: false,
            checkCollision: { up: true, down: false, left: true, right: true }
        }
    },
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

const game = new Phaser.Game(config);

let ball, paddle, bricks, powerUps, cursors, spaceBar;
let scoreText, livesText, mainText;
let score = 0;
let lives = 3;
let level = 1;
let ballSpeed = 350;
let gameStarted = false;
let isGameOver = false;

function preload() { }

function create() {
    // 1. Paddle & Ball
    paddle = this.add.rectangle(400, 550, 100, 20, 0x00ff00);
    this.physics.add.existing(paddle);
    paddle.body.setImmovable(true);
    paddle.body.setCollideWorldBounds(true);

    ball = this.add.circle(400, 525, 10, 0xffffff);
    this.physics.add.existing(ball);
    ball.body.setCollideWorldBounds(true);
    ball.body.setBounce(1, 1);
    ball.body.onWorldBounds = true;

    // 2. Bricks
    bricks = this.physics.add.staticGroup();
    createBricks.call(this);

    // 3. Power-ups
    powerUps = this.physics.add.group();

    // 4. UI Elements
    scoreText = this.add.text(16, 16, 'SCORE: 0', {
        fontSize: '20px',
        fill: '#00f2ff',
        fontFamily: 'Orbitron'
    });

    livesText = this.add.text(660, 16, 'LIVES: 3', {
        fontSize: '20px',
        fill: '#ff0055',
        fontFamily: 'Orbitron'
    });

    mainText = this.add.text(400, 300, 'PRESS SPACE TO START', {
        fontSize: '42px',
        fill: '#00f2ff',
        fontFamily: 'Orbitron',
        fontStyle: 'bold',
        align: 'center'
    }).setOrigin(0.5);

    // 5. Physics & Input
    this.physics.add.collider(ball, paddle, hitPaddle, null, this);
    this.physics.add.collider(ball, bricks, hitBrick, null, this);
    this.physics.add.overlap(paddle, powerUps, collectPowerUp, null, this);

    cursors = this.input.keyboard.createCursorKeys();
    spaceBar = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
}

function update() {
    if (isGameOver) {
        if (Phaser.Input.Keyboard.JustDown(spaceBar)) {
            location.reload(); // Quickest way to reset all variables
        }
        return;
    }

    // Paddle Controls
    if (cursors.left.isDown) {
        paddle.body.setVelocityX(-550);
    } else if (cursors.right.isDown) {
        paddle.body.setVelocityX(550);
    } else {
        paddle.body.setVelocityX(0);
    }

    // Launch Logic
    if (Phaser.Input.Keyboard.JustDown(spaceBar) && !gameStarted) {
        gameStarted = true;
        mainText.setVisible(false);
        ball.body.setVelocity(200, -ballSpeed);
    }

    // Keep ball on paddle before launch
    if (!gameStarted) {
        ball.x = paddle.x;
        ball.y = paddle.y - 25;
    }

    // Fall out of bounds check
    if (ball.y > 620) {
        handleLifeLoss.call(this);
    }
}

function createBricks() {
    const colors = [0xff4d4d, 0xffa500, 0xffff00, 0x00ff00, 0x4d4dff];
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 5; j++) {
            let brick = this.add.rectangle(105 + (i * 65), 100 + (j * 35), 60, 25, colors[j]);
            bricks.add(brick);
        }
    }
}

function hitBrick(ball, brick) {
    const x = brick.x;
    const y = brick.y;
    brick.destroy();
    score += 10;
    scoreText.setText('Score: ' + score);

    // Power-up chance
    if (Math.random() < 0.15) {
        spawnPowerUp(this, x, y);
    }

    // Check for Level Clear
    if (bricks.countActive() === 0) {
        nextLevel.call(this);
    }
}

function spawnPowerUp(scene, x, y) {
    // 1. Create the shape
    let pUp = scene.add.rectangle(x, y, 20, 20, 0xff00ff);

    // 2. Add to physics group FIRST
    powerUps.add(pUp);

    // 3. Now apply physics properties
    // We access pUp.body to set the gravity/velocity
    if (pUp.body) {
        pUp.body.setVelocityY(200); // Increased speed slightly for better feel
        pUp.body.setAllowGravity(false); // Ensure world gravity doesn't interfere
    }

    // 4. Visual Polish: Make sure it's on top of bricks
    pUp.setDepth(1);
}

function collectPowerUp(paddle, pUp) {
    pUp.destroy();
    paddle.displayWidth = 200;
    paddle.setFillStyle(0x00ffff);
    this.time.delayedCall(8000, () => {
        paddle.displayWidth = 100;
        paddle.setFillStyle(0x00ff00);
    });
}

function hitPaddle(ball, paddle) {
    let diff = ball.x - paddle.x;
    ball.body.setVelocityX(12 * diff);
}

function nextLevel() {
    level++;
    ballSpeed += 50; // Increase difficulty
    gameStarted = false;
    ball.body.setVelocity(0, 0);

    mainText.setText(`LEVEL ${level} COMPLETE\nPress Space for Next`);
    mainText.setVisible(true);

    // Clear any existing powerups and recreate bricks
    powerUps.clear(true, true);
    createBricks.call(this);
}

function handleLifeLoss() {
    lives -= 1;
    livesText.setText('Lives: ' + lives);
    gameStarted = false;

    if (lives <= 0) {
        isGameOver = true;
        mainText.setText(`GAME OVER\nFinal Score: ${score}\nPress Space to Restart`);
        mainText.setColor('#ff0000');
        mainText.setVisible(true);
        ball.setVisible(false);
    } else {
        mainText.setText('READY? PRESS SPACE');
        mainText.setVisible(true);
    }
}