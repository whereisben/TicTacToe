const board = document.querySelector('.board');
const submit = document.querySelector('form>button');
const playerOneInput = document.querySelector('#playerOne');
const playerTwoInput = document.querySelector('#playerTwo');
const announcements = document.querySelector('.announcements>h3');
const playAgain = document.querySelector('.announcements>button')

const gameboard = (function() {
    const board = {1: '',2: '',3: '',4: '',5:'',6: '',7: '',8: '',9: ''}
    return {board}
})()

const gameLogic = (function() {
    const winCon = function() {
        // Horizonal Wincon
        for (i of [1,4,7]) {
            if (
                gameboard.board[i] &&
                gameboard.board[i] === gameboard.board[i + 1] && 
                gameboard.board[i] === gameboard.board[i + 2]
            ) {
                return true;
            }
        }
        // Vertical Wincon
        for (i of [1,2,3]) {
            if (
                gameboard.board[i] &&
                gameboard.board[i] === gameboard.board[i + 3] &&
                gameboard.board[i] === gameboard.board[i + 6]
            ) {
                return true;
            }
        }
        //diagonal Wincon
        if (
            gameboard.board[5] && 
            (
                (gameboard.board[1] === gameboard.board[5] && gameboard.board[1] === gameboard.board[9]) ||     
                (gameboard.board[3] === gameboard.board[5] && gameboard.board[3] === gameboard.board[7])
            )
        ) {
            return true;
        }
        return false;
    }

    const drawCon = function() {
        const boardVal = Object.values(gameboard.board);
        if (boardVal.every(Boolean) && !winCon()) {
            return true;
        }
    }

    const endGame = function() {
        if (drawCon()) {
            announcements.textContent = "It's a DRAW!"
        } else if (player === 'X') {
            announcements.textContent = `Congratulations! ${playerOneUsername} wins!`;
        } else {
            announcements.textContent = `Congratulations! ${playerTwoUsername} wins!`;
        }
        playAgain.style.display = 'inline-block';
        board.style.pointerEvents = 'none';
    }

    let player = 'X';
    let playerOneUsername = 'Player One';
    let playerTwoUsername = 'Player Two';

    const gameLoop = function() {
        board.addEventListener('click', (e) => {
            if (e.target.textContent === '') {
                announcements.textContent = '';
                e.target.textContent = player;
                gameboard.board[e.target.id] = player;
                if (winCon()) {
                    endGame();
                    player = 'X';
                    return
                };
                if (drawCon()) {
                    endGame();
                    player = 'X';
                    return
                };
                player = player === 'X' ? 'O' : 'X';
            }
        })
    }

    const playAgainHandler = function() {
        playAgain.addEventListener('click', (e) => {
            playAgain.style.display = 'none';
            announcements.textContent = `${playerOneUsername} goes first`;
            board.style.pointerEvents = 'auto';
            for (let key in gameboard.board) {
                gameboard.board[key] = '';
            };
            for (let child of board.children) {
                child.textContent = '';
            };
        })        
    }

    const submitNames = function() {
        submit.addEventListener('click', (e) => {
            playerOneUsername = playerOneInput.value || 'Player One';
            playerTwoUsername = playerTwoInput.value || 'Player Two';
            console.log(playerOneUsername);
            playerOneInput.value = '';
            playerTwoInput.value = '';
        })
    }

    return {winCon, drawCon, endGame, gameLoop, playAgainHandler, submitNames}
})()



gameLogic.submitNames();
gameLogic.playAgainHandler();
gameLogic.gameLoop();





