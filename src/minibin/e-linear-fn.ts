import type { Point } from '@minibin/e-point';
import { LinearFn as MiniTyp } from '@minibin/obj_LinearFn';

export class LinearFn extends MiniTyp {
    points: Point[];
    private ks: number[] = [];
    private ns: number[] = [];

    constructor(points: Point[]) {
        super({ points });
        this.points = points;
        if (this.points.length < 2) {
            throw new Error(
                'At least 2 points are required, othervise use SimpleLinear2DFn',
            );
        }
        for (let i = 1; i < this.points.length - 1; i++) {
            this.ks.push(
                (this.points[i].y - this.points[i - 1].y) /
                    (this.points[i].x - this.points[i - 1].x),
            );
            this.ns.push(
                this.points[i - 1].y - this.ks[i - 1] * this.points[i - 1].x,
            );
        }
    }

    copy(): LinearFn {
        return new LinearFn(this.points.map((p) => p.copy()));
    }

    calc(x: number): number {
        if (x <= this.points[0].x) {
            return this.ks[0] * x + this.ns[0];
        }
        if (x >= this.points[this.points.length - 1].x) {
            return (
                this.ks[this.ks.length - 1] * x + this.ns[this.ns.length - 1]
            );
        }
        let bestIdx = 0;
        for (let i = 0; i < this.points.length - 1; i++) {
            const point = this.points[i];
            if (x >= point.x && x < this.points[i + 1].x) {
                bestIdx = i;
                break;
            }
        }
        return this.ks[bestIdx] * x + this.ns[bestIdx];
    }

    calcInv(y: number): number {
        if (y <= this.points[0].y) {
            return (y - this.ns[0]) / this.ks[0];
        }
        if (y >= this.points[this.points.length - 1].y) {
            return (
                (y - this.ns[this.ns.length - 1]) / this.ks[this.ks.length - 1]
            );
        }
        let bestIdx = 0;
        for (let i = 0; i < this.points.length - 1; i++) {
            const point = this.points[i];
            if (y >= point.y && y < this.points[i + 1].y) {
                bestIdx = i;
                break;
            }
        }
        return (y - this.ns[bestIdx]) / this.ks[bestIdx];
    }
}
