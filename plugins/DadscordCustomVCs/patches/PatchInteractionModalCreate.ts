import { getIgnoreInteractionFromNonce } from '../servers/dadscord';

export function PatchInteractionModalCreate(data: { type: string, nonce: number; }): boolean | void {
    if(data.type !== "INTERACTION_MODAL_CREATE") {
        return;
    }

    const cb = getIgnoreInteractionFromNonce(data.nonce);
    if(cb) {
        cb(data);
        return true;
    }
}