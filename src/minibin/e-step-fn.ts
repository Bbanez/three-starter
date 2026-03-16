/**
 * It is not important which datatype is used
 * because JS uses number type for f32 and u32
 */
import { StepFnF32U32 as MiniF32 } from '@minibin/obj_StepFnF32U32';

export class StepFn extends MiniF32 {
    calc(x: number): number {
        if (x < this.steps[0].x) {
            return this.steps[0].y;
        }
        for (let i = 1; i < this.steps.length - 1; i++) {
            if (x < this.steps[i].x) {
                return this.steps[i].y;
            }
        }
        return this.steps[this.steps.length - 1].y;
    }

    calcInv(y: number): number {
        if (y < this.steps[0].y) {
            return this.steps[0].x;
        }
        for (let i = 1; i < this.steps.length - 1; i++) {
            if (y < this.steps[i].y) {
                return this.steps[i].x;
            }
        }
        return this.steps[this.steps.length - 1].x;
    }
}
