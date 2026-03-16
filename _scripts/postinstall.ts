import { setup } from './setup';

export async function postinstall(): Promise<void> {
    await setup()
}
