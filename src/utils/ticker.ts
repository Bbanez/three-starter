import { createId } from '@paralleldrive/cuid2';

export type TickerCallback = (
    timeSinceStart: number,
    tickCount: number,
    tickTime: number,
) => void;

export class Ticker {
    private subs: Array<{ id: string; callback: TickerCallback }> = [];
    private time = Date.now();
    private timeSinceStart = 0;
    private tickCount = 0;
    private tickTime = 0;
    private lastTickAt = Date.now();
    private paused = false;

    tte = 0;

    constructor() {}

    getTime() {
        return this.time;
    }

    getTickCount() {
        return this.tickCount;
    }

    getTickTime() {
        return this.tickTime;
    }

    getTimeSinceStart() {
        return this.timeSinceStart;
    }

    tick() {
        this.timeSinceStart = Date.now() - this.time;
        const timeOffset = Date.now();
        if (!this.paused) {
            this.tickCount++;
            this.tickTime = Date.now() - this.lastTickAt;
            this.timeSinceStart = Date.now() - this.time;
            for (let i = 0; i < this.subs.length; i++) {
                this.subs[i].callback(
                    this.timeSinceStart,
                    this.tickCount,
                    this.tickTime,
                );
            }
            this.lastTickAt = Date.now();
        }
        this.tte = Date.now() - timeOffset;
    }

    pause() {
        this.paused = true;
    }

    resume() {
        this.paused = false;
    }

    reset() {
        this.time = Date.now();
        this.timeSinceStart = 0;
        this.tickTime = Date.now();
        this.tickCount = 0;
    }

    subscribe(callback: TickerCallback): () => void {
        const id = createId();
        this.subs.push({ id, callback });
        return () => {
            for (let i = 0; i < this.subs.length; i++) {
                const sub = this.subs[i];
                if (sub.id === id) {
                    this.subs.splice(i, 1);
                    break;
                }
            }
        };
    }

    clear() {
        this.subs = [];
    }
}
