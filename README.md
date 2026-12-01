# Printer energy monitor

*Diyun Zheng, University of Illinois Urbana-Champaign.*

For my independent study with Professor Mickey Clemon at UIUC, I designed and assembled an enclosure for a DENT ELITEpro XC power logger. I want to measure how much energy a 120 V 3D printer uses while it preheats, prints, idles, and waits in standby.

I assembled the enclosure in November 2026 and prepared the commissioning procedure. It has not been powered on yet, and no printer energy data has been collected. Open pre-power checks are tracked in the [installation audit](https://diyunz.github.io/printer-energy-monitor-wiring/installation.html).

![Assembled enclosure with the clear lid open before commissioning, November 2026](assets/build/assembled-open.jpg)

*The assembled enclosure before commissioning, November 2026.*

[Interactive assembly guide](https://diyunz.github.io/printer-energy-monitor-wiring/) · [Build documents](https://diyunz.github.io/printer-energy-monitor-wiring/documents.html) · [Purchase list](https://diyunz.github.io/printer-energy-monitor-wiring/#hardware) · [School purchase request](https://diyunz.github.io/printer-energy-monitor-wiring/purchase-request.html)

## What I plan to measure

After commissioning, I plan to run repeated print jobs on a Bambu Lab P2S, a Prusa CORE One+, and an Ultimaker S5, recording kWh per print, peak kW, and Wh/g to answer three questions:

1. How a printer's energy use splits across preheating, printing, idling, and standby.
2. How much material and energy is lost to user errors, such as wrong-size reprints, compared with unavoidable process waste like supports, and what that unavoidable minimum is.
3. How consistent energy use is when the same printer repeats the same job.

## Local preview

```sh
python3 -m http.server 8770
```

Open [localhost:8770](http://localhost:8770/).

Source files, rebuild commands, and checks: [Development guide](docs/DEVELOPMENT.md).

GitHub Pages publishes the repository root on `main`.
