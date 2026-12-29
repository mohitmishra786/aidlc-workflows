# Three-system results, workflow run 52613361099

Whole process, milliseconds: p50 / p95 / max of 15 samples (nearest rank, so p95 and p99 equal the max at this count). RSS is the process's own peak in MB.

| Host | Channel | Workflow | Command or hook | Linux | macOS | Windows | RSS Linux | RSS macOS | RSS Windows |
|---|---|---|---|---:|---:|---:|---:|---:|---:|
| cli | baseline | active | bun, empty script | 2.3 / 3 / 3 | 9.9 / 13.7 / 13.7 | 15 / 16.2 / 16.2 | 0.2 | 9.3 | 24.6 |
| cli | baseline | active | git --version | 0.7 / 0.9 / 0.9 | 7.1 / 12.4 / 12.4 | 18.9 / 19.2 / 19.2 | 0 | 6.5 | 6.6 |
| cli | baseline | active | import aidlc-lib.ts only | 40.4 / 41.5 / 41.5 | 57.6 / 67 / 67 | 60.3 / 63.9 / 63.9 | 36 | 31.6 | 42.1 |
| cli | baseline | active | import aidlc-orchestrate.ts only | 117.4 / 118.6 / 118.6 | 149.6 / 165.1 / 165.1 | 146.3 / 148.3 / 148.3 | 56.5 | 50.4 | 60 |
| cli | baseline | active | import aidlc-lib.ts, transpiler cache off | 75.1 / 76.6 / 76.6 | 84 / 98.7 / 98.7 | 96.9 / 100.4 / 100.4 | 56 | 51.7 | 61.5 |
| cli | bun | active | aidlc --version | 18 / 18.6 / 18.6 | 29.3 / 44.2 / 44.2 | 108.7 / 115 / 115 | 27.5 | 22 | 53 |
| cli | bun | active | aidlc --status | 182.2 / 188.7 / 188.7 | 261.4 / 331.4 / 331.4 | 327.7 / 336.6 / 336.6 | 30.6 | 75.8 | 57.3 |
| cli | bun | active | aidlc doctor | 221.7 / 254.1 / 254.1 | 450.4 / 555 / 555 | 1023.5 / 5194.5 / 5194.5 | 29.8 | 77.1 | 36.9 |
| cli | bun | active | engine orchestrate next | 254.4 / 262.6 / 262.6 | 400.6 / 532.8 / 532.8 | 645.1 / 733.8 / 733.8 | 31.9 | 93.1 | 57.9 |
| cli | bun | active | engine orchestrate next, transpiler cache off | 319.6 / 330.4 / 330.4 | 502.2 / 595.8 / 595.8 | 758.2 / 937.3 / 937.3 | 36.5 | 133.5 | 98.7 |
| cli | native | active | aidlc --version | 119 / 119.6 / 119.6 | 172.9 / 350.7 / 350.7 | 157.4 / 165.5 / 165.5 | 52.9 | 41.9 | 50.9 |
| cli | native | active | aidlc --status | 167.1 / 173.8 / 173.8 | 260.7 / 348.3 / 348.3 | 224 / 228.6 / 228.6 | 82 | 72 | 80.4 |
| cli | native | active | aidlc doctor | 226.9 / 229.3 / 229.3 | 529.9 / 690.9 / 690.9 | 910.1 / 972.7 / 972.7 | 84.9 | 77.6 | 82.6 |
| cli | native | active | engine orchestrate next | 243.2 / 391.5 / 391.5 | 413.4 / 712.7 / 712.7 | 476.5 / 740.2 / 740.2 | 94.2 | 80.5 | 94.3 |
| claude | bun | active | shell before: fold-usage | 63.5 / 64.3 / 64.3 | 100.5 / 150.5 / 150.5 | 134 / 137.1 / 137.1 | 51.6 | 44.8 | 61.8 |
| claude | bun | active | shell before: guard-tool-call | 88 / 89 / 89 | 102.7 / 121.2 / 121.2 | 165.9 / 171.2 / 171.2 | 53.6 | 46.6 | 64.6 |
| claude | bun | active | shell after: rebuild-stage-graph | 66.1 / 67.1 / 67.1 | 91 / 116.3 / 116.3 | 129.2 / 152.4 / 152.4 | 49.7 | 41.8 | 61.1 |
| claude | bun | active | shell after: fold-usage | 58.1 / 59.3 / 59.3 | 102.1 / 115.8 / 115.8 | 132.9 / 157.6 / 157.6 | 51 | 42.6 | 61.4 |
| claude | bun | active | write before: fold-usage | 63.4 / 64.4 / 64.4 | 100.3 / 114.3 / 114.3 | 137.6 / 144.9 / 144.9 | 51.1 | 44.8 | 62 |
| claude | bun | active | write before: guard-tool-call | 85.3 / 88.8 / 88.8 | 95.6 / 218.5 / 218.5 | 169.9 / 182.1 / 182.1 | 53 | 45.2 | 65.1 |
| claude | bun | active | write after: write-audit-log | 56.4 / 57.7 / 57.7 | 80.8 / 92.8 / 92.8 | 127.1 / 130.3 / 130.3 | 47.6 | 39.3 | 61.1 |
| claude | bun | active | write after: run-sensors | 60.9 / 62.2 / 62.2 | 107.3 / 135.1 / 135.1 | 130.4 / 137.5 / 137.5 | 48.5 | 39.8 | 60.8 |
| claude | bun | active | write after: fold-usage | 57.9 / 58.5 / 58.5 | 101.2 / 232.8 / 232.8 | 131.2 / 137.5 / 137.5 | 51.5 | 43.6 | 61.2 |
| claude | bun | active | read before: fold-usage | 63.4 / 64.9 / 64.9 | 119.1 / 151.7 / 151.7 | 135.8 / 151.6 / 151.6 | 52.2 | 44.2 | 61.8 |
| claude | bun | active | read before: guard-tool-call | 59.8 / 60.5 / 60.5 | 74 / 99.1 / 99.1 | 140.2 / 146 / 146 | 48 | 40.9 | 61.7 |
| claude | bun | active | read after: fold-usage | 58.3 / 59 / 59 | 89.4 / 95.2 / 95.2 | 131.2 / 138.3 / 138.3 | 51.2 | 43 | 61.2 |
| claude | bun | active | prompt: record-human-turn | 523.4 / 524.3 / 524.3 | 1319.2 / 1520.6 / 1520.6 | 711.4 / 716.7 / 716.7 | 34.4 | 42.4 | 60.6 |
| claude | bun | active | stop: continue-workflow | 286.3 / 303.4 / 303.4 | 470.3 / 613.9 / 613.9 | 516.9 / 580.9 / 580.9 | 52.8 | 83.8 | 63.9 |
| claude | bun | active | session start: session-start | 113.1 / 114.7 / 114.7 | 272.1 / 642.9 / 642.9 | 194.6 / 280.8 / 280.8 | 62.7 | 55.4 | 67.8 |
| claude | bun | idle | shell before: fold-usage | 61.7 / 63.1 / 63.1 | 174.6 / 225.6 / 225.6 | 132.8 / 137.1 / 137.1 | 53.1 | 44 | 61.3 |
| claude | bun | idle | shell before: guard-tool-call | 83.4 / 85.5 / 85.5 | 97.5 / 222.9 / 222.9 | 160 / 185.3 / 185.3 | 52 | 44.6 | 63.4 |
| claude | bun | idle | shell after: rebuild-stage-graph | 54.3 / 54.8 / 54.8 | 106.5 / 152.2 / 152.2 | 124.6 / 132.9 / 132.9 | 46 | 38.1 | 61 |
| claude | bun | idle | shell after: fold-usage | 56.4 / 57.4 / 57.4 | 87.3 / 167.9 / 167.9 | 129.9 / 134.6 / 134.6 | 50 | 42.6 | 61.4 |
| claude | bun | idle | write before: fold-usage | 62.5 / 62.8 / 62.8 | 127.6 / 252.7 / 252.7 | 135 / 155.4 / 155.4 | 51.2 | 43.5 | 61.4 |
| claude | bun | idle | write before: guard-tool-call | 81 / 81.7 / 81.7 | 223 / 344 / 344 | 166.4 / 183 / 183 | 51.8 | 43.6 | 63 |
| claude | bun | idle | write after: write-audit-log | 56.1 / 57.6 / 57.6 | 90.7 / 140.3 / 140.3 | 133.3 / 151.5 / 151.5 | 47.5 | 39.2 | 60.6 |
| claude | bun | idle | write after: run-sensors | 58.5 / 59.7 / 59.7 | 91.4 / 142.7 / 142.7 | 129.8 / 137.6 / 137.6 | 46.4 | 39.9 | 61.3 |
| claude | bun | idle | write after: fold-usage | 56 / 57.3 / 57.3 | 109.5 / 278.2 / 278.2 | 147.8 / 166.5 / 166.5 | 50.1 | 42.3 | 61.7 |
| claude | bun | idle | read before: fold-usage | 62.4 / 63.4 / 63.4 | 129 / 908.1 / 908.1 | 154 / 169 / 169 | 51.2 | 43.1 | 61.2 |
| claude | bun | idle | read before: guard-tool-call | 59.7 / 61.7 / 61.7 | 116.3 / 157.1 / 157.1 | 154.2 / 175.6 / 175.6 | 47.7 | 40 | 61.7 |
| claude | bun | idle | read after: fold-usage | 56.5 / 58.3 / 58.3 | 91.5 / 150.5 / 150.5 | 146.7 / 217.4 / 217.4 | 50.5 | 41.5 | 61.2 |
| claude | bun | idle | prompt: record-human-turn | 87.3 / 88 / 88 | 104.8 / 156.6 / 156.6 | 236.9 / 252.4 / 252.4 | 34.7 | 40.4 | 60.6 |
| claude | bun | idle | stop: continue-workflow | 70.2 / 71.2 / 71.2 | 115.9 / 191 / 191 | 138.8 / 172.4 / 172.4 | 49.1 | 42.5 | 61.6 |
| claude | bun | idle | session start: session-start | 108.7 / 111.2 / 111.2 | 214.5 / 265.9 / 265.9 | 191.4 / 204 / 204 | 61.6 | 54.1 | 66.4 |
| claude | native | active | shell before: fold-usage | 163.4 / 218.4 / 218.4 | 293.8 / 974.6 / 974.6 | 221.5 / 347.8 / 347.8 | 63.9 | 72.8 | 80.5 |
| claude | native | active | shell before: guard-tool-call | 188 / 214.8 / 214.8 | 316.7 / 566.1 / 566.1 | 262 / 435 / 435 | 65.4 | 68.4 | 73.4 |
| claude | native | active | shell after: rebuild-stage-graph | 166.9 / 169.2 / 169.2 | 261.5 / 368.4 / 368.4 | 220.2 / 231.2 / 231.2 | 62.2 | 56.3 | 68 |
| claude | native | active | shell after: fold-usage | 157.1 / 160.3 / 160.3 | 270.2 / 317.7 / 317.7 | 221.5 / 231.4 / 231.4 | 63.4 | 55.6 | 65.8 |
| claude | native | active | write before: fold-usage | 162.9 / 164.4 / 164.4 | 263.7 / 337.5 / 337.5 | 219.3 / 230 / 230 | 64 | 57.3 | 66.5 |
| claude | native | active | write before: guard-tool-call | 186.1 / 188 / 188 | 270.2 / 333.3 / 333.3 | 266.7 / 314 / 314 | 65.3 | 60.3 | 72.4 |
| claude | native | active | write after: write-audit-log | 156.7 / 157.9 / 157.9 | 212.5 / 277.1 / 277.1 | 214.3 / 222.7 / 222.7 | 62.3 | 54.5 | 65.8 |
| claude | native | active | write after: run-sensors | 162.2 / 167.8 / 167.8 | 235.9 / 288.3 / 288.3 | 219 / 257.1 / 257.1 | 61.9 | 56.1 | 67.4 |
| claude | native | active | write after: fold-usage | 156.5 / 158.9 / 158.9 | 255.8 / 333 / 333 | 215.4 / 221.7 / 221.7 | 62.8 | 55.6 | 65.8 |
| claude | native | active | read before: fold-usage | 162.7 / 163.8 / 163.8 | 262.1 / 298.5 / 298.5 | 218.7 / 227.8 / 227.8 | 64.5 | 57 | 66.9 |
| claude | native | active | read before: guard-tool-call | 159.2 / 162.1 / 162.1 | 231.3 / 278.1 / 278.1 | 222.4 / 228.6 / 228.6 | 61.4 | 55.6 | 67.3 |
| claude | native | active | read after: fold-usage | 157.4 / 161.2 / 161.2 | 260.6 / 297.2 / 297.2 | 218.7 / 236.7 / 236.7 | 63.4 | 55.5 | 65.8 |
| claude | native | active | prompt: record-human-turn | 721.5 / 724.1 / 724.1 | 2305.1 / 2896.9 / 2896.9 | 2273.3 / 3895.8 / 3895.8 | 53.6 | 56.9 | 54.5 |
| claude | native | active | stop: continue-workflow | 403.2 / 413.5 / 413.5 | 607.2 / 746.4 / 746.4 | 1839.6 / 2938.9 / 2938.9 | 67.4 | 85.2 | 69.5 |
| claude | native | active | session start: session-start | 219.8 / 280.9 / 280.9 | 313.3 / 476.7 / 476.7 | 347.7 / 1329.7 / 1329.7 | 75.2 | 85 | 86.4 |
| copilot | bun | active | shell before: guard-tool-call | 83.3 / 84.3 / 84.3 | 98.5 / 112.4 / 112.4 | 161.6 / 166.4 / 166.4 | 47.4 | 44.2 | 54.5 |
| copilot | bun | active | shell after: post-tool | 105.6 / 107.2 / 107.2 | 136.3 / 160.2 / 160.2 | 201.9 / 211.1 / 211.1 | 39.8 | 36.8 | 48.1 |
| copilot | bun | active | write before: guard-tool-call | 80.3 / 82.9 / 82.9 | 102.7 / 129.7 / 129.7 | 163.4 / 176.5 / 176.5 | 49.9 | 44.7 | 56.2 |
| copilot | bun | active | write after: post-tool | 97.8 / 99.2 / 99.2 | 128.3 / 191.3 / 191.3 | 189.9 / 197.4 / 197.4 | 41.6 | 35.4 | 48.3 |
| copilot | bun | active | read before: guard-tool-call | 54.1 / 55.4 / 55.4 | 73.8 / 94.6 / 94.6 | 106.9 / 110.5 / 110.5 | 40.3 | 37.3 | 49.3 |
| copilot | bun | active | read after: post-tool | 48.4 / 49.7 / 49.7 | 52 / 65.1 / 65.1 | 93.8 / 98.9 / 98.9 | 40.2 | 35.1 | 48.4 |
| copilot | bun | active | prompt: record-human-turn | 553.2 / 555.2 / 555.2 | 1340.3 / 1525.5 / 1525.5 | 780.8 / 794.7 / 794.7 | 39.8 | 43.6 | 48.5 |
| copilot | bun | active | stop: continue-workflow | 116.7 / 118.8 / 118.8 | 146.5 / 189.3 / 189.3 | 293 / 312.5 / 312.5 | 39.6 | 40.9 | 48.3 |
| copilot | bun | active | session start: session-start | 154.9 / 156.4 / 156.4 | 215.5 / 275.4 / 275.4 | 333.8 / 354.4 / 354.4 | 40 | 52.7 | 48.4 |
| copilot | bun | idle | shell before: guard-tool-call | 79.1 / 80.3 / 80.3 | 102.2 / 115.6 / 115.6 | 152.4 / 161.8 / 161.8 | 44.5 | 41.6 | 55.7 |
| copilot | bun | idle | shell after: post-tool | 94.1 / 94.9 / 94.9 | 103.4 / 123.9 / 123.9 | 183.3 / 187.5 / 187.5 | 39.7 | 35.3 | 50.6 |
| copilot | bun | idle | write before: guard-tool-call | 74.5 / 75.6 / 75.6 | 92.7 / 129.5 / 129.5 | 143.8 / 158.4 / 158.4 | 46.5 | 41 | 55.6 |
| copilot | bun | idle | write after: post-tool | 95.3 / 96.8 / 96.8 | 149.4 / 194.1 / 194.1 | 189.4 / 196.9 / 196.9 | 40.2 | 36.7 | 50.2 |
| copilot | bun | idle | read before: guard-tool-call | 53.6 / 54.9 / 54.9 | 100.3 / 179.3 / 179.3 | 106.5 / 112.4 / 112.4 | 40.2 | 37.8 | 50.7 |
| copilot | bun | idle | read after: post-tool | 49.1 / 51.8 / 51.8 | 73.3 / 91.8 / 91.8 | 94.6 / 100.3 / 100.3 | 40 | 36.2 | 50.4 |
| copilot | bun | idle | prompt: record-human-turn | 111.9 / 114.1 / 114.1 | 154.6 / 228.7 / 228.7 | 232.3 / 245.2 / 245.2 | 40.6 | 40.5 | 50.8 |
| copilot | bun | idle | stop: continue-workflow | 108.6 / 109.8 / 109.8 | 149.6 / 213.9 / 213.9 | 204.8 / 210.5 / 210.5 | 40.2 | 37.5 | 50.1 |
| copilot | bun | idle | session start: session-start | 150.4 / 154.4 / 154.4 | 211 / 233.6 / 233.6 | 322.7 / 328 / 328 | 41.7 | 50.9 | 50.8 |
| copilot | native | active | shell before: guard-tool-call | 190 / 276.5 / 276.5 | 241 / 754.3 / 754.3 | 336.3 / 751.5 / 751.5 | 64.2 | 81.4 | 81.7 |
| copilot | native | active | shell after: post-tool | 324.3 / 327.8 / 327.8 | 395.4 / 509.3 / 509.3 | 567.8 / 1013.4 / 1013.4 | 60.2 | 56.3 | 67.1 |
| copilot | native | active | write before: guard-tool-call | 188.5 / 191.9 / 191.9 | 264 / 602.8 / 602.8 | 361.9 / 437.2 / 437.2 | 65.2 | 61.8 | 73 |
| copilot | native | active | write after: post-tool | 315.7 / 318.4 / 318.4 | 364.4 / 547.9 / 547.9 | 561.2 / 850.5 / 850.5 | 59.9 | 56.2 | 67.3 |
| copilot | native | active | read before: guard-tool-call | 164.5 / 167.3 / 167.3 | 201.1 / 256.4 / 256.4 | 292.1 / 299 / 299 | 60.4 | 56.8 | 67.5 |
| copilot | native | active | read after: post-tool | 159.6 / 161.4 / 161.4 | 187.2 / 263.7 / 263.7 | 275.5 / 292.8 / 292.8 | 60.5 | 56 | 66.7 |
| copilot | native | active | prompt: record-human-turn | 763.5 / 768.5 / 768.5 | 1521.8 / 1790.3 / 1790.3 | 1093.8 / 1122.3 / 1122.3 | 59.6 | 58.1 | 67.2 |
| copilot | native | active | stop: continue-workflow | 335.1 / 346.6 / 346.6 | 441 / 518 / 518 | 632 / 667.6 / 667.6 | 59.6 | 59.5 | 67 |
| copilot | native | active | session start: session-start | 378.1 / 436.9 / 436.9 | 573.8 / 905.2 / 905.2 | 684.8 / 1242.6 / 1242.6 | 60.2 | 82.5 | 67.4 |
| kiro | bun | active | shell before: state-transition-guard | 155.3 / 157.1 / 157.1 | 220.5 / 311.9 / 311.9 | 175 / 181.5 / 181.5 | 48.7 | 41.4 | 58.6 |
| kiro | bun | active | shell before: guard-tool-call | 90.5 / 93.1 / 93.1 | 113.9 / 147.7 / 147.7 | 112.7 / 118.6 / 118.6 | 48.3 | 42.8 | 58.4 |
| kiro | bun | active | shell before: review-freeze | 155.4 / 159.2 / 159.2 | 197.6 / 234.7 / 234.7 | 168.2 / 179.6 / 179.6 | 48.5 | 41.4 | 58.6 |
| kiro | bun | active | shell before: plan-approval-guard | 186.4 / 189.1 / 189.1 | 216.3 / 251.7 / 251.7 | 198.5 / 215.9 / 215.9 | 49 | 41.8 | 58.7 |
| kiro | bun | active | shell after: rebuild-stage-graph | 167.3 / 170.7 / 170.7 | 193.1 / 224.7 / 224.7 | 181.5 / 265.8 / 265.8 | 48.1 | 41.4 | 58.7 |
| kiro | bun | active | write before: review-freeze | 156.7 / 160.8 / 160.8 | 163.3 / 214.7 / 214.7 | 176.3 / 186.6 / 186.6 | 48.6 | 42.1 | 58.8 |
| kiro | bun | active | write before: plan-approval-guard | 185 / 188.3 / 188.3 | 197.2 / 254.1 / 254.1 | 206.6 / 214.2 / 214.2 | 48.4 | 41.7 | 58.6 |
| kiro | bun | active | write after: audit-and-sensors | 227.5 / 230.6 / 230.6 | 244.5 / 302.5 / 302.5 | 242.8 / 252.4 / 252.4 | 48.4 | 41.8 | 58.5 |
| kiro | bun | active | prompt: verb-intercept | 620.4 / 624.1 / 624.1 | 1407.7 / 1615.4 / 1615.4 | 684.5 / 760.4 / 760.4 | 49.1 | 43 | 58.6 |
| kiro | bun | active | stop: continue-workflow | 183.6 / 186.8 / 186.8 | 177.4 / 284 / 284 | 230.2 / 247.1 / 247.1 | 48 | 41.6 | 59.2 |
| kiro | bun | active | session start: session-start | 236.2 / 242 / 242 | 265 / 352.6 / 352.6 | 254.9 / 294.7 / 294.7 | 47.8 | 52.7 | 58.8 |
| kiro | bun | idle | shell before: state-transition-guard | 155.7 / 158.7 / 158.7 | 150.4 / 195.1 / 195.1 | 160.5 / 167.9 / 167.9 | 48 | 40.5 | 60.9 |
| kiro | bun | idle | shell before: guard-tool-call | 90.2 / 95.5 / 95.5 | 100.4 / 127.6 / 127.6 | 103.8 / 106.7 / 106.7 | 47.8 | 41.1 | 61 |
| kiro | bun | idle | shell before: review-freeze | 155.1 / 158.6 / 158.6 | 148.2 / 200.9 / 200.9 | 163.1 / 170.9 / 170.9 | 48.7 | 41.7 | 61.2 |
| kiro | bun | idle | shell before: plan-approval-guard | 180.1 / 183.1 / 183.1 | 236.8 / 373.9 / 373.9 | 182 / 187.2 / 187.2 | 48.6 | 41.3 | 61 |
| kiro | bun | idle | shell after: rebuild-stage-graph | 151.2 / 154.8 / 154.8 | 161.5 / 288.1 / 288.1 | 161.3 / 166.4 / 166.4 | 48.6 | 41.6 | 60.9 |
| kiro | bun | idle | write before: review-freeze | 154.6 / 184 / 184 | 131.1 / 187.3 / 187.3 | 162.4 / 168 / 168 | 47.5 | 41.6 | 61.3 |
| kiro | bun | idle | write before: plan-approval-guard | 178.2 / 181.2 / 181.2 | 146.1 / 201.6 / 201.6 | 180.1 / 185.5 / 185.5 | 48.5 | 41.9 | 61.5 |
| kiro | bun | idle | write after: audit-and-sensors | 223 / 228.7 / 228.7 | 203.4 / 275.6 / 275.6 | 221 / 240 / 240 | 48.3 | 41.9 | 61 |
| kiro | bun | idle | prompt: verb-intercept | 177.9 / 182.8 / 182.8 | 139.1 / 201.6 / 201.6 | 184 / 192 / 192 | 49.4 | 42.8 | 61.6 |
| kiro | bun | idle | stop: continue-workflow | 171.2 / 176.4 / 176.4 | 145.1 / 175.6 / 175.6 | 176.6 / 181.6 / 181.6 | 49.2 | 41.7 | 60.6 |
| kiro | bun | idle | session start: session-start | 227.8 / 241.1 / 241.1 | 234.6 / 325.5 / 325.5 | 237.2 / 241.9 / 241.9 | 48.2 | 50.3 | 61.1 |
| kiro | native | active | shell before: state-transition-guard | 431.2 / 556.4 / 556.4 | 434.2 / 942.6 / 942.6 | 347.3 / 645.7 / 645.7 | 60.9 | 74.3 | 80 |
| kiro | native | active | shell before: guard-tool-call | 220.5 / 226.4 / 226.4 | 219.3 / 245.7 / 245.7 | 182.6 / 206.2 / 206.2 | 60.4 | 56.9 | 69.1 |
| kiro | native | active | shell before: review-freeze | 422.6 / 430.5 / 430.5 | 406.4 / 478.9 / 478.9 | 344.5 / 361.3 / 361.3 | 60.8 | 55.7 | 69 |
| kiro | native | active | shell before: plan-approval-guard | 451.9 / 473.7 / 473.7 | 391.7 / 802.8 / 802.8 | 374.2 / 393.8 / 393.8 | 60.3 | 59.6 | 70.4 |
| kiro | native | active | shell after: rebuild-stage-graph | 438.8 / 449.2 / 449.2 | 466.7 / 837.3 / 837.3 | 362 / 367.6 / 367.6 | 61 | 56.3 | 70.4 |
| kiro | native | active | write before: review-freeze | 429 / 454 / 454 | 475 / 526.9 / 526.9 | 354.2 / 367.9 / 367.9 | 61.2 | 57.1 | 70.4 |
| kiro | native | active | write before: plan-approval-guard | 455.7 / 472.2 / 472.2 | 488.8 / 714.2 / 714.2 | 388.5 / 420.3 / 420.3 | 61 | 59.6 | 70.5 |
| kiro | native | active | write after: audit-and-sensors | 634.7 / 648.9 / 648.9 | 711.4 / 796.9 / 796.9 | 520.4 / 569.7 / 569.7 | 61.2 | 56.2 | 70.5 |
| kiro | native | active | prompt: verb-intercept | 878.8 / 886.1 / 886.1 | 2350.8 / 2701.9 / 2701.9 | 845.7 / 861.8 / 861.8 | 61.3 | 57.7 | 70.8 |
| kiro | native | active | stop: continue-workflow | 453.4 / 466.9 / 466.9 | 461.2 / 575.1 / 575.1 | 417.7 / 499.2 / 499.2 | 61.1 | 58.8 | 70.4 |
| kiro | native | active | session start: session-start | 506.7 / 580.6 / 580.6 | 618.3 / 802.4 / 802.4 | 450.3 / 546.3 / 546.3 | 60.9 | 83.2 | 70.5 |
| kiro-ide | bun | active | shell before: guard-tool-call | 335.2 / 813 / 813 | 384.2 / 617.7 / 617.7 | 497.6 / 778.7 / 778.7 | 49.2 | 46.5 | 59.3 |
| kiro-ide | bun | active | write before: guard-tool-call | 328.2 / 330.4 / 330.4 | 277.3 / 322.8 / 322.8 | 515.6 / 533.5 / 533.5 | 49.3 | 43.3 | 59 |
| kiro-ide | bun | active | prompt: person-message | 629.7 / 632.7 / 632.7 | 1422.3 / 1583 / 1583 | 845.5 / 1036.3 / 1036.3 | 49.6 | 43.1 | 59.3 |
| kiro-ide | bun | active | stop: continue-workflow | 187.7 / 190.4 / 190.4 | 165.2 / 205.7 / 205.7 | 358.8 / 400.7 / 400.7 | 48.5 | 42 | 58.8 |
| kiro-ide | bun | active | session start: session-start | 244.6 / 274.3 / 274.3 | 194.8 / 250.9 / 250.9 | 412.5 / 437.3 / 437.3 | 49.1 | 53.4 | 59.8 |
| kiro-ide | bun | active | front gate off (AIDLC_HOOK_DEBUG): after-shell | 299.5 / 310.8 / 310.8 | 219.3 / 260.3 / 260.3 | 445.1 / 460.5 / 460.5 | 48.1 | 46.4 | 59.6 |
| kiro-ide | bun | active | front gate .noop skip: after-shell | 33.8 / 35.5 / 35.5 | 28.6 / 38 / 38 | 157.3 / 170.1 / 170.1 | 33.1 | 26.4 | 58.1 |
| kiro-ide | bun | idle | shell before: guard-tool-call | 324 / 415.2 / 415.2 | 259.3 / 290.8 / 290.8 | 476.1 / 489.2 / 489.2 | 49.4 | 43 | 59.5 |
| kiro-ide | bun | idle | write before: guard-tool-call | 316.4 / 318.2 / 318.2 | 250.6 / 311.3 / 311.3 | 484.5 / 500 / 500 | 48.4 | 42.9 | 59.6 |
| kiro-ide | bun | idle | prompt: person-message | 189.9 / 191.8 / 191.8 | 143.7 / 211.4 / 211.4 | 318.8 / 337.4 / 337.4 | 49 | 42.4 | 59.7 |
| kiro-ide | bun | idle | stop: continue-workflow | 179.3 / 180.9 / 180.9 | 149.1 / 192.6 / 192.6 | 280.5 / 304.9 / 304.9 | 49.2 | 43.2 | 60.1 |
| kiro-ide | bun | idle | session start: session-start | 237.8 / 243.7 / 243.7 | 184 / 211.8 / 211.8 | 396.8 / 415.9 / 415.9 | 48.2 | 50.5 | 60.1 |
| kiro-ide | native | active | shell before: guard-tool-call | 907.4 / 1687 / 1687 | 715.9 / 1836.6 / 1836.6 | 1116.1 / 2414.4 / 2414.4 | 68 | 77.7 | 82.6 |
| kiro-ide | native | active | write before: guard-tool-call | 897.7 / 907.2 / 907.2 | 814.1 / 1056.1 / 1056.1 | 1133.7 / 1178 / 1178 | 67.9 | 59.1 | 68 |
| kiro-ide | native | active | prompt: person-message | 902 / 907.6 / 907.6 | 1605.8 / 1740.8 / 1740.8 | 1155.6 / 1685.2 / 1685.2 | 68.1 | 58.3 | 71.9 |
| kiro-ide | native | active | stop: continue-workflow | 473.1 / 479.1 / 479.1 | 336.2 / 409.8 / 409.8 | 660 / 1037.8 / 1037.8 | 67.5 | 58.2 | 68.5 |
| kiro-ide | native | active | session start: session-start | 536.5 / 544.6 / 544.6 | 403.9 / 495.4 / 495.4 | 711.5 / 728.4 / 728.4 | 67.1 | 68.2 | 67.8 |

## Hook time per moment

Sum of the p50 of every command the host has registered for that moment.

| Host | Channel | Workflow | Moment | Commands | Bun processes | Linux ms | macOS ms | Windows ms |
|---|---|---|---|---:|---:|---:|---:|---:|
| claude | bun | active | shell before | 2 | 2 | 151.5 | 203.2 | 299.9 |
| claude | bun | active | shell after | 2 | 2 | 124.2 | 193.1 | 262.1 |
| claude | bun | active | write before | 2 | 2 | 148.7 | 195.9 | 307.5 |
| claude | bun | active | write after | 3 | 3 | 175.2 | 289.3 | 388.7 |
| claude | bun | active | read before | 2 | 2 | 123.2 | 193.1 | 276 |
| claude | bun | active | read after | 1 | 1 | 58.3 | 89.4 | 131.2 |
| claude | bun | active | prompt | 1 | 2 | 523.4 | 1319.2 | 711.4 |
| claude | bun | active | stop | 1 | 2 | 286.3 | 470.3 | 516.9 |
| claude | bun | active | session start | 1 | 1 | 113.1 | 272.1 | 194.6 |
| claude | bun | idle | shell before | 2 | 2 | 145.1 | 272.1 | 292.8 |
| claude | bun | idle | shell after | 2 | 2 | 110.7 | 193.8 | 254.5 |
| claude | bun | idle | write before | 2 | 2 | 143.5 | 350.6 | 301.4 |
| claude | bun | idle | write after | 3 | 3 | 170.6 | 291.6 | 410.9 |
| claude | bun | idle | read before | 2 | 2 | 122.1 | 245.3 | 308.2 |
| claude | bun | idle | read after | 1 | 1 | 56.5 | 91.5 | 146.7 |
| claude | bun | idle | prompt | 1 | 2 | 87.3 | 104.8 | 236.9 |
| claude | bun | idle | stop | 1 | 1 | 70.2 | 115.9 | 138.8 |
| claude | bun | idle | session start | 1 | 1 | 108.7 | 214.5 | 191.4 |
| claude | native | active | shell before | 2 |  | 351.4 | 610.5 | 483.5 |
| claude | native | active | shell after | 2 |  | 324 | 531.7 | 441.7 |
| claude | native | active | write before | 2 |  | 349 | 533.9 | 486 |
| claude | native | active | write after | 3 |  | 475.4 | 704.2 | 648.7 |
| claude | native | active | read before | 2 |  | 321.9 | 493.4 | 441.1 |
| claude | native | active | read after | 1 |  | 157.4 | 260.6 | 218.7 |
| claude | native | active | prompt | 1 |  | 721.5 | 2305.1 | 2273.3 |
| claude | native | active | stop | 1 |  | 403.2 | 607.2 | 1839.6 |
| claude | native | active | session start | 1 |  | 219.8 | 313.3 | 347.7 |
| copilot | bun | active | shell before | 1 | 1 | 83.3 | 98.5 | 161.6 |
| copilot | bun | active | shell after | 1 | 2 | 105.6 | 136.3 | 201.9 |
| copilot | bun | active | write before | 1 | 1 | 80.3 | 102.7 | 163.4 |
| copilot | bun | active | write after | 1 | 2 | 97.8 | 128.3 | 189.9 |
| copilot | bun | active | read before | 1 | 1 | 54.1 | 73.8 | 106.9 |
| copilot | bun | active | read after | 1 | 1 | 48.4 | 52 | 93.8 |
| copilot | bun | active | prompt | 1 | 2 | 553.2 | 1340.3 | 780.8 |
| copilot | bun | active | stop | 1 | 2 | 116.7 | 146.5 | 293 |
| copilot | bun | active | session start | 1 | 2 | 154.9 | 215.5 | 333.8 |
| copilot | bun | idle | shell before | 1 | 1 | 79.1 | 102.2 | 152.4 |
| copilot | bun | idle | shell after | 1 | 2 | 94.1 | 103.4 | 183.3 |
| copilot | bun | idle | write before | 1 | 1 | 74.5 | 92.7 | 143.8 |
| copilot | bun | idle | write after | 1 | 2 | 95.3 | 149.4 | 189.4 |
| copilot | bun | idle | read before | 1 | 1 | 53.6 | 100.3 | 106.5 |
| copilot | bun | idle | read after | 1 | 1 | 49.1 | 73.3 | 94.6 |
| copilot | bun | idle | prompt | 1 | 2 | 111.9 | 154.6 | 232.3 |
| copilot | bun | idle | stop | 1 | 2 | 108.6 | 149.6 | 204.8 |
| copilot | bun | idle | session start | 1 | 2 | 150.4 | 211 | 322.7 |
| copilot | native | active | shell before | 1 |  | 190 | 241 | 336.3 |
| copilot | native | active | shell after | 1 |  | 324.3 | 395.4 | 567.8 |
| copilot | native | active | write before | 1 |  | 188.5 | 264 | 361.9 |
| copilot | native | active | write after | 1 |  | 315.7 | 364.4 | 561.2 |
| copilot | native | active | read before | 1 |  | 164.5 | 201.1 | 292.1 |
| copilot | native | active | read after | 1 |  | 159.6 | 187.2 | 275.5 |
| copilot | native | active | prompt | 1 |  | 763.5 | 1521.8 | 1093.8 |
| copilot | native | active | stop | 1 |  | 335.1 | 441 | 632 |
| copilot | native | active | session start | 1 |  | 378.1 | 573.8 | 684.8 |
| kiro | bun | active | shell before | 4 | 7 | 587.6 | 748.3 | 654.4 |
| kiro | bun | active | shell after | 1 | 2 | 167.3 | 193.1 | 181.5 |
| kiro | bun | active | write before | 2 | 4 | 341.7 | 360.5 | 382.9 |
| kiro | bun | active | write after | 1 | 3 | 227.5 | 244.5 | 242.8 |
| kiro | bun | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro | bun | active | prompt | 1 | 2 | 620.4 | 1407.7 | 684.5 |
| kiro | bun | active | stop | 1 | 2 | 183.6 | 177.4 | 230.2 |
| kiro | bun | active | session start | 1 | 2 | 236.2 | 265 | 254.9 |
| kiro | bun | idle | shell before | 4 | 7 | 581.1 | 635.8 | 609.4 |
| kiro | bun | idle | shell after | 1 | 2 | 151.2 | 161.5 | 161.3 |
| kiro | bun | idle | write before | 2 | 4 | 332.8 | 277.2 | 342.5 |
| kiro | bun | idle | write after | 1 | 3 | 223 | 203.4 | 221 |
| kiro | bun | idle | read before | 0 | 0 | 0 | 0 | 0 |
| kiro | bun | idle | prompt | 1 | 2 | 177.9 | 139.1 | 184 |
| kiro | bun | idle | stop | 1 | 2 | 171.2 | 145.1 | 176.6 |
| kiro | bun | idle | session start | 1 | 2 | 227.8 | 234.6 | 237.2 |
| kiro | native | active | shell before | 4 |  | 1526.2 | 1451.6 | 1248.6 |
| kiro | native | active | shell after | 1 |  | 438.8 | 466.7 | 362 |
| kiro | native | active | write before | 2 |  | 884.7 | 963.8 | 742.7 |
| kiro | native | active | write after | 1 |  | 634.7 | 711.4 | 520.4 |
| kiro | native | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro | native | active | prompt | 1 |  | 878.8 | 2350.8 | 845.7 |
| kiro | native | active | stop | 1 |  | 453.4 | 461.2 | 417.7 |
| kiro | native | active | session start | 1 |  | 506.7 | 618.3 | 450.3 |
| kiro-ide | bun | active | shell before | 1 | 6 | 335.2 | 384.2 | 497.6 |
| kiro-ide | bun | active | shell after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | active | write before | 1 | 4 | 328.2 | 277.3 | 515.6 |
| kiro-ide | bun | active | write after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | active | prompt | 1 | 2 | 629.7 | 1422.3 | 845.5 |
| kiro-ide | bun | active | stop | 1 | 2 | 187.7 | 165.2 | 358.8 |
| kiro-ide | bun | active | session start | 1 | 2 | 244.6 | 194.8 | 412.5 |
| kiro-ide | bun | idle | shell before | 1 | 4 | 324 | 259.3 | 476.1 |
| kiro-ide | bun | idle | shell after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | idle | write before | 1 | 4 | 316.4 | 250.6 | 484.5 |
| kiro-ide | bun | idle | write after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | idle | read before | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | bun | idle | prompt | 1 | 3 | 189.9 | 143.7 | 318.8 |
| kiro-ide | bun | idle | stop | 1 | 2 | 179.3 | 149.1 | 280.5 |
| kiro-ide | bun | idle | session start | 1 | 2 | 237.8 | 184 | 396.8 |
| kiro-ide | native | active | shell before | 1 |  | 907.4 | 715.9 | 1116.1 |
| kiro-ide | native | active | shell after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | native | active | write before | 1 |  | 897.7 | 814.1 | 1133.7 |
| kiro-ide | native | active | write after | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | native | active | read before | 0 | 0 | 0 | 0 | 0 |
| kiro-ide | native | active | prompt | 1 |  | 902 | 1605.8 | 1155.6 |
| kiro-ide | native | active | stop | 1 |  | 473.1 | 336.2 | 660 |
| kiro-ide | native | active | session start | 1 |  | 536.5 | 403.9 | 711.5 |

## Test files

| Job | File | Tests | Seconds |
|---|---|---:|---:|
| tests-budget-macos-latest | t-copilot-directive-budget.test.ts | 38 | 304.68 |
| tests-budget-ubuntu-latest | t-copilot-directive-budget.test.ts | 38 | 141.56 |
| tests-budget-windows-latest | t-copilot-directive-budget.test.ts | 38 | 277.42 |
| tests-guards-a-macos-latest | t-guard-matrix-composed.test.ts | 4 | 285.62 |
| tests-guards-a-macos-latest | t-guard-matrix-no-change.test.ts | 4 | 341.01 |
| tests-guards-a-macos-latest | t-guard-matrix-classic.test.ts | 4 | 730.65 |
| tests-guards-a-macos-latest | t-guard-matrix-hand-edit.test.ts | 10 | 769.83 |
| tests-guards-a-ubuntu-latest | t-guard-matrix-composed.test.ts | 4 | 142.62 |
| tests-guards-a-ubuntu-latest | t-guard-matrix-no-change.test.ts | 4 | 133.77 |
| tests-guards-a-ubuntu-latest | t-guard-matrix-hand-edit.test.ts | 10 | 336.57 |
| tests-guards-a-ubuntu-latest | t-guard-matrix-classic.test.ts | 4 | 354.32 |
| tests-guards-a-windows-latest | t-guard-matrix-composed.test.ts | 4 | 318.51 |
| tests-guards-a-windows-latest | t-guard-matrix-no-change.test.ts | 4 | 305.37 |
| tests-guards-a-windows-latest | t-guard-matrix-hand-edit.test.ts | 10 | 751.83 |
| tests-guards-a-windows-latest | t-guard-matrix-classic.test.ts | 4 | 800.39 |
| tests-guards-b-macos-latest | t-guard-matrix-pull.test.ts | 6 | 351.65 |
| tests-guards-b-macos-latest | t-guard-matrix-revert.test.ts | 6 | 361.29 |
| tests-guards-b-macos-latest | t-guard-matrix-plugin.test.ts | 8 | 547.56 |
| tests-guards-b-macos-latest | t-guard-matrix-unclaimed-edit.test.ts | 4 | 306.60 |
| tests-guards-b-ubuntu-latest | t-guard-matrix-pull.test.ts | 6 | 186.69 |
| tests-guards-b-ubuntu-latest | t-guard-matrix-revert.test.ts | 6 | 194.01 |
| tests-guards-b-ubuntu-latest | t-guard-matrix-plugin.test.ts | 8 | 260.41 |
| tests-guards-b-ubuntu-latest | t-guard-matrix-unclaimed-edit.test.ts | 4 | 116.50 |
| tests-guards-b-windows-latest | t-guard-matrix-pull.test.ts | 6 | 352.12 |
| tests-guards-b-windows-latest | t-guard-matrix-revert.test.ts | 6 | 371.51 |
| tests-guards-b-windows-latest | t-guard-matrix-plugin.test.ts | 8 | 505.12 |
| tests-guards-b-windows-latest | t-guard-matrix-unclaimed-edit.test.ts | 4 | 242.78 |
| tests-hosts-macos-latest | t-scope-host-copilot.test.ts | 1 | 228.58 |
| tests-hosts-macos-latest | t-scope-host-kiro-ide.test.ts | 1 | 265.27 |
| tests-hosts-macos-latest | t-scope-host-kiro.test.ts | 1 | 298.45 |
| tests-hosts-ubuntu-latest | t-scope-host-copilot.test.ts | 1 | 147.76 |
| tests-hosts-ubuntu-latest | t-scope-host-kiro-ide.test.ts | 1 | 178.89 |
| tests-hosts-ubuntu-latest | t-scope-host-kiro.test.ts | 1 | 200.56 |
| tests-hosts-windows-latest | t-scope-host-copilot.test.ts | 1 | 345.54 |
| tests-hosts-windows-latest | t-scope-host-kiro-ide.test.ts | 1 | 436.21 |
| tests-hosts-windows-latest | t-scope-host-kiro.test.ts | 1 | 490.02 |
| tests-scopes-macos-latest | t-scope-run-poc.test.ts | 1 | 76.98 |
| tests-scopes-macos-latest | t-scope-run-express.test.ts | 1 | 77.69 |
| tests-scopes-macos-latest | t-scope-run-bugfix.test.ts | 1 | 99.27 |
| tests-scopes-ubuntu-latest | t-scope-run-express.test.ts | 1 | 43.27 |
| tests-scopes-ubuntu-latest | t-scope-run-poc.test.ts | 1 | 46.65 |
| tests-scopes-ubuntu-latest | t-scope-run-bugfix.test.ts | 1 | 56.79 |
| tests-scopes-windows-latest | t-scope-run-express.test.ts | 1 | 82.76 |
| tests-scopes-windows-latest | t-scope-run-poc.test.ts | 1 | 87.89 |
| tests-scopes-windows-latest | t-scope-run-bugfix.test.ts | 1 | 103.62 |

## Machines

| Job | CPU | Cores | Memory GB | OS release | Bun | Image |
|---|---|---:|---:|---|---|---|
| bench-binary-macos-latest | Apple M1 (Virtual) | 3 | 7 | darwin 25.6.0 arm64 | 1.4.4 | macos26 20261215.0569.1 |
| bench-binary-ubuntu-latest | AMD EPYC 7763 64-Core Processor | 4 | 16 | linux 7.0.0-1024-azure x64 | 1.4.4 | ubuntu26 20261214.36.1 |
| bench-binary-windows-latest | INTEL(R) XEON(R) PLATINUM 8573C | 4 | 16 | win32 10.0.26100 x64 | 1.4.4 | win25-vs2026 20261213.340.1 |
| bench-cli-claude-macos-latest | Apple M1 (Virtual) | 3 | 7 | darwin 25.6.0 arm64 | 1.4.4 | macos26 20261215.0569.1 |
| bench-cli-claude-ubuntu-latest | Intel(R) Xeon(R) 6975P-C | 4 | 15 | linux 7.0.0-1021-aws x64 | 1.4.4 | ubuntu26 20261214.36.1 |
| bench-cli-claude-windows-latest | AMD EPYC 9V74 80-Core Processor                 | 4 | 16 | win32 10.0.26100 x64 | 1.4.4 | win25-vs2026 20261213.340.1 |
| bench-copilot-macos-latest | Apple M1 (Virtual) | 3 | 7 | darwin 25.6.0 arm64 | 1.4.4 | macos26 20261215.0569.1 |
| bench-copilot-ubuntu-latest | Intel(R) Xeon(R) 6975P-C | 4 | 15 | linux 7.0.0-1021-aws x64 | 1.4.4 | ubuntu26 20261214.36.1 |
| bench-copilot-windows-latest | AMD EPYC 7763 64-Core Processor                 | 4 | 16 | win32 10.0.26100 x64 | 1.4.4 | win25-vs2026 20261213.340.1 |
| bench-kiro-macos-latest | Apple M1 (Virtual) | 3 | 7 | darwin 25.6.0 arm64 | 1.4.4 | macos26 20261215.0569.1 |
| bench-kiro-ubuntu-latest | AMD EPYC 7763 64-Core Processor | 4 | 16 | linux 7.0.0-1024-azure x64 | 1.4.4 | ubuntu26 20261214.36.1 |
| bench-kiro-windows-latest | AMD EPYC 9V45 96-Core Processor                 | 4 | 16 | win32 10.0.26100 x64 | 1.4.4 | win25-vs2026 20261213.340.1 |
| bench-kiro-ide-macos-latest | Apple M1 (Virtual) | 3 | 7 | darwin 25.6.0 arm64 | 1.4.4 | macos26 20261215.0569.1 |
| bench-kiro-ide-ubuntu-latest | INTEL(R) XEON(R) PLATINUM 8573C | 4 | 16 | linux 7.0.0-1024-azure x64 | 1.4.4 | ubuntu26 20261214.36.1 |
| bench-kiro-ide-windows-latest | AMD EPYC 7763 64-Core Processor                 | 4 | 16 | win32 10.0.26100 x64 | 1.4.4 | win25-vs2026 20261213.340.1 |
