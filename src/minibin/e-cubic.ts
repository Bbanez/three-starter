import type { Point } from '@minibin/e-point';
import { Cubic as MiniTyp } from '@minibin/obj_Cubic';

export class Cubic extends MiniTyp {
    constructor(t: number, r: number, b: number, l: number) {
        super({ t, r, b, l });
    }

    isPointInside(x: number, y: number): boolean {
        return x >= this.l && x <= this.r && y >= this.t && y <= this.b;
    }

    isPointInside2(point: Point): boolean {
        return (
            point.x >= this.l &&
            point.x <= this.r &&
            point.y >= this.t &&
            point.y <= this.b
        );
    }

    doesIntersect(other: Cubic): boolean {
        return (
            (other.l > this.l && other.l < this.r) ||
            (other.r > this.l && other.r < this.r) ||
            (other.t > this.t && other.t < this.b) ||
            (other.b > this.t && other.b < this.b)
        );
    }
}
