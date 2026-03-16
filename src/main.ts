import { Game } from '@app/game';

async function main() {
    const app = document.getElementById('app');
    if (!app) {
        throw new Error('App element not found');
    }
    const game = new Game(app);
    console.log('Game initialized');
    const render = () => {
        game.render();
        requestAnimationFrame(render);
    };
    requestAnimationFrame(render);
}
main().catch((err) => {
    console.error(err);
});
