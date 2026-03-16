import { Size } from '@minibin/e-size';
import type { Point } from '@minibin/e-point';
import { BoundingBox as MiniTyp } from '@minibin/obj_BoundingBox';
import { Cubic } from '@minibin/e-cubic';

export class BoundingBox extends MiniTyp {
    position: Point;
    size: Size;
    halfSize = new Size(0, 0);
    edges = new Cubic(0, 0, 0, 0);

    constructor(position: Point, size: Size) {
        super({
            position,
            size,
            halfSize: new Size(0, 0),
            edges: new Cubic(0, 0, 0, 0),
        });
        this.position = position;
        this.size = size;
        this.update();
    }

    copy(): BoundingBox {
        return new BoundingBox(this.position.copy(), this.size.copy());
    }

    private update() {
        this.halfSize.width = this.size.width / 2;
        this.halfSize.height = this.size.height / 2;
        this.edges.t = this.position.y - this.halfSize.height;
        this.edges.r = this.position.x + this.halfSize.width;
        this.edges.b = this.position.y + this.halfSize.height;
        this.edges.l = this.position.x - this.halfSize.width;
    }

    setSize2(width: number, height: number) {
        this.size.width = width;
        this.size.height = height;
        this.update();
    }

    setPosition2(x: number, y: number) {
        this.position.x = x;
        this.position.y = y;
        this.update();
    }

    isPointInside(x: number, y: number): boolean {
        return (
            x > this.edges.l &&
            x < this.edges.r &&
            y > this.edges.t &&
            y < this.edges.b
        );
    }

    doesIntersect(other: Cubic): boolean {
    }

    static newEmpty(): BoundingBox {
        return new BoundingBox(new Point(0, 0), new Size(0, 0));
    }

    static fromMini(bb: MiniTyp): BoundingBox {
        return new BoundingBox(
            new Point(bb.position.x, bb.position.y),
            bb.size,
        );
    }
}
