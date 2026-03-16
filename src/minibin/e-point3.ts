import { Point3 as MiniTyp } from '@minibin/obj_Point3';

export class Point3 extends MiniTyp {
    constructor(x: number, y: number, z: number) {
        super({ x, y, z });
    }

    copy(): Point3 {
        return new Point3(this.x, this.y, this.z);
    }

    isNear(point: Point3, delta: number = 0.01): boolean {
        return (
            point.x >= this.x - delta &&
            point.x <= this.x + delta &&
            point.y >= this.y - delta &&
            point.y <= this.y + delta &&
            point.z >= this.z - delta &&
            point.z <= this.z + delta
        );
    }

    inNear2(
        point: Point3,
        deltaX: number = 0.01,
        deltaY: number = 0.01,
        deltaZ: number = 0.01,
    ): boolean {
        return (
            point.x >= this.x - deltaX &&
            point.x <= this.x + deltaX &&
            point.y >= this.y - deltaY &&
            point.y <= this.y + deltaY &&
            point.z >= this.z - deltaZ &&
            point.z <= this.z + deltaZ
        );
    }
}
