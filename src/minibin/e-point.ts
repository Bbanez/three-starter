import { Point as MiniTyp } from '@minibin/obj_Point';

export class Point extends MiniTyp {
    constructor(x: number, y: number) {
        super({ x, y });
    }

    copy(): Point {
        return new Point(this.x, this.y);
    }

    isNear(point: Point, delta: number = 0.01): boolean {
        return (
            point.x >= this.x - delta &&
            point.x <= this.x + delta &&
            point.y >= this.y - delta &&
            point.y <= this.y + delta
        );
    }

    inNear2(
        point: Point,
        deltaX: number = 0.01,
        deltaY: number = 0.01,
    ): boolean {
        return (
            point.x >= this.x - deltaX &&
            point.x <= this.x + deltaX &&
            point.y >= this.y - deltaY &&
            point.y <= this.y + deltaY
        );
    }
}
