let boxes = document.querySelectorAll(".box");
let resetBtn = document.getElementById("reset");
let newGameBtn = document.getElementById("new-btn");
let msgContainer = document.querySelector(".message-container");
let message = document.querySelector("#message");

let turn0 = true; // Player O

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

// Reset Game
const resetGame = () => {
    turn0 = true;
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    });
    msgContainer.classList.add("hide");
};

// Show Winner
const showWinner = (winner) => {
    message.innerText = `🎉 Congratulations! Winner is ${winner}`;
    msgContainer.classList.remove("hide");

    boxes.forEach((box) => {
        box.disabled = true;
    });
};

// Check Winner
const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
            if (pos1 === pos2 && pos2 === pos3) {
                showWinner(pos1);
            }
        }
    }
};

// Click Events
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turn0) {
            box.innerText = "O";
            turn0 = false;
        } else {
            box.innerText = "X";
            turn0 = true;
        }
        box.disabled = true;

        checkWinner();
    });
});

// Buttons
resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);