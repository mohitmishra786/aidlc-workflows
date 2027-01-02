// Which guards a hook command of a Kiro CLI (V2) agent file runs: the adapter
// target it names, or each guard of the group it names.
import { GUARD_GROUPS } from "../../dist/kiro/.kiro/hooks/aidlc-kiro-adapter.ts";

export function kiroCliGuardsOf(command: string): readonly string[] {
  const target = / engine adapter kiro ([a-z-]+)/.exec(command)?.[1] ?? "";
  return Object.hasOwn(GUARD_GROUPS, target) ? GUARD_GROUPS[target] : [target];
}
