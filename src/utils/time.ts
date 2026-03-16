import { floatToInt } from '@root/utils/math';

export class Time {
    private static start = Date.now();

    static nowSecond(): number {
        return floatToInt(Date.now() / 1000);
    }

    static millisSinceStart(): number {
        return Date.now() - Time.start;
    }

    static perfomanceMillis<T>(name: string, fn: () => T): T {
        const start = Date.now();
        const res = fn();
        console.debug(name, 'took', Date.now() - start, 'ms');
        return res;
    }

    static async perfomanceMillisAsync<T>(
        name: string,
        fn: () => Promise<T>,
    ): Promise<T> {
        const start = Date.now();
        const res = await fn();
        console.debug(name, 'took', Date.now() - start, 'ms');
        return res;
    }
}
