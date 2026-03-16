import type { Cubic } from '@minibin/e-cubic';
import { Point } from '@minibin/e-point';

export class Collision {
    static withBoxAndPointFlat(
        t: number,
        r: number,
        b: number,
        l: number,
        x: number,
        y: number,
    ): boolean {
        return x > l && x < r && y > t && y < b;
    }

    static withBoxAndPoint(cubic: Cubic, point: Point): boolean {
        return this.withBoxAndPointFlat(
            cubic.t,
            cubic.r,
            cubic.b,
            cubic.l,
            point.x,
            point.y,
        );
    }

    static withBoxAndBoxFlat(
        t1: number,
        r1: number,
        b1: number,
        l1: number,
        t2: number,
        r2: number,
        b2: number,
        l2: number,
    ): boolean {
        return r1 > l2 && l1 < r2 && b1 > t2 && t1 < b2;
        // return (
        //     this.withBoxAndPointFlat(t1, r1, b1, l1, l2, t2) ||
        //     this.withBoxAndPointFlat(t1, r1, b1, l1, l2, b2) ||
        //     this.withBoxAndPointFlat(t1, r1, b1, l1, r2, t2) ||
        //     this.withBoxAndPointFlat(t1, r1, b1, l1, r2, b2) ||
        //     (t1 < t2 && r1 < r2 && b1 < b2 && l1 < l2) ||
        //     (t2 < t1 && r2 < r1 && b2 < b1 && l2 < l1) ||
        //
        // );
    }

    static withBoxAndBox(cubic1: Cubic, cubic2: Cubic): boolean {
        return this.withBoxAndBoxFlat(
            cubic1.t,
            cubic1.r,
            cubic1.b,
            cubic1.l,
            cubic2.t,
            cubic2.r,
            cubic2.b,
            cubic2.l,
        );
    }
}
