import { getBestMove, verifyWinIA } from "./5x5_Player.js?v=3.4.1";

document.addEventListener("DOMContentLoaded", () => {
    const cells = document.querySelectorAll(".cell");
    const iaChoice = document.getElementById("iaChoice");
    const humanChoice = document.getElementById("humanChoice");
    const startBtn = document.getElementById("startBtn");
    const restartButton = document.getElementById("restartButton");
    const winsInfos = document.getElementById("winsInfos");
    const playerSymbolText = document.getElementById("playerSymbol");
    const titleGame = document.getElementById("infos-title");

    let player1Symbol = null;
    let player2Symbol = null;
    let currentPlayer = null;
    let modeChoice = null;
    let board = Array(25).fill("");
    let gameActive = false;
    let aiTimer = null;
    let aiThinking = false;

    restartButton.style.pointerEvents = "none";
    startBtn.style.pointerEvents = "none";

    function scheduleAI() {
        aiThinking = true;
        aiTimer = setTimeout(playAI, 400);
    }

    function highlightCombo(combo, bgColor, textColor) {
        combo.forEach(i => {
            cells[i].style.backgroundColor = bgColor;
            cells[i].style.color = textColor;
        });
    }

    function endGame(message) {
        gameActive = false;
        winsInfos.textContent = message;
        winsInfos.style.transform = 'translateX(0%)';
        winsInfos.style.opacity = 1;
        playerSymbolText.style.transform = 'translateX(200%)';
        playerSymbolText.style.opacity = 0;
        playerSymbolText.textContent = '';
        cells.forEach(cell => {
            if (cell.getAttribute("aria-disabled") === "true") return;
            cell.setAttribute("aria-disabled", "true");
            cell.style.pointerEvents = 'none';
        });
    }

    function resetGame() {
        clearTimeout(aiTimer);
        aiThinking = false;
        modeChoice = null;
        player1Symbol = null;
        player2Symbol = null;
        currentPlayer = null;
        board = Array(25).fill('');
        gameActive = false;
        playerSymbolText.textContent = '';
        playerSymbolText.style.transform = 'translateX(200%)';
        playerSymbolText.style.opacity = 0;
        winsInfos.textContent = '';
        winsInfos.style.transform = 'translateX(200%)';
        winsInfos.style.opacity = 0;
        startBtn.disabled = true;
        startBtn.style.pointerEvents = 'none';
        restartButton.disabled = true;
        restartButton.style.pointerEvents = 'none';
        iaChoice.disabled = false;
        iaChoice.style.pointerEvents = 'auto';
        humanChoice.disabled = false;
        humanChoice.style.pointerEvents = 'auto';
        titleGame.textContent = "Elección del jugador";
        cells.forEach(cell => {
            const idx = Number(cell.getAttribute('data-cell'));
            cell.textContent = '';
            cell.style.backgroundColor = '';
            cell.style.color = '';
            cell.disabled = false;
            cell.style.pointerEvents = 'auto';
            cell.removeAttribute("aria-disabled");
            cell.setAttribute('aria-label', `Celda vacía, fila ${Math.floor(idx / 5) + 1}, columna ${(idx % 5) + 1}`);
        });
    }

    function playAI() {
        aiThinking = false;
        if (!gameActive) return;
        const bestMove = getBestMove(board, player2Symbol, player1Symbol);
        if (bestMove === null) return;

        board[bestMove] = player2Symbol;
        cells[bestMove].textContent = player2Symbol;
        cells[bestMove].disabled = true;
        cells[bestMove].style.pointerEvents = 'none';
        cells[bestMove].setAttribute('aria-label', `Celda ocupada por la IA (${player2Symbol}), fila ${Math.floor(bestMove / 5) + 1}, columna ${(bestMove % 5) + 1}`);

        const result = verifyWinIA(board);
        if (result) {
            highlightCombo(result.combo, '#B40000', '#FFEFD3');
            endGame("¡Oh no, es la IA la que ganó \ud83d\ude26! ¡Tendremos que intentarlo de nuevo!");
            return;
        }
        if (board.every(cell => cell !== '')) {
            endGame("¡Empate! \ud83e\udd1d");
            return;
        }
    }

    cells.forEach(cell => {
        cell.addEventListener('click', () => {
            const index = Number(cell.getAttribute('data-cell'));
            if (cell.getAttribute('aria-disabled') === 'true') return;

            if (!gameActive) {
                winsInfos.textContent = "¡Elige un modo y haz clic en \"Sorteo\" para comenzar!";
                winsInfos.style.transform = 'translateX(0%)';
                winsInfos.style.opacity = 1;
                return;
            }
            if (aiThinking) return;
            if (board[index] !== '') return;

            const activeSymbol = modeChoice === 'player' ? currentPlayer : player1Symbol;

            board[index] = activeSymbol;
            cell.textContent = activeSymbol;
            cell.setAttribute("aria-disabled", "true");
            cell.style.pointerEvents = 'none';
            cell.setAttribute('aria-label', `Celda ocupada por el jugador ${activeSymbol}, fila ${Math.floor(index / 5) + 1}, columna ${(index % 5) + 1}`);

            const result = verifyWinIA(board);
            if (result) {
                if (modeChoice === 'player') {
                    const playerNum = activeSymbol === player1Symbol ? '1' : '2';
                    highlightCombo(result.combo, '#00B400', '#2F2D2E');
                    endGame(`\ud83c\udfc6 El jugador ${playerNum} (${activeSymbol}) ganó!`)
                } else {
                    highlightCombo(result.combo, '#00B400', '#2F2D2E');
                    endGame("Felicidades, has ganado \ud83c\udfc6!");
                }
                return;
            }

            if (board.every(c => c !== '')) {
                endGame(modeChoice === 'ia' ? "¡Empate!... al menos no es la IA la que ganó \ud83d\ude10" : "¡Empate! \ud83e\udd1d");
                return;
            }

            if (modeChoice === 'ia') {
                scheduleAI();
            } else {
                currentPlayer = currentPlayer === player1Symbol ? player2Symbol : player1Symbol;
                const playerNum = currentPlayer === player1Symbol ? '1' : '2';
                playerSymbolText.textContent = `Es el turno del jugador ${playerNum} (${currentPlayer})`;
            }
         });
    });

    iaChoice.addEventListener("click", () => {
        modeChoice = 'ia';
        titleGame.textContent = 'Modo: Jugador vs IA';
        iaChoice.disabled = true;
        iaChoice.style.pointerEvents = 'none';
        humanChoice.disabled = true;
        humanChoice.style.pointerEvents = 'none';
        startBtn.disabled = false;
        startBtn.style.pointerEvents = 'auto';
        restartButton.disabled = false;
        restartButton.style.pointerEvents = 'auto';
    });

    humanChoice.addEventListener("click", () => {
        modeChoice = 'player';
        titleGame.textContent = 'Modo: Jugador vs Jugador';
        iaChoice.disabled = true;
        iaChoice.style.pointerEvents = 'none';
        humanChoice.disabled = true;
        humanChoice.style.pointerEvents = 'none';
        startBtn.disabled = false;
        startBtn.style.pointerEvents = 'auto';
        restartButton.disabled = false;
        restartButton.style.pointerEvents = 'auto';
    });

    startBtn.addEventListener("click", () => {
        player1Symbol = Math.random() < 0.5 ? 'X' : 'O';
        player2Symbol = player1Symbol === 'X' ? 'O' : 'X';
        currentPlayer = player1Symbol;
        gameActive = true;

        startBtn.disabled = true;
        startBtn.style.pointerEvents = 'none';
        restartButton.disabled = false;
        restartButton.style.pointerEvents = 'auto';

        if (modeChoice === 'ia') {
            playerSymbolText.textContent = `Juegas con el símbolo ${player1Symbol}, así que la IA juega con el símbolo ${player2Symbol}`;
        } else {
            playerSymbolText.textContent = `Jugador 1 juega con ${player1Symbol}, Jugador 2 juega con ${player2Symbol}. ¡Es el turno del Jugador 1!`;
        }
        playerSymbolText.style.transform = 'translateX(0%)';
        playerSymbolText.style.opacity = 1;
        winsInfos.textContent = '';
        winsInfos.style.transform = 'translateX(200%)';
        winsInfos.style.opacity = 0;

        if (modeChoice === 'ia' && player2Symbol === 'X') {
            scheduleAI();
        }
    });

    restartButton.addEventListener("click", resetGame);
});