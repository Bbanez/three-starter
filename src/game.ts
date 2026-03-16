import { GameRenderer } from '@app/renderer';
import { GameScene } from '@app/scene';
import { Ticker } from '@app/utils/ticker';
import { AxesHelper, GridHelper, PerspectiveCamera } from 'three';

export class Game {
    el: HTMLElement;
    renderer: GameRenderer;
    scene: GameScene;
    camera: PerspectiveCamera;
    frameTicker = new Ticker();
    axis = new AxesHelper(5);
    grid = new GridHelper(10, 10);

    constructor(el: HTMLElement) {
        this.el = el;
        this.scene = new GameScene();
        this.camera = new PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000,
        );
        this.camera.position.set(10, 10, 10);
        this.camera.lookAt(0, 0, 0);
        this.renderer = new GameRenderer(
            this.el,
            this.scene.s,
            this.camera,
            this.frameTicker,
        );
        this.scene.s.add(this.camera);
        this.scene.game.add(this.grid, this.axis);
        this.renderer.loadPostProcessing()
    }

    render() {
        this.frameTicker.tick();
        this.renderer.render();
    }
}
