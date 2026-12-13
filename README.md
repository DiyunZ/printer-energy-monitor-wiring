# Printer energy monitor

*Diyun Zheng, University of Illinois Urbana-Champaign.*

For my independent study with Professor Mickey Clemon at UIUC, I designed and built an enclosure for a DENT ELITEpro XC power logger, then used it to measure where the electricity goes when makerspace 3D printers run short jobs.

## Results (December 2026)

On 9 December 2026 I recorded the power of three printers at the Jackson Innovation Studio every second: an UltiMaker S5, a Prusa CORE One+ and a Bambu Lab P2S. Each printer made the same small PLA part (about 1 g) three times from one file, then once flipped so that it needed support. Marked events split every job into startup (heating, homing, bed probing and priming), deposition (printing the part) and finish.

![Energy of each job by phase on the three printers](assets/results/phase-energy.png)

*Energy of each job by phase, in the order the jobs ran. B1 to B3 are identical flat jobs; S1 is the flipped part with support. The pause is the time since the previous job finished.*

- Startup used 29–67% of job energy and was the largest phase in the first job on every printer.
- From the first to the third identical job, job energy fell by 24–44%, and startup made up 82–96% of that drop. Startup used more energy after longer pauses.
- The supported job used more deposition energy than any flat job, yet less total energy than the first flat job and more than the third. A whole-job comparison of the two orientations therefore depends on which flat job it is compared with.
- Printing three parts in one job was estimated to save 28–32% of the energy of three separate jobs.

These results come from one unit of each model, tested in one session.

## The enclosure

I assembled the enclosure in November 2026. The logger sits between the wall and one 120 V printer, with a current transformer on the printer's line conductor.

![Assembled enclosure with the clear lid open, November 2026](assets/build/assembled-open.jpg)

[Interactive assembly guide](https://diyunz.github.io/printer-energy-monitor-wiring/) · [Build documents](https://diyunz.github.io/printer-energy-monitor-wiring/documents.html) · [Purchase list](https://diyunz.github.io/printer-energy-monitor-wiring/#hardware) · [School purchase request](https://diyunz.github.io/printer-energy-monitor-wiring/purchase-request.html)

## Local preview

```sh
python3 -m http.server 8770
```

Open [localhost:8770](http://localhost:8770/).

Source files, rebuild commands, and checks: [Development guide](docs/DEVELOPMENT.md).

GitHub Pages publishes the repository root on `main`.
