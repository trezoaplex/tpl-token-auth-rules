/* eslint-disable import/no-extraneous-dependencies */
import { tplTokenMetadata } from '@trezoaplex-foundation/tpl-token-metadata';
import {
  Context,
  Pda,
  PublicKey,
  assertAccountExists,
  createUmi as baseCreateUmi,
  publicKey,
  publicKeyBytes,
} from '@trezoaplex-foundation/umi';
import {
  createUmi as baseTestCreateUmi,
  testPlugins,
} from '@trezoaplex-foundation/umi-bundle-tests';
import { base16, string } from '@trezoaplex-foundation/umi/serializers';
import { RuleV2, getRuleV2Serializer, tplTokenAuthRules } from '../src';

export const createUmi = async () =>
  (await baseTestCreateUmi()).use(tplTokenAuthRules()).use(tplTokenMetadata());

export const createUmiSync = () =>
  baseCreateUmi()
    .use(testPlugins())
    .use(tplTokenAuthRules())
    .use(tplTokenMetadata());

export const serializeRuleV2AsHex = (rule: RuleV2): string => {
  const serializedRule = getRuleV2Serializer().serialize(rule);
  return toHex(serializedRule);
};

export const deserializeRuleV2FromHex = (bufferAsHex: string): RuleV2 => {
  const buffer = base16.serialize(bufferAsHex);
  return getRuleV2Serializer().deserialize(buffer)[0];
};

export const toHex = (buffer: Uint8Array | PublicKey): string => {
  if (typeof buffer === 'string') buffer = publicKeyBytes(buffer);
  return base16.deserialize(buffer)[0];
};

export const toString32Hex = (value: string): string => {
  const buffer = string({ size: 32 }).serialize(value);
  return toHex(buffer);
};

export const fetchRuleSetSize = async (
  context: Pick<Context, 'rpc'>,
  ruleSetPda: PublicKey | Pda
) => {
  const rawAccount = await context.rpc.getAccount(publicKey(ruleSetPda, false));
  assertAccountExists(rawAccount);
  return rawAccount.data.length;
};
