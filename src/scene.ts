import { Group, Scene } from 'three';

export class GameScene {
    s: Scene;
    ui: Group;
    game: Group;
    background: Group;

    constructor() {
        this.s = new Scene();
        this.ui = new Group();
        this.game = new Group();
        this.background = new Group();
        this.s.add(this.background);
        this.s.add(this.game);
        this.s.add(this.ui);
    }
}
