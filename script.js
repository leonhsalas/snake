window.onload = function() {
    var canvas = document.getElementById('snakeGame');
    var ctx = canvas.getContext('2d');
    var snakeSize = 30;
    var snake = [];
    var dep1 = [];
    var food = { x: 300, y: 300, size: 30, scoreValue: 10 };
    var score = 0;
    var direction = 'right';
    var updateInterval = 100;
    var gameInterval;
    var foodCount = 0;
    var eatsSound = new Audio('sounds/sma.wav');
    var eatbSound = new Audio('sounds/ba.wav');
    var ftSound = new Audio('sounds/ft.wav');
    var stSound = new Audio('sounds/st.wav');
    var goSound = new Audio('sounds/go.wav');
    var bigFoodTimeout;

    var scoreLabel = document.getElementById('score'); // Obtener el elemento de puntuación

    // Función para iniciar el juego
    function start(){
        ctx.fillStyle = 'rgba(0, 0, 0, 0.75)'; // Capa semi-transparente
        ctx.fillRect(0, 0, canvas.width, canvas.height); // Cubre el canvas
    
        ctx.font = '36px "Press Start 2P"'; // Usa una fuente de estilo pixel-art
        ctx.fillStyle = '#FFFFFF'; // Color del texto
        ctx.textAlign = 'center'; // Alinea el texto en el centro
        ctx.fillText('Snake', canvas.width / 2, canvas.height / 2 * 0.6);
        ctx.font = '20px "Press Start 2P"';
        ctx.fillText('Insert coin', canvas.width / 2, canvas.height / 2 * 1.5);
        setTimeout(() => {
            init();
        }, 5000);

    }
    function init() {
        ftSound.volume = 0.4
        ftSound.playbackRate = 0.5
        snake = [{ x: 50, y: 100 }, { x: 40, y: 100 }, { x: 30, y: 100 }];
        dep1 = [{ x: 100, y: 100 }, { x: 90, y: 100 }, { x: 70, y: 100 }];
        score = 0;
        direction = 'right';
        document.addEventListener('keydown', changeDirection);
        gameInterval = setInterval(updateGame, updateInterval);
    }

    function updateScore() {
        scoreLabel.innerHTML = 'Puntuación: ' + score; // Actualiza la puntuación en el HTML
        scoreLabel.style.marginBottom = '10px';
    }

    // Función para actualizar el juego
    function updateGame() {
        ftSound.play()
        ftSound.onended = function() {
            setTimeout(() => {

            }, 2000)
        };
        clearCanvas();
        moveSnake();
        drawSnake();
        drawFood();
        checkCollision();
        updateScore();
    }

    // Función para limpiar el canvas
    function clearCanvas() {
        ctx.fillStyle = 'black';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // Función para dibujar la serpiente
    function drawSnake() {
        ctx.fillStyle = 'lime';
        snake.forEach(function(part) {
            ctx.fillRect(part.x, part.y, snakeSize, snakeSize);
        });
    }

    // Función para mover la serpiente
    function moveSnake() {
        var head = { x: snake[0].x, y: snake[0].y };
        switch (direction) {
            case 'right': head.x += snakeSize; break;
            case 'left': head.x -= snakeSize; break;
            case 'up': head.y -= snakeSize; break;
            case 'down': head.y += snakeSize; break;
        }
                // Check canvas boundaries and wrap the snake position if needed
        if (head.x >= canvas.width) {
            head.x = 0; // Wrap to the opposite side
        } else if (head.x < 0) {
            head.x = canvas.width - snakeSize; // Wrap to the opposite side
        }

        if (head.y >= canvas.height) {
            head.y = 0; // Wrap to the opposite side
        } else if (head.y < 0) {
            head.y = canvas.height - snakeSize; // Wrap to the opposite side
        }

        snake.unshift(head);
        if (head.x < food.x + food.size && head.y < food.y + food.size && head.x + snakeSize > food.x && head.y + snakeSize > food.y) {
            score += food.scoreValue;
            if (food.size === 40) { // Si la comida es grande
                for (let i = 0; i < 3; i++) { // Añadir 5 segmentos adicionales
                    eatbSound.play();
                    snake.unshift({x: snake[0].x, y: snake[0].y}); // Repetimos la cabeza para simplificar, se ajustará con los movimientos posteriores
                }
            } else {
                eatsSound.play();
            } // Añadir puntuación basada en el valor actual de la comida
            placeFood();
        } else {
            snake.pop();
        }
    }

    // Función para cambiar la dirección de la serpiente
    function changeDirection(e) {
        if (e.keyCode === 37 && direction !== 'right') direction = 'left';
        if (e.keyCode === 38 && direction !== 'down') direction = 'up';
        if (e.keyCode === 39 && direction !== 'left') direction = 'right';
        if (e.keyCode === 40 && direction !== 'up') direction = 'down';
    }

    // Función para dibujar la comida
    function drawFood() {
        ctx.fillStyle = 'red';
        ctx.fillRect(food.x, food.y, food.size, food.size);
    }

    // Función para colocar comida en una nueva posición
    function placeFood() {
        clearTimeout(bigFoodTimeout); // Asegurar que no hay un temporizador pendiente

        foodCount++;
        if (foodCount % 6 === 0) { // Cada seis comidas, cambia el tamaño y la puntuación
            food.size = 60;
            food.scoreValue = 60;
            bigFoodTimeout = setTimeout(() => {
                food.size = 30;
                food.scoreValue = 10;
            }, 15000);
        } else {
            food.size = 30;
            food.scoreValue = 10;
        }
        food.x = Math.floor(Math.random() * (canvas.width / snakeSize)) * snakeSize;
        food.y = Math.floor(Math.random() * (canvas.height / snakeSize)) * snakeSize;
    }

    // Función para comprobar colisiones
    function checkCollision() {
        for (var i = 4; i < snake.length; i++) {
            if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) {
                clearInterval(gameInterval);
                
                ctx.fillStyle = 'rgba(0, 0, 0, 0.75)'; // Capa semi-transparente
                ctx.fillRect(0, 0, canvas.width, canvas.height); // Cubre el canvas
            
                ctx.font = '36px "Press Start 2P"'; // Usa una fuente de estilo pixel-art
                ctx.fillStyle = '#FFFFFF'; // Color del texto
                ctx.textAlign = 'center'; // Alinea el texto en el centro
                ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2);
                setTimeout(() => {
                    goSound.play();
                }, 400)
                setTimeout(() => {
                    start();
                }, 5000); // Dibuja el texto en el centro
            }
        }
    }

    start();
};
