import { Size3 as MiniTyp } from '@minibin/obj_Size3';

export class Size3 extends MiniTyp {
    constructor(width: number, height: number, depth: number) {
        super({ width, height, depth });
    }
}
