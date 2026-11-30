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
        titleGame.textContent = 'Player choice';
        cells.forEach(cell => {
            const idx = Number(cell.getAttribute('data-cell'));
            cell.textContent = '';
            cell.style.backgroundColor = '';
            cell.style.color = '';
            cell.disabled = false;
            cell.style.pointerEvents = 'auto';
            cell.removeAttribute("aria-disabled");
            cell.setAttribute('aria-label', `Empty cell, row ${Math.floor(idx / 5) + 1}, column ${(idx % 5) + 1}`);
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
        cells[bestMove].setAttribute('aria-label', `Cell occupied by the AI (${player2Symbol}), row ${Math.floor(bestMove / 5) + 1}, column ${(bestMove % 5) + 1}`);

        const result = verifyWinIA(board);
        if (result) {
            highlightCombo(result.combo, '#B40000', '#FFEFD3');
            endGame("Oh no, it's the AI that won \ud83d\ude26! We'll have to try again!");
            return;
        }
        if (board.every(cell => cell !== '')) {
            endGame("Draw! \ud83e\udd1d");
        }
    }

    cells.forEach(cell => {
        cell.addEventListener('click', () => {
            const index = Number(cell.getAttribute('data-cell'));
            if (cell.getAttribute("aria-disabled") === "true") return;

            if (!gameActive) {
                winsInfos.textContent = "Choose a mode and click on \"Draw\" to start!";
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
            cell.setAttribute('aria-label', `Cell occupied by the player ${activeSymbol}, row ${Math.floor(index / 5) + 1}, column ${(index % 5) + 1}`);

            const result = verifyWinIA(board);
            if (result) {
                if (modeChoice === 'player') {
                    const playerNum = activeSymbol === player1Symbol ? '1' : '2';
                    highlightCombo(result.combo, '#00B400', '#2F2D2E');
                    endGame(`\ud83c\udfc6 The player ${playerNum} (${activeSymbol}) won!`)
                } else {
                    highlightCombo(result.combo, '#00B400', '#2F2D2E');
                    endGame("Congratulations, you won \ud83c\udfc6!");
                }
                return;
            }

            if (board.every(c => c !== '')) {
                endGame(modeChoice === 'ia' ? "It's a draw... at least it's not the AI that won \ud83d\ude10" : "It's a draw! \ud83e\udd1d");
                return;
            }

            if (modeChoice === 'ia') {
                scheduleAI();
            } else {
                currentPlayer = currentPlayer === player1Symbol ? player2Symbol : player1Symbol;
                const playerNum = currentPlayer === player1Symbol ? '1' : '2';
                playerSymbolText.textContent = `It's player ${playerNum}'s turn (${currentPlayer})`;
            }
         });
    });

    iaChoice.addEventListener("click", () => {
        modeChoice = 'ia';
        titleGame.textContent = 'Mode: Player VS AI';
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
        titleGame.textContent = 'Mode: Player VS Player';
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
            playerSymbolText.textContent = `You play with the ${player1Symbol} symbol, so AI plays with the ${player2Symbol} symbol`;
        } else {
            playerSymbolText.textContent = `Player 1 plays with ${player1Symbol}, Player 2 plays with ${player2Symbol}. It's Player 1's turn!`;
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