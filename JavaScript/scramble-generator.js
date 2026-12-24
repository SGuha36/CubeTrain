const oppositeFaces = {
    1: 2,
    2: 1,
    3: 4,
    4: 3,
    5: 6,
    6: 5
};
const faceNames = {
    1: "U",
    2: "D",
    3: "R",
    4: "L",
    5: "F",
    6: "B"
};
console.log("JS loaded btw")

function generateScramble() {
    let lastMove = -1;
    let secondLastMove = -1;

    let scramble = [];
    let scrambleLength = 20;
    let finalScramble = "";

    let potentialMove = Math.floor(Math.random() * 6) + 1;

    while (scramble.length < scrambleLength) {
        if (potentialMove !== lastMove && potentialMove !== secondLastMove) {
            scramble.push(potentialMove);
            secondLastMove = lastMove;
            lastMove = potentialMove;
        }
        else if (potentialMove !== lastMove && secondLastMove !== oppositeFaces[lastMove]) {
            scramble.push(potentialMove);
            secondLastMove = lastMove;
            lastMove = potentialMove;
        }
        potentialMove = Math.floor(Math.random() * 6) + 1;
    }

    for (let i = 0; i < scramble.length; i++) {
        let modifier = Math.floor(Math.random() * 3) + 1;

        if (modifier === 1) {
            finalScramble += faceNames[scramble[i]] + " ";
        }
        else if (modifier === 2) {
            finalScramble += faceNames[scramble[i]] + "2 ";
        }
        else {
            finalScramble += faceNames[scramble[i]] + "' ";
        }
    }
    return finalScramble;
}

function scrambleOnclick() {
    document.getElementById("scramble").textContent = generateScramble();
}