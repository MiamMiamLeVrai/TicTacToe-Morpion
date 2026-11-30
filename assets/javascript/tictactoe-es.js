document.addEventListener("DOMContentLoaded", function () {
    const cells = document.querySelectorAll(".cell");
    const btnChoice = document.getElementById("playerChoice");
    const resultText = document.getElementById("playerResult");
    const turnInfos = document.getElementById("turnInfos");
    const winsInfos = document.getElementById("winsInfos");
    const restartBtn = document.getElementById("restartButton");

    let currentPlayer = null;
    let board = Array(9).fill("");
    let gameActive = false;

    restartBtn.style.pointerEvents = "none";

    function resetGame() {
        currentPlayer = null;
        board = Array(9).fill("");
        gameActive = false;
        resultText.textContent = "";
        turnInfos.textContent = "";
        winsInfos.textContent = "";
        resultText.style.transform = "translateX(200%)";
        turnInfos.style.transform = "translateX(200%)";
        winsInfos.style.transform = "translateX(200%)";
        resultText.style.opacity = 0;
        turnInfos.style.opacity = 0;
        winsInfos.style.opacity = 0;
        btnChoice.disabled = false;
        btnChoice.style.pointerEvents = "auto";
        restartBtn.style.pointerEvents = "none";
        restartBtn.disabled = true;
        cells.forEach((cell) => {
            cell.style.backgroundColor = "";
            cell.style.color = "";
            cell.textContent = "";
            cell.disabled = false;
            cell.style.pointerEvents = "auto";
            cell.removeAttribute("aria-disabled");
            cell.setAttribute("aria-label", "Celda vacía, fila " + (Math.floor(cell.getAttribute("data-cell") / 3) + 1) + ", columna " + (cell.getAttribute("data-cell") % 3 + 1));
        });
    }

    function verifyWin() {
        const winningCombos = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6],
        ];
        for (const combo of winningCombos) {
            const [a, b, c] = combo;
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return {
                    winner: board[a],
                    combo: [a, b, c]
                };
            }
        }
        return null;
    }

    cells.forEach((cell) => {
        cell.addEventListener("click", () => {
            const index = Number(cell.getAttribute("data-cell"));
            if (cell.getAttribute("aria-disabled") === "true") return;
            if (!gameActive) {
                resultText.style.transform = "translateX(0%)";
                resultText.style.opacity = 1;
                resultText.textContent = "Espera, ¿haces clic en la celda en lugar de \"Sorteo\"? \ud83e\udd28";
                return;
            }

            board[index] = currentPlayer;
            cell.textContent = currentPlayer;
            cell.setAttribute("aria-label", `Esta celda acaba de ser ocupada por el jugador ${currentPlayer}`);
            cell.setAttribute("aria-disabled", "true");
            cell.style.pointerEvents = "none";
            restartBtn.disabled = false;
            restartBtn.style.pointerEvents = "auto";

            const winData = verifyWin();
            if (winData) { 
                const { winner, combo } = winData;
                
                combo.forEach(index => {
                    cells[index].style.backgroundColor = "#00B400";
                    cells[index].style.color = "#2F2D2E";
                    cells[index].setAttribute("aria-label", `Celdas ganadoras ocupadas por el jugador ${winner}`);
                });
                winsInfos.textContent = `¡El jugador ${winner} ganó \ud83c\udfc6 \ud83c\udf89! ¿Una revancha?`;
                winsInfos.style.transform = "translateX(0%)";
                winsInfos.style.opacity = 1;
                turnInfos.textContent = "";
                turnInfos.style.transform = "translateX(200%)";
                turnInfos.style.opacity = 0;
                gameActive = false;
                cells.forEach(cell => {
                    if (cell.getAttribute("aria-disabled") === "true") return;
                    cell.setAttribute("aria-disabled", "true");
                    cell.style.pointerEvents = "none";
                });
                return;
            }

            if (board.every((cellVal) => cellVal !== "")) {
                winsInfos.textContent =
                    "¡Es un empate, puedes empezar una nueva partida!";
                winsInfos.style.transform = "translateX(0%)";
                winsInfos.style.opacity = 1;
                turnInfos.textContent = "";
                turnInfos.style.transform = "translateX(200%)";
                turnInfos.style.opacity = 0;
                gameActive = false;
                cells.forEach(cell => {
                    if (cell.getAttribute("aria-disabled") === "true") return;
                    cell.setAttribute("aria-disabled", "true");
                    cell.style.pointerEvents = "none";
                    cell.setAttribute("aria-label", "Celda deshabilitada tras un empate.");
                });
                return;
            }
            currentPlayer = currentPlayer === "X" ? "O" : "X";
            turnInfos.textContent = `Le toca al jugador ${currentPlayer} jugar.`;
            turnInfos.style.transform = "translateX(0%)";
            turnInfos.style.opacity = 1;
        });
    });
    btnChoice.addEventListener("click", () => {
        gameActive = true;
        currentPlayer = Math.random() < 0.5 ? "X" : "O";
        resultText.textContent = `El sorteo decidió que el jugador ${currentPlayer} empiece.`;
        resultText.style.transform = "translateX(0%)";
        resultText.style.opacity = 1;
        btnChoice.disabled = true;
        btnChoice.style.pointerEvents = "none";
        restartBtn.disabled = false;
        restartBtn.style.pointerEvents = "auto";
    });
    restartBtn.addEventListener("click", resetGame);
});
