import { UmiPlugin } from '@trezoaplex-foundation/umi';
import { createMplTokenAuthRulesProgram } from './generated';

export const tplTokenAuthRules = (): UmiPlugin => ({
  install(umi) {
    umi.programs.add(createMplTokenAuthRulesProgram(), false);
  },
});
