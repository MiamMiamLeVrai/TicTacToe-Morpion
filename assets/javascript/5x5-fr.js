import { getBestMove, verifyWinIA } from './5x5_Player.js?v=3.4.1';

document.addEventListener('DOMContentLoaded', () => {
    const cells = document.querySelectorAll('.cell');
    const iaChoice = document.getElementById('iaChoice');
    const humanChoice = document.getElementById('humanChoice');
    const startBtn = document.getElementById('startBtn');
    const restartButton = document.getElementById('restartButton');
    const winsInfos = document.getElementById('winsInfos');
    const playerSymbolText = document.getElementById('playerSymbol');
    const titleGame = document.getElementById('infos-title');

    // ✅ Toutes les variables d'état déclarées proprement
    let player1Symbol = null;   // Symbole du joueur 1 (ou humain en mode IA)
    let player2Symbol = null;      // Symbole de l'IA ou du joueur 2
    let currentPlayer = null; // Tour actif en mode Joueur VS Joueur
    let modeChoice = null;    // 'ia' ou 'player'
    let board = Array(25).fill('');
    let gameActive = false;
    let aiTimer = null;
    let aiThinking = false;

    restartButton.style.pointerEvents = "none";
    startBtn.style.pointerEvents = "none";

    function scheduleAI() {
        aiThinking = true;
        aiTimer = setTimeout(playAI, 400);
    }

    // Colorie les cases du combo gagnant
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
        titleGame.textContent = 'Choix du joueur';
        cells.forEach(cell => {
            const idx = Number(cell.getAttribute('data-cell'));
            cell.textContent = '';
            cell.disabled = false;
            cell.style.backgroundColor = '';
            cell.style.color = '';
            cell.style.pointerEvents = 'auto';
            cell.removeAttribute("aria-disabled");
            // ✅ Ligne et colonne recalculées correctement (1-indexé)
            cell.setAttribute('aria-label', `Case vide, ligne ${Math.floor(idx / 5) + 1}, colonne ${(idx % 5) + 1}`);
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
        cells[bestMove].setAttribute(
            'aria-label',
            `Case occupée par l'IA (${player2Symbol}), ligne ${Math.floor(bestMove / 5) + 1}, colonne ${(bestMove % 5) + 1}`
        );

        // ✅ verifyWinIA retourne { symbol, combo } ou null — plus de bug de variable undefined
        const result = verifyWinIA(board);
        if (result) {
            highlightCombo(result.combo, '#B40000', '#FFEFD3');
            endGame("Oh non, c'est l'IA qui a gagné \ud83d\ude26 ! Faudra retenter !");
            return;
        }
        if (board.every(cell => cell !== '')) {
            endGame("Match nul ! \ud83e\udd1d");
        }
        // Si rien, c'est au joueur de jouer — le click listener s'en occupe
    }

    // ✅ Un seul listener sur les cellules, qui gère les deux modes
    cells.forEach(cell => {
        cell.addEventListener('click', () => {
            const index = Number(cell.getAttribute('data-cell'));
            if (cell.getAttribute('aria-disabled') === 'true') return;

            if (!gameActive) {
                winsInfos.textContent = "Choisis un mode et clique sur \"Tirage au sort\" pour commencer !";
                winsInfos.style.transform = 'translateX(0%)';
                winsInfos.style.opacity = 1;
                return;
            }
            if (aiThinking) return;
            if (board[index] !== '') return;

            // ✅ Le symbole actif dépend du mode
            const activeSymbol = modeChoice === 'player' ? currentPlayer : player1Symbol;

            board[index] = activeSymbol;
            cell.textContent = activeSymbol;
            cell.setAttribute("aria-disabled", "true");
            cell.style.pointerEvents = 'none';
            cell.setAttribute(
                'aria-label',
                `Case occupée par ${activeSymbol}, ligne ${Math.floor(index / 5) + 1}, colonne ${(index % 5) + 1}`
            );

            const result = verifyWinIA(board);
            if (result) {
                if (modeChoice === 'player') {
                    // ✅ Mode 2 joueurs : on sait quel joueur a gagné grâce à activeSymbol
                    const playerNum = activeSymbol === player1Symbol ? '1' : '2';
                    highlightCombo(result.combo, '#00B400', '#2F2D2E');
                    endGame(`\ud83c\udfc6 Le joueur ${playerNum} (${activeSymbol}) a gagné !`);
                } else {
                    highlightCombo(result.combo, '#00B400', '#2F2D2E');
                    endGame("Félicitations, tu as gagné \ud83c\udfc6 !");
                }
                return;
            }

            if (board.every(c => c !== '')) {
                endGame(modeChoice === 'ia' ? "Match nul... aucun de vous deux n'a gagné la partie. \ud83d\ude10" : "Match nul ! \ud83e\udd1d");
                return;
            }

            if (modeChoice === 'ia') {
                // Mode IA : l'IA joue après le joueur
                scheduleAI();
            } else {
                // ✅ Mode 2 joueurs : on alterne les tours
                currentPlayer = currentPlayer === player1Symbol ? player2Symbol : player1Symbol;
                const playerNum = currentPlayer === player1Symbol ? '1' : '2';
                playerSymbolText.textContent = `C'est au tour du joueur ${playerNum} (${currentPlayer}).`;
            }
        });
    });

    iaChoice.addEventListener('click', () => {
        modeChoice = 'ia';
        titleGame.textContent = 'Mode : Joueur VS IA';
        iaChoice.disabled = true;
        iaChoice.style.pointerEvents = 'none';
        humanChoice.disabled = true;
        humanChoice.style.pointerEvents = 'none';
        startBtn.disabled = false;
        startBtn.style.pointerEvents = 'auto';
        restartButton.disabled = false;
        restartButton.style.pointerEvents = 'auto';
    });

    humanChoice.addEventListener('click', () => {
        modeChoice = 'player';
        titleGame.textContent = 'Mode : Joueur VS Joueur';
        iaChoice.disabled = true;
        iaChoice.style.pointerEvents = 'none';
        humanChoice.disabled = true;
        humanChoice.style.pointerEvents = 'none';
        startBtn.disabled = false;
        startBtn.style.pointerEvents = 'auto';
        restartButton.disabled = false;
        restartButton.style.pointerEvents = 'auto';
    });
    
    startBtn.addEventListener('click', () => {
        // Tirage au sort du symbole pour le joueur 1
        player1Symbol = Math.random() < 0.5 ? 'X' : 'O';
        player2Symbol = player1Symbol === 'X' ? 'O' : 'X';
        currentPlayer = player1Symbol; // Le joueur 1 commence toujours
        gameActive = true;

        startBtn.disabled = true;
        startBtn.style.pointerEvents = 'none';
        restartButton.disabled = false;
        restartButton.style.pointerEvents = 'auto';

        if (modeChoice === 'ia') {
            playerSymbolText.textContent = `Tu joues avec le symbole ${player1Symbol}, donc l'IA joue avec le symbole ${player2Symbol}.`;
        } else {
            playerSymbolText.textContent = `Joueur 1 joue avec ${player1Symbol}, Joueur 2 joue avec ${player2Symbol}. C'est au tour du Joueur 1 !`;
        }
        playerSymbolText.style.transform = 'translateX(0%)';
        playerSymbolText.style.opacity = 1;
        winsInfos.textContent = '';
        winsInfos.style.transform = 'translateX(200%)';
        winsInfos.style.opacity = 0;

        // Si l'IA a tiré X, elle commence
        if (modeChoice === 'ia' && player2Symbol === 'X') {
            scheduleAI();
        }
    });

    restartButton.addEventListener('click', resetGame);
});