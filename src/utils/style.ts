import type CSS from 'csstype';
export function stlx(props: CSS.Properties): string {
    let output: string = '';
    for (const key in props) {
        const value = props[key as keyof CSS.Properties];
        output += `${key}:${value};`;
    }
    return output;
}
