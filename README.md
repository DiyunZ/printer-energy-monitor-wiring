# Where the electricity goes in short 3D prints

*Diyun Zheng · University of Illinois Urbana-Champaign · ME 497 independent study, advised by Prof. Mickey Clemon · Fall 2026*

I designed and built an enclosure that puts a DENT ELITEpro XC power logger between the wall and a 120 V desktop 3D printer. With it, I measured how three makerspace printers use electricity on short print jobs, the size of the small brackets and fit-check parts that students often print.

**Key findings**

- **Getting ready to print can cost more than printing.** Startup (heating, homing, bed probing and priming) used 29–67% of job energy and was the largest phase in the first job on every printer.
- **The same file did not use the same energy twice.** Over three identical jobs in a row, job energy fell by 24–44%, and 82–96% of that drop came from startup. Startup used more energy after longer pauses.
- **Whole-job totals can point the wrong way.** A print with support used more printing energy than any flat print, yet less total energy than the first flat job and more than the third. Energy studies of short prints should report each phase and the time since the previous job.

![Energy of each job by phase on the three printers](docs/assets/results/phase-energy.png)

*Energy of each job by phase, in the order the jobs ran. B1 to B3 print the same flat file three times; S1 prints the part flipped, so it needs support. "Pause" is the time since the previous job finished.*

[Project website](https://diyunz.github.io/printer-energy-monitor-wiring/) · [Interactive 3D assembly guide](https://diyunz.github.io/printer-energy-monitor-wiring/#design) · [Build documents](https://diyunz.github.io/printer-energy-monitor-wiring/documents.html)

## Research questions

1. How much energy does each phase of a print use?
2. How consistent is energy use across identical print jobs?
3. How much material and energy waste comes from user choices, and how much is unavoidable?

## Method

![The enclosure in the makerspace, its interior and the measurement chain](docs/assets/results/setup.jpg)

*(a) The enclosure at the Jackson Innovation Studio. (b) Inside, through the clear lid. (c) Measurement chain: the current transformer sits on the printer's line conductor only, so the logger's own power is not counted.*

- **Printers.** One unit each of an UltiMaker S5, a Prusa CORE One+ and a Bambu Lab P2S, all in daily use at the Jackson Innovation Studio, a student makerspace at UIUC. Each printer used its maker's slicer with generic PLA, a 0.4 mm nozzle, 0.2 mm layers and 15% infill.
- **Logging.** Real power once per second, from a DENT ELITEpro XC logger and a 50 A split-core current transformer. All 8,777 seconds inside the 12 jobs were recorded, with no gaps.
- **Test part and sequence.** A small L-shaped PLA block (22 × 14 × 7 mm, about 1 g). Each printer printed it flat three times from one file (B1 to B3), then once flipped so that the slicer added support (S1). All tests ran on 9 December 2026.
- **Phases.** Startup runs from the print command to the first line of the part, deposition from the first line to the last, and finish from the last line to the completion message. The boundaries come from events marked during the tests and checked against steps in the power record.

![The test part lying flat and flipped with support, and the run sequence](docs/assets/results/test-part.png)

*The test part flat (B) and flipped with support (S), and the order of the four jobs on each printer.*

## Results

### 1. Startup is the largest phase of a first job

![Power during the first job on each printer, split into startup, deposition and finish](docs/assets/results/power-traces.png)

*Power during each printer's first job. Pink: startup. Blue: deposition. Hatched: finish.*

Each printer starts in its own way. The S5 heated near 400 W for almost 2 minutes. The CORE One+ heated at 240–300 W for 90 seconds, then held about 85 W for nearly 4 minutes before its first layer. The P2S drew about 900 W for 30 seconds and then ran an 8-minute startup. Across all twelve jobs, startup used 29–67% of job energy, deposition 32–67% and finish at most 7%.

### 2. Identical jobs used less energy as the session went on

![Startup power of the first and third job, and startup energy against the pause before each job](docs/assets/results/startup-vs-pause.png)

*(a) Startup power of the first job (B1) and the third (B3). (b) Startup energy against the pause before the job.*

On every printer, each flat job used less energy than the one before. From B1 to B3, job energy fell by 24–44%, and startup made up 82–96% of the drop. Startup used more energy after longer pauses, which fits a bed that is still warm needing less heat. Deposition, the phase that builds the part, was steady on two printers (coefficient of variation 2–3%) and less so on the P2S (17%), and in the flat jobs its duration was 95–98% of the slicer's prediction.

### 3. Whether support looks costly depends on the comparison

![Deposition energy of the supported job against the flat jobs, and the difference by phase](docs/assets/results/orientation.png)

*(a) Deposition energy of the supported job (S1) and the three flat jobs. (b) S1 minus the mean of the flat jobs, by phase; the triangles mark S1 minus B1 and S1 minus B3.*

Printing the part flat avoided all of the planned support: 0.44–0.68 g, or 30–37% of the material in the supported file. The supported job used 3.1–4.5 Wh more deposition energy than the flat mean, and more than any single flat job. In total, though, it used less energy than B1 and more than B3, because startup energy changed so much from job to job.

### Summary by printer

| | UltiMaker S5 | Prusa CORE One+ | Bambu Lab P2S |
|---|---|---|---|
| Job energy, B1 → B2 → B3 | 47.1 → 38.6 → 35.6 Wh | 23.8 → 18.7 → 15.4 Wh | 36.4 → 28.9 → 20.4 Wh |
| Startup share of the first job | 50% | 61% | 67% |
| Share of the B1 → B3 drop that came from startup | 89% | 96% | 82% |
| Spread of deposition energy, B1–B3 (coefficient of variation) | 3.2% | 2.1% | 17.4% |
| Support avoided by printing flat (slicer plan) | 0.68 g | 0.44 g | 0.45 g |
| Estimated saving from printing three parts in one job | 28% | 29% | 32% |
| Standby power, last two minutes of the record | 11.7 W | 14.0 W | 10.3 W |

## What makerspace users and staff can do

- **Avoid support where the part allows it.** The slicer shows planned support before the job starts. Printing flat avoided 0.44–0.68 g here.
- **Combine parts in one job.** Three parts in one job were estimated to use 28–32% less energy than three separate jobs, because startup and finish are paid only once.
- **Check the file before starting.** A job stopped at the first layer has already paid for its startup: 50–67% of job energy in a first job here.
- **Check whether the slicer profile adds a brim.** The S5 profile added a 0.17 g brim, 15% of the flat file's material.
- **Switch off printers that will sit idle for a long time.** At 10–14 W, a 12-hour night in standby would use about 124–168 Wh, as much as 3.5–8.7 average jobs.

## Measurement quality and limits

- If the logger and current-transformer errors all reached their data-sheet limits in the same direction, job energy would be off by 1.8–2.0%.
- The phase boundaries were tested by moving the marks by up to 10 seconds. The supported job still used more deposition energy than every flat job.
- One unit of each model was tested in one session. The supported job ran once and always last, so its orientation is mixed with run order. Bed and nozzle temperatures were not logged, and material amounts are slicer plans, not weights.

The logger exports, per-second data, print files, analysis and the full report are archived and available on request.

## The enclosure

I designed the enclosure for a shop limited to cutting and drilling. Power passes through a 15 A breaker and lever-nut connectors to a cord connector for the printer's plug, and the logger is strapped to a panel inside a clear-lid box. The parts came to $273 from two vendors, and I assembled the box in November 2026.

<img src="docs/assets/build/assembled-open.jpg" alt="Assembled enclosure with the clear lid open" width="560">

[Interactive 3D assembly guide](https://diyunz.github.io/printer-energy-monitor-wiring/#design) · [Build documents](https://diyunz.github.io/printer-energy-monitor-wiring/documents.html) · [Purchase list](https://diyunz.github.io/printer-energy-monitor-wiring/#hardware) · [School purchase request](https://diyunz.github.io/printer-energy-monitor-wiring/purchase-request.html)

## Repository layout

| Folder | Contents |
|---|---|
| [`docs/`](docs/) | The project website, which GitHub Pages serves: the interactive assembly guide, build documents, fabrication files (STEP, STL, DXF) and the sources and tools that generate them. See the [development guide](docs/DEVELOPMENT.md). |
| [`docs/assets/results/`](docs/assets/results/) | Figures from the energy study |
