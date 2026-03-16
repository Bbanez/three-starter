import { ChildProcess } from './utils/child-process';
import { getPlatform } from './utils/os';

export async function minibinExec(clean?: boolean) {
    const inputArgs = '-i minibin-schemas';
    const outputArgs = '-o src/minibin';
    const lngArgs = '-l ts';
    let args = '';
    if (clean) {
        args += outputArgs + ' --clean true';
    } else {
        args += inputArgs + ' ' + outputArgs + ' ' + lngArgs;
    }
    const platform = getPlatform();
    if (platform === 'win') {
        args = 'minibin-win.exe ' + args;
    } else if (platform === 'mac') {
        args = './minibin-macos ' + args;
    } else if (platform === 'linux') {
        args = './minibin-linux ' + args;
    } else {
        throw new Error('Unsupported platform: ' + platform);
    }
    console.log('MiniBin executing: ' + args);
    await ChildProcess.advancedExec(args, {
        cwd: process.cwd(),
        env: process.env,
        onChunk(type, chunk) {
            process[type].write(chunk);
        },
    }).awaiter;
}
