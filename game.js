// Glitch Runner: O Eco de Aethel

class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
        this.player = null;
        this.ground = null;
        this.cursors = null;
    }

    preload() {
        // Assets serão carregados aqui no futuro.
    }

    create() {
        // Define uma cor de fundo para a cena.
        this.cameras.main.setBackgroundColor('#1d212d');

        // Cria uma plataforma estática (o chão) e a armazena.
        this.ground = this.add.rectangle(400, 580, 800, 40, 0x333333);
        this.physics.add.existing(this.ground, true);

        // Placeholder do jogador
        const gfx = this.add.graphics();
        gfx.fillStyle(0x00ff00, 1);
        gfx.fillRect(0, 0, 32, 48);
        gfx.generateTexture('player_placeholder', 32, 48);
        gfx.destroy();

        this.player = this.physics.add.sprite(100, 450, 'player_placeholder');

        // Propriedades físicas para o movimento com momentum.
        this.player.setBounce(0.1);
        this.player.setCollideWorldBounds(true);
        this.player.body.setMaxVelocityX(300); // Velocidade horizontal máxima.
        this.player.setDragX(600); // Atrito horizontal para desaceleração suave.


        // Adiciona a colisão entre o jogador e o chão.
        this.physics.add.collider(this.player, this.ground);

        // Inicializa os controles do teclado (setas).
        this.cursors = this.input.keyboard.createCursorKeys();
    }

    update() {
        // Lógica de movimento horizontal
        if (this.cursors.left.isDown) {
            // Acelera para a esquerda.
            this.player.setAccelerationX(-600);
        } else if (this.cursors.right.isDown) {
            // Acelera para a direita.
            this.player.setAccelerationX(600);
        } else {
            // Se nenhuma tecla de direção estiver pressionada, para de acelerar.
            // O atrito (drag) vai cuidar de parar o personagem suavemente.
            this.player.setAccelerationX(0);
        }

        // Lógica do pulo
        // Permite o pulo apenas se a tecla "para cima" for pressionada E o personagem estiver no chão.
        if (this.cursors.up.isDown && this.player.body.touching.down) {
            this.player.setVelocityY(-400); // Aplica uma força vertical para o pulo.
        }
    }
}

// Configurações principais do jogo.
const config = {
    type: Phaser.AUTO, // Phaser decide se usa WebGL ou Canvas.
    width: 800,
    height: 600,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 500 }, // Uma gravidade básica para o mundo.
            debug: false
        }
    },
    scene: [GameScene] // Adiciona nossa cena ao jogo.
};

// Inicia o jogo com as configurações definidas.
const game = new Phaser.Game(config);
