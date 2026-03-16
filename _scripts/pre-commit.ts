import { ChildProcess } from './utils/child-process';
import { StringUtility } from './utils/string-utility';
import { minibinExec } from './minibin';

export async function preCommit() {
    const whatToCheck = {
        src: false,
        minibin: false,
    };
    let gitOutput = '';
    await ChildProcess.advancedExec('git status', {
        cwd: process.cwd(),
        doNotThrowError: true,
        onChunk(type, chunk) {
            gitOutput += chunk;
            process[type].write(chunk);
        },
    }).awaiter;
    const paths = StringUtility.allTextBetween(gitOutput, '   ', '\n');
    for (let i = 0; i < paths.length; i++) {
        const p = paths[i] as string;
        if (p.startsWith('src/') || p.startsWith('index.html')) {
            whatToCheck.src = true;
        } else if (p.startsWith('minibin-schemas/')) {
            whatToCheck.minibin = true;
        }
    }
    if (whatToCheck.minibin) {
        await minibinExec();
    }
    if (whatToCheck.src) {
        await ChildProcess.advancedExec('bun lint', {
            cwd: process.cwd(),
            env: process.env,
            onChunk: (type, chunk) => {
                process[type].write(chunk);
            },
        }).awaiter;
        await ChildProcess.advancedExec('bun check', {
            cwd: process.cwd(),
            env: process.env,
            onChunk: (type, chunk) => {
                process[type].write(chunk);
            },
        }).awaiter;
    }
}
