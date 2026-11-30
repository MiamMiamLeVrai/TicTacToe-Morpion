import { getMoveByDifficulty, verifyWinIA } from "./IA_Player.js?v=3.4.1";

document.addEventListener("DOMContentLoaded", () => {
    const cells = document.querySelectorAll(".cell");
    const startBtn = document.getElementById("startBtn");
    const playerSymbolText = document.getElementById("playerSymbol");
    const winsInfos = document.getElementById("winsInfos");
    const restartBtn = document.getElementById("restartButton");
    const difficultySelect = document.getElementById("difficulty");
    
    let humanSymbol = null;
    let aiSymbol = null;
    let board = Array(9).fill("");
    let gameActive = false;
    let aiTimer = null;
    let aiThinking = false;

    restartBtn.style.pointerEvents = "none";

    function scheduleAI() {
        aiThinking = true;
        aiTimer = setTimeout(playAI, 400);
    }
    
    function resetGame() {
        clearTimeout(aiTimer);
        aiTimer = null;
        aiThinking = false;
        humanSymbol = null;
        aiSymbol = null;
        board = Array(9).fill("");
        gameActive = false;
        playerSymbolText.textContent = "";
        playerSymbolText.style.transform = "translateX(200%)";
        playerSymbolText.style.opacity = 0;
        winsInfos.textContent = "";
        winsInfos.style.transform = "translateX(200%)";
        winsInfos.style.opacity = 0;
        startBtn.disabled = false;
        startBtn.style.pointerEvents = "auto";
        restartBtn.disabled = true;
        restartBtn.style.pointerEvents = "none";
        difficultySelect.disabled = false;
        difficultySelect.style.pointerEvents = "auto";
        cells.forEach((cell) => {
            cell.textContent = "";
            cell.disabled = false;
            cell.style.backgroundColor = "";
            cell.style.color = "";
            cell.style.pointerEvents = "auto";
            cell.removeAttribute("aria-disabled");
            cell.setAttribute("aria-label", "Celda vacía, fila " + (Math.floor(cell.getAttribute("data-cell") / 3) + 1) + ", columna " + (cell.getAttribute("data-cell") % 3 + 1));
        });
    }
    
    function endGame(message) {
        gameActive = false;
        winsInfos.textContent = message;
        winsInfos.style.transform = "translateX(0%)";
        winsInfos.style.opacity = 1;
        playerSymbolText.style.transform = 'translateX(200%)';
        playerSymbolText.style.opacity = 0;
        playerSymbolText.textContent = '';
        cells.forEach((cell) => {
            if (cell.getAttribute("aria-disabled") === "true") return;
            cell.setAttribute("aria-disabled", "true");
            cell.style.pointerEvents = "none";
        });
    }
    
    function playAI() {
        aiThinking = false;
        if (!gameActive) return;
        const difficulty = document.querySelector('input[name="difficulty"]:checked')?.value ?? "hard";
        const bestMove = getMoveByDifficulty(board, aiSymbol, humanSymbol, difficulty);
        if (bestMove === null) return;
        
        board[bestMove] = aiSymbol;
        cells[bestMove].textContent = aiSymbol;
        cells[bestMove].disabled = true;
        cells[bestMove].style.pointerEvents = "none";
        cells[bestMove].setAttribute("aria-label", `Celda ocupada por IA (${aiSymbol}).`);
        
        const winner = verifyWinIA(board);
        if (winner) { 
            winner.combo.forEach(i => {
                cells[i].style.backgroundColor = "#B40000";
                cells[i].style.color = "#FFEFD3";
                cells[i].setAttribute("aria-label", `Celdas ganadoras ocupadas por el jugador ${winner.symbol}`);
            });
            endGame("¡Oh no, la IA ganó \ud83d\ude26! ¡Tendremos que intentarlo de nuevo!");
            return;
        }
        
        if (board.every((cell) => cell !== "")) {
            endGame("Empate… al menos la IA no ganó \ud83d\ude10");
            return;
        }
    }
    
    startBtn.addEventListener("click", () => {
        humanSymbol = Math.random() < 0.5 ? "X" : "O";
        aiSymbol = humanSymbol === "X" ? "O" : "X";
        
        gameActive = true;
        startBtn.disabled = true;
        startBtn.style.pointerEvents = "none";
        restartBtn.disabled = false;
        restartBtn.style.pointerEvents = "auto";
        difficultySelect.disabled = true;
        difficultySelect.style.pointerEvents = "none";
        
        playerSymbolText.textContent = `Estás jugando con el símbolo ${humanSymbol}, así que la IA está jugando con el símbolo ${aiSymbol}.`;
        playerSymbolText.style.transform = "translateX(0%)";
        playerSymbolText.style.opacity = 1;
        winsInfos.textContent = '';
        winsInfos.style.transform = 'translateX(200%)';
        winsInfos.style.opacity = 0;
        
        if (aiSymbol === "X") {
            scheduleAI();
        }
    });
    
    cells.forEach((cell) => {
        cell.addEventListener("click", () => {
            const index = Number(cell.getAttribute("data-cell"));
            if (cell.getAttribute("aria-disabled") === "true") return;
            
            if (!gameActive) { 
                winsInfos.textContent = "Antes de comenzar, haz clic en \"Sorteo\" para elegir el símbolo.";
                winsInfos.style.transform = "translateX(0%)";
                winsInfos.style.opacity = 1;
                return;
            }
            if (aiThinking) return;
            
            if (board[index] !== "") return;
            
            board[index] = humanSymbol;
            cell.textContent = humanSymbol;
            cell.setAttribute("aria-disabled", "true");
            cell.style.pointerEvents = "none";
            cell.setAttribute("aria-label", `El celda ocupada por ti ${humanSymbol}`);
            
            const winner = verifyWinIA(board);
            if (winner) {
                winner.combo.forEach(i => {
                    cells[i].style.backgroundColor = "#00B400";
                    cells[i].style.color = "#2F2D2E";
                    cells[i].setAttribute("aria-label", `Celdas ganadoras ocupadas por el jugador ${winner.symbol}`);
                });
                endGame("¡Felicidades, has ganado \ud83c\udfc6!");
                return;
            }
            if (board.every(cell => cell !== "")) {
                endGame("Un empate... al menos la IA no ganó \ud83d\ude10");
                return;
            }
            scheduleAI();
        });
    });  
    restartBtn.addEventListener("click", resetGame);
});