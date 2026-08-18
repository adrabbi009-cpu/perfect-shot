const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const gameOverScreen = document.getElementById("gameOverScreen");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const shootBtn = document.getElementById("shootBtn");

const target = document.getElementById("target");
const ball = document.getElementById("ball");

const scoreText = document.getElementById("score");
const bestScoreText = document.getElementById("bestScore");
const levelText = document.getElementById("level");

const comboText = document.getElementById("combo");
const livesText = document.getElementById("lives");

const finalScoreText = document.getElementById("finalScore");
const gameOverBestText = document.getElementById("gameOverBest");

const message = document.getElementById("message");


let score = 0;

let bestScore =
    Number(localStorage.getItem("perfectShotBest")) || 0;

let level = 1;
let combo = 0;
let lives = 3;

let targetX = 50;
let targetY = 50;

let directionX = 1;
let directionY = 1;

let gameRunning = false;
let gameTimer = null;

let shotInProgress = false;

let audioContext = null;


// =================================
// SOUND SYSTEM
// =================================

function initSound() {

    if (!audioContext) {

        audioContext =
            new (window.AudioContext ||
            window.webkitAudioContext)();
    }

    if (audioContext.state === "suspended") {

        audioContext.resume();
    }
}


// =================================
// WHOOSH
// =================================

function playWhoosh() {

    if (!audioContext) return;

    const now =
        audioContext.currentTime;

    const oscillator =
        audioContext.createOscillator();

    const gain =
        audioContext.createGain();

    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(
        250,
        now
    );

    oscillator.frequency.exponentialRampToValueAtTime(
        90,
        now + 0.25
    );

    gain.gain.setValueAtTime(
        0.001,
        now
    );

    gain.gain.exponentialRampToValueAtTime(
        0.10,
        now + 0.03
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        now + 0.25
    );

    oscillator.connect(gain);

    gain.connect(
        audioContext.destination
    );

    oscillator.start(now);

    oscillator.stop(
        now + 0.25
    );
}


// =================================
// BASKET SOUND
// =================================

function playBasketSound() {

    if (!audioContext) return;

    const now =
        audioContext.currentTime;


    const impact =
        audioContext.createOscillator();

    const impactGain =
        audioContext.createGain();

    impact.type =
        "triangle";

    impact.frequency.setValueAtTime(
        180,
        now
    );

    impact.frequency.exponentialRampToValueAtTime(
        80,
        now + 0.12
    );

    impactGain.gain.setValueAtTime(
        0.001,
        now
    );

    impactGain.gain.exponentialRampToValueAtTime(
        0.18,
        now + 0.015
    );

    impactGain.gain.exponentialRampToValueAtTime(
        0.001,
        now + 0.15
    );

    impact.connect(
        impactGain
    );

    impactGain.connect(
        audioContext.destination
    );

    impact.start(now);

    impact.stop(
        now + 0.15
    );


    const net =
        audioContext.createOscillator();

    const netGain =
        audioContext.createGain();

    net.type =
        "sine";

    net.frequency.setValueAtTime(
        700,
        now + 0.05
    );

    net.frequency.exponentialRampToValueAtTime(
        420,
        now + 0.25
    );

    netGain.gain.setValueAtTime(
        0.001,
        now + 0.05
    );

    netGain.gain.exponentialRampToValueAtTime(
        0.08,
        now + 0.08
    );

    netGain.gain.exponentialRampToValueAtTime(
        0.001,
        now + 0.28
    );

    net.connect(netGain);

    netGain.connect(
        audioContext.destination
    );

    net.start(
        now + 0.05
    );

    net.stop(
        now + 0.30
    );
}


// =================================
// MISS SOUND
// =================================

function playMissSound() {

    if (!audioContext) return;

    const now =
        audioContext.currentTime;

    const oscillator =
        audioContext.createOscillator();

    const gain =
        audioContext.createGain();

    oscillator.type =
        "triangle";

    oscillator.frequency.setValueAtTime(
        120,
        now
    );

    oscillator.frequency.exponentialRampToValueAtTime(
        55,
        now + 0.30
    );

    gain.gain.setValueAtTime(
        0.001,
        now
    );

    gain.gain.exponentialRampToValueAtTime(
        0.16,
        now + 0.02
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        now + 0.30
    );

    oscillator.connect(gain);

    gain.connect(
        audioContext.destination
    );

    oscillator.start(now);

    oscillator.stop(
        now + 0.30
    );
}


// =================================
// LEVEL SOUND
// =================================

function playLevelSound() {

    if (!audioContext) return;

    const now =
        audioContext.currentTime;

    const notes =
        [440, 554, 659, 880];

    notes.forEach(
        function (frequency, index) {

            const oscillator =
                audioContext.createOscillator();

            const gain =
                audioContext.createGain();

            const start =
                now + index * 0.08;

            oscillator.type =
                "sine";

            oscillator.frequency.value =
                frequency;

            gain.gain.setValueAtTime(
                0.001,
                start
            );

            gain.gain.exponentialRampToValueAtTime(
                0.12,
                start + 0.02
            );

            gain.gain.exponentialRampToValueAtTime(
                0.001,
                start + 0.16
            );

            oscillator.connect(gain);

            gain.connect(
                audioContext.destination
            );

            oscillator.start(start);

            oscillator.stop(
                start + 0.18
            );
        }
    );
}


// =================================
// BEST SCORE SOUND
// =================================

function playBestSound() {

    if (!audioContext) return;

    const now =
        audioContext.currentTime;

    const notes =
        [523, 659, 784, 1046];

    notes.forEach(
        function (frequency, index) {

            const oscillator =
                audioContext.createOscillator();

            const gain =
                audioContext.createGain();

            const start =
                now + index * 0.09;

            oscillator.type =
                "sine";

            oscillator.frequency.value =
                frequency;

            gain.gain.setValueAtTime(
                0.001,
                start
            );

            gain.gain.exponentialRampToValueAtTime(
                0.13,
                start + 0.02
            );

            gain.gain.exponentialRampToValueAtTime(
                0.001,
                start + 0.20
            );

            oscillator.connect(gain);

            gain.connect(
                audioContext.destination
            );

            oscillator.start(start);

            oscillator.stop(
                start + 0.22
            );
        }
    );
}


// =================================
// SWISH EFFECT
// =================================

function createSwishEffect() {

    const court =
        document.querySelector(".court");

    if (!court) return;

    const effect =
        document.createElement("div");

    effect.className =
        "swish-effect";

    const targetRect =
        target.getBoundingClientRect();

    const courtRect =
        court.getBoundingClientRect();

    effect.style.left =
        (
            targetRect.left -
            courtRect.left +
            targetRect.width / 2
        ) + "px";

    effect.style.top =
        (
            targetRect.top -
            courtRect.top +
            targetRect.height / 2
        ) + "px";

    court.appendChild(effect);

    setTimeout(
        function () {

            effect.remove();

        },
        500
    );
}


// =================================
// TARGET IMPACT EFFECT
// =================================

function createTargetImpact() {

    const court =
        document.querySelector(".court");

    if (!court) return;

    const targetRect =
        target.getBoundingClientRect();

    const courtRect =
        court.getBoundingClientRect();


    const centerX =
        targetRect.left -
        courtRect.left +
        targetRect.width / 2;

    const centerY =
        targetRect.top -
        courtRect.top +
        targetRect.height / 2;


    // =================================
    // IMPACT RING
    // =================================

    const ring =
        document.createElement("div");

    ring.style.position =
        "absolute";

    ring.style.left =
        centerX + "px";

    ring.style.top =
        centerY + "px";

    ring.style.width =
        "30px";

    ring.style.height =
        "30px";

    ring.style.border =
        "3px solid #00ff88";

    ring.style.borderRadius =
        "50%";

    ring.style.transform =
        "translate(-50%, -50%) scale(0.4)";

    ring.style.opacity =
        "1";

    ring.style.pointerEvents =
        "none";

    ring.style.zIndex =
        "15";

    ring.style.boxShadow =
        "0 0 15px rgba(0,255,136,0.8)";

    court.appendChild(ring);


    ring.animate(
        [
            {
                transform:
                    "translate(-50%, -50%) scale(0.4)",

                opacity: 1
            },

            {
                transform:
                    "translate(-50%, -50%) scale(2.3)",

                opacity: 0
            }
        ],
        {
            duration: 420,
            easing: "ease-out"
        }
    );


    setTimeout(
        function () {

            ring.remove();

        },
        450
    );


    // =================================
    // PARTICLES
    // =================================

    const particleCount = 12;


    for (
        let i = 0;
        i < particleCount;
        i++
    ) {

        const particle =
            document.createElement("div");

        particle.style.position =
            "absolute";

        particle.style.left =
            centerX + "px";

        particle.style.top =
            centerY + "px";

        particle.style.width =
            "6px";

        particle.style.height =
            "6px";

        particle.style.borderRadius =
            "50%";

        particle.style.background =
            "#00ff88";

        particle.style.boxShadow =
            "0 0 8px rgba(0,255,136,0.9)";

        particle.style.pointerEvents =
            "none";

        particle.style.zIndex =
            "16";


        court.appendChild(particle);


        const angle =
            (Math.PI * 2 / particleCount) * i;

        const distance =
            35 + Math.random() * 35;

        const endX =
            Math.cos(angle) * distance;

        const endY =
            Math.sin(angle) * distance;


        particle.animate(
            [
                {
                    transform:
                        "translate(-50%, -50%) scale(1)",

                    opacity: 1
                },

                {
                    transform:
                        `translate(
                            calc(-50% + ${endX}px),
                            calc(-50% + ${endY}px)
                        ) scale(0)`,

                    opacity: 0
                }
            ],
            {
                duration:
                    350 + Math.random() * 150,

                easing:
                    "cubic-bezier(0.2, 0.8, 0.3, 1)"
            }
        );


        setTimeout(
            function () {

                particle.remove();

            },
            550
        );
    }
}


// =================================
// HIT EFFECT
// =================================

function hitEffect() {

    target.animate(
        [
            {
                transform:
                    "translate(-50%, -50%) scale(1)"
            },

            {
                transform:
                    "translate(-50%, -50%) scale(1.25)"
            },

            {
                transform:
                    "translate(-50%, -50%) scale(1)"
            }
        ],
        {
            duration: 220,
            easing: "ease-out"
        }
    );


    message.animate(
        [
            {
                transform:
                    "scale(1)"
            },

            {
                transform:
                    "scale(1.12)"
            },

            {
                transform:
                    "scale(1)"
            }
        ],
        {
            duration: 220
        }
    );
}


// =================================
// COMBO EFFECT
// =================================

function comboEffect() {

    comboText.animate(
        [
            {
                transform:
                    "scale(1)"
            },

            {
                transform:
                    "scale(1.35)"
            },

            {
                transform:
                    "scale(1)"
            }
        ],
        {
            duration: 300,
            easing: "ease-out"
        }
    );
}


// =================================
// MISS EFFECT
// =================================

function missEffect() {

    const court =
        document.querySelector(".court");

    court.animate(
        [
            {
                transform:
                    "translateX(0)"
            },

            {
                transform:
                    "translateX(-7px)"
            },

            {
                transform:
                    "translateX(7px)"
            },

            {
                transform:
                    "translateX(-5px)"
            },

            {
                transform:
                    "translateX(5px)"
            },

            {
                transform:
                    "translateX(0)"
            }
        ],
        {
            duration: 280
        }
    );
}


// =================================
// BEST SCORE
// =================================

bestScoreText.textContent =
    bestScore;


// =================================
// START GAME
// =================================

startBtn.addEventListener(
    "click",
    function () {

        initSound();

        score = 0;

        level = 1;

        combo = 0;

        lives = 3;

        targetX = 50;

        targetY = 50;

        directionX = 1;

        directionY = 1;

        shotInProgress = false;

        scoreText.textContent =
            "0";

        levelText.textContent =
            "1";

        comboText.textContent =
            "0";

        livesText.textContent =
            "♥ ♥ ♥";

        bestScoreText.textContent =
            bestScore;

        startScreen.classList.add(
            "hidden"
        );

        gameOverScreen.classList.add(
            "hidden"
        );

        gameScreen.classList.remove(
            "hidden"
        );

        message.textContent =
            "🎯 Aim carefully and shoot!";

        gameRunning = true;

        clearInterval(
            gameTimer
        );

        gameTimer =
            setInterval(
                moveTarget,
                20
            );

        updateTargetSize();

        resetBall();

        shootBtn.disabled =
            false;
    }
);


// =================================
// RESTART
// =================================

restartBtn.addEventListener(
    "click",
    function () {

        startBtn.click();

    }
);


// =================================
// MOVE TARGET
// =================================

function moveTarget() {

    if (!gameRunning) return;

    if (shotInProgress) return;

    const speed =
        0.45 +
        (level * 0.12);

    targetX +=
        directionX * speed;

    targetY +=
        directionY * speed;

    if (
        targetX >= 85 ||
        targetX <= 15
    ) {

        directionX *= -1;
    }

    if (
        targetY >= 75 ||
        targetY <= 25
    ) {

        directionY *= -1;
    }

    target.style.left =
        targetX + "%";

    target.style.top =
        targetY + "%";
}


// =================================
// SHOOT
// =================================

shootBtn.addEventListener(
    "click",
    function () {

        if (!gameRunning) return;

        if (shotInProgress) return;

        initSound();

        shotInProgress =
            true;

        shootBtn.disabled =
            true;

        const court =
            document.querySelector(
                ".court"
            );

        const courtRect =
            court.getBoundingClientRect();

        const targetRect =
            target.getBoundingClientRect();


        // =================================
        // BALL FIXED CENTER X
        // =================================

        const ballCenterX =
            courtRect.left +
            courtRect.width / 2;


        // =================================
        // TARGET CENTER
        // =================================

        const targetCenterX =
            targetRect.left +
            targetRect.width / 2;

        const targetCenterY =
            targetRect.top +
            targetRect.height / 2;


        // =================================
        // CHECK HIT
        // =================================

        const horizontalDistance =
            Math.abs(
                targetCenterX -
                ballCenterX
            );

        const hitRange =
            (targetRect.width / 2) +
            18;

        const hit =
            horizontalDistance <=
            hitRange;


        // =================================
        // BALL ALWAYS GOES STRAIGHT
        // =================================

        playWhoosh();

        ball.style.left =
            "50%";

        ball.style.top =
            (
                targetCenterY -
                courtRect.top
            ) + "px";

        ball.style.bottom =
            "auto";

        ball.style.transform =
            "translate(-50%, -50%)";


        // =================================
        // RESULT
        // =================================

        setTimeout(
            function () {

                // =================================
                // HIT
                // =================================

                if (hit) {

                    playBasketSound();

                    hitEffect();

                    createSwishEffect();

                    createTargetImpact();

                    score++;

                    combo++;

                    let bonus = 0;

                    if (combo >= 3) {

                        bonus = 1;
                    }

                    if (combo >= 5) {

                        bonus = 2;
                    }

                    score +=
                        bonus;

                    scoreText.textContent =
                        score;

                    comboText.textContent =
                        combo;

                    if (combo >= 2) {

                        comboEffect();
                    }

                    if (combo >= 3) {

                        message.textContent =
                            "🔥 COMBO x" +
                            combo +
                            "!";

                    } else {

                        message.textContent =
                            "🏀 SWISH!";
                    }


                    // =================================
                    // BEST SCORE
                    // =================================

                    if (
                        score >
                        bestScore
                    ) {

                        bestScore =
                            score;

                        localStorage.setItem(
                            "perfectShotBest",
                            bestScore
                        );

                        bestScoreText.textContent =
                            bestScore;

                        playBestSound();

                        message.textContent =
                            "🏆 NEW BEST SCORE!";
                    }


                    // =================================
                    // LEVEL UP
                    // =================================

                    if (
                        score >=
                        level * 5
                    ) {

                        level++;

                        levelText.textContent =
                            level;

                        updateTargetSize();

                        playLevelSound();

                        message.textContent =
                            "🔥 LEVEL " +
                            level +
                            "!";
                    }


                // =================================
                // MISS
                // =================================

                } else {

                    playMissSound();

                    missEffect();

                    lives--;

                    combo = 0;

                    comboText.textContent =
                        "0";

                    livesText.textContent =
                        "♥ ".repeat(lives);

                    if (lives > 0) {

                        message.textContent =
                            "❌ MISS! Combo reset";

                    } else {

                        message.textContent =
                            "💥 GAME OVER!";

                        setTimeout(
                            function () {

                                endGame();

                            },
                            500
                        );

                        return;
                    }
                }


                // =================================
                // RETURN BALL
                // =================================

                setTimeout(
                    function () {

                        resetBall();

                        shotInProgress =
                            false;

                        shootBtn.disabled =
                            false;

                    },
                    350
                );

            },
            350
        );
    }
);


// =================================
// RESET BALL
// =================================

function resetBall() {

    ball.style.left =
        "50%";

    ball.style.top =
        "auto";

    ball.style.bottom =
        "30px";

    ball.style.transform =
        "translateX(-50%)";
}


// =================================
// TARGET SIZE
// =================================

function updateTargetSize() {

    const newSize =
        Math.max(
            50,
            100 -
            ((level - 1) * 8)
        );

    target.style.width =
        newSize + "px";

    target.style.height =
        newSize + "px";
}


// =================================
// GAME OVER
// =================================

function endGame() {

    gameRunning =
        false;

    shotInProgress =
        false;

    clearInterval(
        gameTimer
    );

    finalScoreText.textContent =
        score;

    gameOverBestText.textContent =
        bestScore;

    gameScreen.classList.add(
        "hidden"
    );

    gameOverScreen.classList.remove(
        "hidden"
    );
}