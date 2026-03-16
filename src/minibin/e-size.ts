import { Size as MiniTyp } from '@minibin/obj_Size';

export class Size extends MiniTyp {
    constructor(width: number, height: number) {
        super({ width, height });
    }
}
