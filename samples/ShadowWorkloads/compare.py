#!/usr/bin/env python3
"""Gate shadow-workload results against the committed baseline (#140).

Usage: compare.py <run.json> <baseline.json>

allocatedBytes is the hard gate (deterministic): a per-scenario allocation jump
beyond allocTolerancePercent fails (exit 1). medianMs is advisory: wall-clock on
shared runners is too noisy to gate on, so a latency past latencyTolerancePercent
is flagged but does not fail the job. A new scenario missing from the baseline
also fails (the baseline must be updated deliberately), and so do an empty run and
a baseline scenario the run did not report (removed or not run). A scenario whose
record count differs from the baseline's "records" fails too: a run that moved
fewer records allocates less, so the allocation ceiling alone would pass it.
"""
import json
import sys


def main() -> int:
    if len(sys.argv) != 3:
        print("usage: compare.py <run.json> <baseline.json>", file=sys.stderr)
        return 2

    with open(sys.argv[1], encoding="utf-8-sig") as f:
        run = json.load(f)
    with open(sys.argv[2], encoding="utf-8-sig") as f:
        base = json.load(f)

    alloc_tol = 1.0 + float(base["allocTolerancePercent"]) / 100.0
    lat_tol = 1.0 + float(base["latencyTolerancePercent"]) / 100.0
    baselines = base["scenarios"]

    failures = []
    if not run:
        failures.append("the run reported no scenarios")
    reported = {row["scenario"] for row in run}
    for name in sorted(set(baselines) - reported):
        failures.append(f"{name}: in the baseline but missing from the run (remove it from docs/shadow-baseline.json if it was deleted)")
        print(f"{name}: NOT RUN")
    for row in run:
        name = row["scenario"]
        if name not in baselines:
            failures.append(f"{name}: no baseline entry (update docs/shadow-baseline.json)")
            print(f"{name}: NO BASELINE")
            continue

        b = baselines[name]
        records = row.get("records")
        expected_records = b.get("records")
        records_ok = expected_records is not None and records == expected_records
        if expected_records is None:
            failures.append(f"{name}: the baseline has no \"records\" count (add it to docs/shadow-baseline.json)")
        elif not records_ok:
            failures.append(f"{name}: processed {records} records, expected {expected_records}")

        alloc = float(row["allocatedBytes"])
        alloc_ceiling = float(b["allocatedBytes"]) * alloc_tol
        alloc_ok = alloc <= alloc_ceiling

        ms = float(row["medianMs"])
        ms_ceiling = float(b["medianMs"]) * lat_tol
        ms_flag = "" if ms <= ms_ceiling else "  [latency advisory: over threshold]"

        status = "OK" if alloc_ok else "ALLOC REGRESSION"
        if not records_ok:
            status += f"; RECORD COUNT {records} (expected {expected_records})"
        print(f"{name}: alloc {alloc:,.0f} (ceiling {alloc_ceiling:,.0f}) {status}; "
              f"median {ms:.2f}ms (baseline {float(b['medianMs']):.2f}ms){ms_flag}")

        if not alloc_ok:
            failures.append(f"{name}: allocatedBytes {alloc:,.0f} > ceiling {alloc_ceiling:,.0f}")

    if failures:
        print("\nSHADOW REGRESSION:\n  - " + "\n  - ".join(failures), file=sys.stderr)
        return 1

    print("\nAll scenarios processed the expected records within the allocation baseline.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
