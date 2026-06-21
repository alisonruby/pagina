const canvas = document.getElementById('canvas-petalos');

if (!canvas) {
    console.error("No existe un canvas con id='canvas-petalos'");
} else {

    const ctx = canvas.getContext('2d');

    function ajustarPantalla() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    ajustarPantalla();
    window.addEventListener('resize', ajustarPantalla);

    const numeroPetalos = 50;
    const arrayPetalos = [];

    class Petalo {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height - canvas.height;
            this.size = Math.random() * 8 + 8;
            this.speedX = Math.random() * 1.5 - 0.5;
            this.speedY = Math.random() * 1.5 + 1;
            this.angle = Math.random() * 360;
            this.spinSpeed = Math.random() * 1 - 0.5;

            const tonosMorados = [
                '#b39ddb',
                '#9575cd',
                '#7e57c2',
                '#d1c4e9',
                '#e1bee7',
                '#ba68c8'
            ];

            this.color = tonosMorados[
                Math.floor(Math.random() * tonosMorados.length)
            ];
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.angle += this.spinSpeed;

            if (this.y > canvas.height) {
                this.y = -20;
                this.x = Math.random() * canvas.width;
                this.speedY = Math.random() * 1.5 + 1;
                this.speedX = Math.random() * 1.5 - 0.5;
            }
        }

        draw() {
            ctx.save();

            ctx.translate(this.x, this.y);
            ctx.rotate((this.angle * Math.PI) / 180);

            ctx.beginPath();
            ctx.ellipse(
                0,
                0,
                this.size,
                this.size / 2,
                0,
                0,
                2 * Math.PI
            );

            ctx.fillStyle = this.color;
            ctx.fill();

            ctx.restore();
        }
    }

    function iniciar() {
        for (let i = 0; i < numeroPetalos; i++) {
            arrayPetalos.push(new Petalo());
        }
    }

    function animar() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < arrayPetalos.length; i++) {
            arrayPetalos[i].update();
            arrayPetalos[i].draw();
        }

        requestAnimationFrame(animar);
    }

    iniciar();
    animar();
}