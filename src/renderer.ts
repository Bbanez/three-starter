import postProcessingVert from '@shaders/post-processing.vert';
import postProcessingFrag from '@shaders/post-processing.frag';

import {
    PCFSoftShadowMap,
    type PerspectiveCamera,
    type Scene,
    type Texture,
    Vector2,
    WebGLRenderer,
} from 'three';
import {
    OutputPass,
    EffectComposer,
    RenderPass,
} from 'three/examples/jsm/Addons.js';
import type { Ticker } from '@app/utils/ticker';
import { Mouse } from '@app/inputs/mouse';
import { ShaderPassManager } from '@shaders/manager';

export interface PostProcessingUniforms {
    tDiffuse: Texture | null;
    uScreen: Vector2;
    uTime: number;
    uMouse: Vector2;
}

export class GameRenderer {
    r = new WebGLRenderer({ antialias: true });
    width = 0;
    height = 0;
    composer: EffectComposer;
    outputPass = new OutputPass();
    postProcessing = new ShaderPassManager<PostProcessingUniforms>(
        postProcessingVert,
        postProcessingFrag,
        {
            tDiffuse: null,
            uMouse: new Vector2(0, 0),
            uTime: 0,
            uScreen: new Vector2(window.innerWidth, window.innerHeight),
        },
    );
    el: HTMLElement;
    scene: Scene;
    camera: PerspectiveCamera;
    frameTicker: Ticker;

    private time_offset = Date.now();
    private unsubs: Array<() => void> = [];

    constructor(
        el: HTMLElement,
        scene: Scene,
        camera: PerspectiveCamera,
        frameTicker: Ticker,
    ) {
        this.el = el;
        this.scene = scene;
        this.camera = camera;
        this.frameTicker = frameTicker;
        this.r = new WebGLRenderer();
        this.r.shadowMap.enabled = true;
        this.r.shadowMap.type = PCFSoftShadowMap;
        this.r.setPixelRatio(window.devicePixelRatio);
        this.composer = new EffectComposer(this.r);
        const resize = () => {
            this.onResize();
        };
        resize();
        window.addEventListener('resize', resize);
        this.unsubs.push(() => {
            window.removeEventListener('resize', resize);
        });
        this.unsubs.push(
            this.frameTicker.subscribe(() => {
                this.postProcessing.setUniform(
                    'uTime',
                    Date.now() - this.time_offset,
                );
            }),
            Mouse.subscribe('MOUSE_MOVE', (data) => {
                this.postProcessing.setUniform(
                    'uMouse',
                    new Vector2(data.x, data.y),
                );
            }),
        );
        el.appendChild(this.r.domElement);
    }

    loadPostProcessing() {
        console.log('Loading post-processing shader');
        this.composer.addPass(new RenderPass(this.scene, this.camera));
        this.composer.addPass(this.postProcessing.shader);
        this.composer.addPass(this.outputPass);
    }

    onResize() {
        const aspect = this.el.offsetWidth / this.el.offsetHeight;
        this.width = window.innerWidth;
        this.height = this.width / aspect;
        if (this.camera) {
            this.camera.aspect = this.width / this.height;
            this.camera.updateProjectionMatrix();
        }
        this.composer.setSize(this.width, this.height);
        this.r.setSize(this.width, this.height);
        this.r.domElement.setAttribute('style', 'width: 100%; height: 100%;');
        this.postProcessing.setUniform(
            'uScreen',
            new Vector2(this.width, this.height),
        );
        this.composer.render();
    }

    destroy() {
        while (this.unsubs.length > 0) {
            const unsub = this.unsubs.pop();
            if (unsub) {
                unsub();
            }
        }
        this.r.clear();
    }

    render() {
        if (!this.camera) {
            return;
            // this.r.render(this.scene, this.camera);
        }
        this.composer.render();
    }
}
