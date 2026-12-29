# File and process work per hot command

One run each on a project with an active express workflow. Counts come from `io-audit.json`; children are included.

| Host | Scenario | Bun processes | File reads | Distinct files | Bytes read | stat/lstat/exists | Folder lists | Writes | Renames | git children | Most repeated read |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| claude | aidlc --version | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| claude | aidlc --status | 2 | 82 | 24 | 196,783 | 242 | 18 | 1 | 0 | 0 | 14x <session>.binding.json |
| claude | aidlc doctor | 2 | 541 | 95 | 2,814,412 | 1266 | 172 | 11 | 12 | 16 | 38x <session>.binding.json |
| claude | engine orchestrate next | 2 | 406 | 46 | 840,501 | 971 | 60 | 8 | 7 | 6 | 81x <session>.binding.json |
| claude | PreToolUse Bash: fold-usage | 1 | 37 | 10 | 37,102 | 196 | 19 | 10 | 9 | 0 | 8x aidlc-stamp.json |
| claude | PreToolUse Bash: guard-tool-call | 1 | 108 | 7 | 242,373 | 492 | 36 | 1 | 0 | 0 | 31x harness.json |
| claude | PostToolUse Bash: rebuild-stage-graph | 1 | 18 | 2 | 31,752 | 150 | 11 | 1 | 0 | 0 | 8x aidlc-stamp.json |
| claude | PostToolUse Bash: fold-usage | 1 | 36 | 11 | 33,521 | 196 | 19 | 10 | 9 | 0 | 8x aidlc-stamp.json |
| claude | PreToolUse Write: fold-usage | 1 | 37 | 11 | 37,378 | 196 | 19 | 10 | 9 | 0 | 8x aidlc-stamp.json |
| claude | PreToolUse Write: guard-tool-call | 1 | 124 | 9 | 260,904 | 562 | 44 | 2 | 1 | 2 | 34x harness.json |
| claude | PostToolUse Write: write-audit-log | 1 | 29 | 5 | 32,293 | 176 | 11 | 1 | 0 | 0 | 8x aidlc-stamp.json |
| claude | PostToolUse Write: run-sensors | 1 | 56 | 18 | 91,302 | 194 | 12 | 1 | 0 | 0 | 11x harness.json |
| claude | PostToolUse Write: fold-usage | 1 | 36 | 11 | 33,521 | 196 | 19 | 10 | 9 | 0 | 8x aidlc-stamp.json |
| claude | UserPromptSubmit: record-human-turn | 2 | 101 | 16 | 75,184 | 536 | 25 | 18 | 20 | 0 | 27x <session>.binding.json |
| claude | Stop: continue-workflow | 2 | 315 | 48 | 673,207 | 1039 | 73 | 26 | 27 | 2 | 78x <session>.binding.json |
| kiro | preToolUse shell: state-transition-guard | 2 | 4 | 2 | 11,649 | 55 | 1 | 0 | 0 | 0 | 3x harness.json |
| kiro | preToolUse shell: guard-tool-call | 1 | 6 | 3 | 11,651 | 68 | 2 | 1 | 0 | 0 | 3x harness.json |
| kiro | preToolUse shell: review-freeze | 2 | 12 | 4 | 11,963 | 81 | 2 | 1 | 0 | 0 | 3x <session>.binding.json |
| kiro | preToolUse shell: plan-approval-guard | 2 | 30 | 7 | 126,245 | 139 | 6 | 1 | 0 | 0 | 7x <session>.binding.json |
| kiro | postToolUse shell: rebuild-stage-graph | 2 | 5 | 2 | 11,649 | 79 | 2 | 1 | 0 | 0 | 3x harness.json |
| kiro | preToolUse write: review-freeze | 2 | 22 | 8 | 113,578 | 121 | 5 | 1 | 0 | 0 | 6x <session>.binding.json |
| kiro | preToolUse write: plan-approval-guard | 2 | 34 | 9 | 125,984 | 175 | 11 | 2 | 1 | 2 | 8x <session>.binding.json |
| kiro | postToolUse write: audit-and-sensors | 3 | 62 | 22 | 67,545 | 178 | 4 | 2 | 0 | 0 | 12x <session>.binding.json |
| kiro | userPromptSubmit: verb-intercept | 2 | 95 | 17 | 54,941 | 482 | 20 | 20 | 20 | 0 | 29x <session>.binding.json |
| kiro | stop: continue-workflow | 2 | 47 | 11 | 30,181 | 225 | 10 | 16 | 18 | 0 | 11x <session>.binding.json |
| kiro-ide | PreToolUse execute_bash: guard-tool-call | 6 | 95 | 22 | 141,359 | 489 | 26 | 6 | 1 | 0 | 25x <session>.binding.json |
| kiro-ide | PreToolUse fs_write: guard-tool-call | 6 | 105 | 26 | 245,277 | 557 | 32 | 7 | 2 | 2 | 29x <session>.binding.json |
| kiro-ide | UserPromptSubmit: person-message | 2 | 102 | 19 | 43,837 | 522 | 23 | 24 | 22 | 0 | 31x <session>.binding.json |
| kiro-ide | Stop: continue-workflow | 2 | 46 | 10 | 18,643 | 245 | 13 | 17 | 18 | 0 | 11x <session>.binding.json |
| copilot | PreToolUse Bash: guard-tool-call | 1 | 55 | 10 | 123,340 | 137 | 5 | 4 | 0 | 0 | 15x <session>.binding.json |
| copilot | PostToolUse Bash: post-tool | 2 | 8 | 2 | 9,722 | 36 | 2 | 3 | 0 | 0 | 3x harness.json |
| copilot | PreToolUse Write: guard-tool-call | 1 | 77 | 12 | 140,671 | 230 | 13 | 3 | 1 | 2 | 17x <session>.binding.json |
| copilot | PostToolUse Write: post-tool | 2 | 30 | 7 | 7,064 | 76 | 2 | 3 | 0 | 0 | 4x stat |
| copilot | UserPromptSubmit: record-human-turn | 2 | 114 | 23 | 55,747 | 478 | 24 | 27 | 27 | 0 | 33x <session>.binding.json |
| copilot | Stop: continue-workflow | 2 | 63 | 11 | 19,207 | 268 | 19 | 18 | 19 | 0 | 17x <session>.binding.json |
