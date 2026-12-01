# Vitals

A system monitor for the Omarchy bar. Pin CPU, memory, GPU, storage, network, or disk I/O side by side in the bar, and click it to open a dashboard with live graphs and a process list.

Based on [lxp-git/omarchy-vitals](https://github.com/lxp-git/omarchy-vitals) and [niraletter/vitals](https://github.com/niraletter/vitals).

![preview](preview.png)

## Install

```bash
omarchy plugin add https://github.com/vincentamato/omarchy-vitals.git --enable
```

Restart the shell if the bar does not pick it up:

```bash
omarchy restart shell
```

## Dashboard

- **Tiles** for CPU, memory, network, disk I/O, GPU, and storage, each with an optional scrolling graph. Memory, GPU memory, and storage also show a usage bar.
- **Per-core CPU load** as bars, fills, or graphs.
- **Process list** sortable by name, CPU, GPU, memory, or PID, with search and All / User / System filters. Expand a process to terminate it, force kill it, or see its process tree.
- **Group by name** combines processes that share a name into one row, such as `clang++  ×32`.

### Grouped memory

Adding up RSS counts shared libraries once per process, which overstates a group's memory. In RSS mode a group's memory is shown with `≈`: each process's private memory, plus the largest shared amount once. That lands close to the PSS total. Switch the memory column to PSS for an exact total.

## Controls

| Where         | Action                                 | Result                                                                    |
| :------------ | :------------------------------------- | :------------------------------------------------------------------------ |
| **Bar**       | Left-click                             | Open or close the dashboard                                               |
|               | Middle-click                           | Refresh                                                                   |
| **Dashboard** | Click a tile                           | Expand or collapse its details                                            |
|               | Hover a tile                           | Pin it to the bar, show or hide its graph, and on storage, choose a mount |
|               | Hover per-core load                    | Switch the core view (bars, fill, graph)                                  |
|               | Hover the CPU or memory column header  | Switch CPU per machine or per core, memory RSS or PSS                     |
|               | Click a column header                  | Sort by it; click again to reverse                                        |
|               | Click the interval (e.g. **0.5s ⌄**)  | Choose how often the dashboard updates                                    |
|               | Click **↻**                            | Refresh now                                                               |

Middle-click a tile to pin or unpin it, and right-click it to toggle its graph (on storage, to open the mount list). At least one metric always stays pinned.

## Configuration

Settings live in the `vincent.vitals` entry in `~/.config/omarchy/shell.json`. Most are also changed from the dashboard and saved there automatically.

```json
{
  "id": "vincent.vitals",
  "barMetrics": ["cpu", "memory", "gpu", "storage"],
  "pollIntervalMs": 3000,
  "storageMount": "/",
  "processCpuScale": "machine",
  "processGroupByName": false
}
```

| Option                     | Default      | Description                                                                                                                  |
| :------------------------- | :----------- | :--------------------------------------------------------------------------------------------------------------------------- |
| `barMetrics`               | `["memory"]` | Metrics shown in the bar: `cpu`, `memory`, `network`, `disk`, `gpu`, `storage`                                               |
| `pollIntervalMs`           | `3000`       | Dashboard update interval, 500–15000 ms                                                                                      |
| `backgroundPollIntervalMs` | `5000`       | Bar update interval while the dashboard is closed                                                                            |
| `storageMount`             | `"/"`        | Mount point the storage metric reports, such as `"/home"`. Falls back to `/` if not found                                    |
| `processCpuScale`          | `"machine"`  | `"machine"` shows process CPU as a share of the whole machine, matching the CPU tile. `"core"` shows a share of one core, like `top` |
| `processGroupByName`       | `false`      | Show processes that share a name as one row                                                                                  |
| `processSort`              | `"memory"`   | Initial sort: `name`, `cpu`, `gpu`, `memory`, or `pid`                                                                       |
| `cpuCoreViewMode`          | `"bar"`      | Per-core view: `bar`, `fill`, or `spark`                                                                                     |
| `moduleGraphEnabled`       |              | Graphs per tile, e.g. `{ "cpu": true, "network": true }`                                                                     |
| `gpuGraphEnabled`          | `true`       | GPU tile graph                                                                                                               |
| `barTooltip`               | `false`      | Show a preview when hovering the bar                                                                                         |
| `primaryNetworkInterface`  | automatic    | Interface the network metric reports                                                                                         |
| `moduleGridHeight`, `processListHeight` |  | Dashboard split, set by dragging the divider                                                                         |

## Updating and removing

```bash
omarchy plugin update vincent.vitals
omarchy plugin disable vincent.vitals
omarchy plugin remove vincent.vitals --yes
```

## Requirements

- [Omarchy](https://omarchy.org/)
- Standard Linux `/proc` and `/sys`
- Optional, for GPU details: `nvidia-smi`, or `intel_gpu_top` from `intel-gpu-tools`

No extra packages, services, or privileged helpers. External tools run from `/usr/bin` in a cleared environment and their own process group, with timeouts, output caps, and TERM-then-KILL teardown.

## License

MIT. See [LICENSE](LICENSE).
