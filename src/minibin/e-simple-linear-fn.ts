import type { Point } from '@minibin/e-point';
import { SimpleLinearFn as MiniTyp } from '@minibin/obj_SimpleLinearFn';

export class SimpleLinearFn extends MiniTyp {
    start: Point;
    end: Point;
    private k: number;
    private n: number;

    constructor(start: Point, end: Point) {
        super({ start, end });
        this.start = start;
        this.end = end;
        this.k = (this.end.y - this.start.y) / (this.end.x - this.start.x);
        this.n = this.start.y - this.k * this.start.x;
    }

    calc(x: number): number {
        return this.k * x + this.n;
    }

    calcInv(y: number): number {
        return (y - this.n) / this.k;
    }
}
