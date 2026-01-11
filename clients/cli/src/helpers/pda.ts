import { PublicKey } from "@trezoa/web3.js";
import { PREFIX, PROGRAM_ID } from "@trezoaplex-foundation/tpl-token-auth-rules";

export const findRuleSetPDA = async (payer: PublicKey, name: string) => {
    return await PublicKey.findProgramAddress(
        [
            Buffer.from(PREFIX),
            payer.toBuffer(),
            Buffer.from(name),
        ],
        PROGRAM_ID,
    );
}