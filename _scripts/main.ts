import { getArgs } from './utils/args';
import { setup } from './setup';
import { postinstall } from './postinstall';
import { preCommit } from './pre-commit';
import { minibinExec } from './minibin';

async function main(): Promise<void> {
    const args = getArgs();
    if (args.setup) {
        console.log('Running setup...');
        await setup();
    } else if (args.postinstall) {
        console.log('Running postinstall...');
        await postinstall();
    } else if (args.precommit) {
        console.log('Running pre-commit checks...');
        await preCommit();
    } else if (args.minibingen) {
        console.log('Running minibin generation...');
        await minibinExec();
    } else if (args.minibinclear) {
        console.log('Running minibin generation with clean flag...');
        await minibinExec(true);
    } else {
        throw Error(
            'No valid argument provided. Use --setup, --postinstall, or --precommit.',
        );
    }
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
