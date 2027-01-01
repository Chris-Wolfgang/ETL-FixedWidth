window.BENCHMARK_DATA = {
  "lastUpdate": 1798766921105,
  "repoUrl": "https://github.com/Chris-Wolfgang/ETL-FixedWidth",
  "entries": {
    "BenchmarkDotNet": [
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "distinct": true,
          "id": "c7e42d68ea9505302d43f578752a2066ad9d2360",
          "message": "Bump the dotnet-dependencies group with 3 updates\n\nBumps Meziantou.Analyzer from 3.0.76 to 3.0.85\nBumps Microsoft.Bcl.AsyncInterfaces from 10.0.7 to 10.0.8\nBumps Microsoft.Extensions.Logging.Abstractions from 10.0.7 to 10.0.8\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.85\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Bcl.AsyncInterfaces\n  dependency-version: 10.0.8\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Bcl.AsyncInterfaces\n  dependency-version: 10.0.8\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 10.0.8\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 10.0.8\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-05-15T18:21:31-04:00",
          "tree_id": "de52dab8ec367b39dea099e66dbc73a283933643",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/c7e42d68ea9505302d43f578752a2066ad9d2360"
        },
        "date": 1778883986246,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4201554.643229167,
            "unit": "ns",
            "range": "± 51193.98294145984"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3067095.8723958335,
            "unit": "ns",
            "range": "± 66629.92115761866"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 413116.50472005206,
            "unit": "ns",
            "range": "± 3565.0513016481896"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 490531.9010416667,
            "unit": "ns",
            "range": "± 13974.849794300762"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 434110.4348958333,
            "unit": "ns",
            "range": "± 1139.068708625726"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 506742.0143229167,
            "unit": "ns",
            "range": "± 93.59216295190603"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 4001213.7630208335,
            "unit": "ns",
            "range": "± 12545.117460341708"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 4058041.5546875,
            "unit": "ns",
            "range": "± 3814.6954289480577"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 4261858.2578125,
            "unit": "ns",
            "range": "± 58051.95970726994"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 4404888.192708333,
            "unit": "ns",
            "range": "± 28494.488189144144"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 40615070.102564104,
            "unit": "ns",
            "range": "± 255040.64728492996"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 41734674.611111104,
            "unit": "ns",
            "range": "± 114465.85101783939"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 43276241.02777778,
            "unit": "ns",
            "range": "± 113959.8781483436"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 40480557.384615384,
            "unit": "ns",
            "range": "± 227018.48815166467"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 229836.85400390625,
            "unit": "ns",
            "range": "± 202.57895058369147"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 360939.2633463542,
            "unit": "ns",
            "range": "± 2967.489169151492"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 519748.5315755208,
            "unit": "ns",
            "range": "± 2049.3817699334127"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 643632.9973958334,
            "unit": "ns",
            "range": "± 12644.362354427134"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3594252.1692708335,
            "unit": "ns",
            "range": "± 14316.550279790255"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2905447.2877604165,
            "unit": "ns",
            "range": "± 9667.235686110655"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3513638.7265625,
            "unit": "ns",
            "range": "± 70867.07887833596"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3185674.6302083335,
            "unit": "ns",
            "range": "± 6647.356433699468"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 25183012.4375,
            "unit": "ns",
            "range": "± 811499.3293858647"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25037409.84375,
            "unit": "ns",
            "range": "± 142319.73457655963"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 31848041.354166668,
            "unit": "ns",
            "range": "± 168645.11551883345"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 27198189.697916668,
            "unit": "ns",
            "range": "± 364389.49775029504"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 401631.4729817708,
            "unit": "ns",
            "range": "± 8394.864166603214"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 398011.2438151042,
            "unit": "ns",
            "range": "± 9097.979672887246"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 896162.1575520834,
            "unit": "ns",
            "range": "± 8505.131064059979"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4472221.341145833,
            "unit": "ns",
            "range": "± 13701.217709016204"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 42187580.083333336,
            "unit": "ns",
            "range": "± 463577.50869158097"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 418388817.3333333,
            "unit": "ns",
            "range": "± 1880606.782510723"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "id": "c23e029afd9476ce0c78ea099c47821caf889638",
          "message": "ci: fix BDN report glob, merge per-class reports, pin action by SHA\n\nBoth follow-up review findings on PR #83:\n\n- BDN's --exporters json actually emits *-report-full-compressed.json\n  (not -compact); also one file per benchmark class, not a single\n  joined report. Verified locally against BDN 0.15.8 output.\n  Use jq to combine the per-class .Benchmarks arrays into one synthetic\n  report that github-action-benchmark can consume.\n- Pin benchmark-action/github-action-benchmark to v1.22.1 commit SHA,\n  matching the repo convention for third-party actions that publish to\n  gh-pages (see peaceiris/actions-gh-pages and softprops/action-gh-release).",
          "timestamp": "2026-05-09T00:36:01Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/c23e029afd9476ce0c78ea099c47821caf889638"
        },
        "date": 1779155005037,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 404820.8346354167,
            "unit": "ns",
            "range": "± 9077.337571566626"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 491367.4912109375,
            "unit": "ns",
            "range": "± 11678.286971093174"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 440093.2568359375,
            "unit": "ns",
            "range": "± 1131.9700650979785"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 522348.1878255208,
            "unit": "ns",
            "range": "± 19659.90676140321"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 4017451.0651041665,
            "unit": "ns",
            "range": "± 15910.095768437732"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 4092489.7135416665,
            "unit": "ns",
            "range": "± 79785.7849525659"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 4518500.908854167,
            "unit": "ns",
            "range": "± 58314.737629378775"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 4035564.0729166665,
            "unit": "ns",
            "range": "± 317.3287925502194"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 42918516.666666664,
            "unit": "ns",
            "range": "± 162766.02667754667"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 40135899,
            "unit": "ns",
            "range": "± 243057.24124685695"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 42791213.75,
            "unit": "ns",
            "range": "± 246291.12473744867"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 41903337.55555555,
            "unit": "ns",
            "range": "± 168460.44803483866"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 244885.9189453125,
            "unit": "ns",
            "range": "± 3906.0590202735316"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 397007.4007161458,
            "unit": "ns",
            "range": "± 279.0564769070675"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 544897.8844401041,
            "unit": "ns",
            "range": "± 5670.291990977501"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 661037.0921223959,
            "unit": "ns",
            "range": "± 37672.59732089716"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3822059.4869791665,
            "unit": "ns",
            "range": "± 26612.76796475462"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3333933.8151041665,
            "unit": "ns",
            "range": "± 140033.52767379553"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3848918.4348958335,
            "unit": "ns",
            "range": "± 37932.03129258904"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3460756.4947916665,
            "unit": "ns",
            "range": "± 41212.34706770922"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 29699596.645833332,
            "unit": "ns",
            "range": "± 180455.611161613"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 29263244.208333332,
            "unit": "ns",
            "range": "± 129164.23000311348"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 33260725.844444443,
            "unit": "ns",
            "range": "± 237110.97249531126"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 29028406.25,
            "unit": "ns",
            "range": "± 71612.3623221193"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 395412.94059244794,
            "unit": "ns",
            "range": "± 8438.685136116377"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 404074.603515625,
            "unit": "ns",
            "range": "± 8560.985398593173"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 947940.0305989584,
            "unit": "ns",
            "range": "± 21051.754338829578"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4489685.309895833,
            "unit": "ns",
            "range": "± 23027.451681730377"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 40835434,
            "unit": "ns",
            "range": "± 226138.5644317403"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 401266760.6666667,
            "unit": "ns",
            "range": "± 2140489.1264251573"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "id": "3459d7b55f0481551270b17b13f46ed11b5d5a1b",
          "message": "perf: span-based writes + DateTime parse to cut allocations\n\nEliminates intermediate string allocations on the writer hot path and\nthe DateTime/DateTimeOffset/TimeSpan parse path:\n\n- WriteFieldSegment / WriteHeaderSegmentTo replace text.PadLeft/PadRight\n  with a stack-allocated padded span (net8+) or a pooled char[] fallback,\n  then a single TextWriter.Write call per field.\n- WritePadding helper replaces the new string(' ', n) and\n  new string(separatorChar, n) calls used for skip-column gaps,\n  trailing padding, and separator lines.\n- ParseDateTimeValueSpan adds a span-based net8+ path for DateTime,\n  DateTimeOffset, and TimeSpan, avoiding the .ToString() allocation.\n\nMeasured with BenchmarkDotNet ShortRun on net10.0\n(LoaderBenchmarks.Memory_TextWriter):\n\n| Records | Allocated (baseline) | Allocated (this branch) |\n|---------|----------------------|--------------------------|\n| 1k      | 414 KB               | 211 KB  (-49%)           |\n| 10k     | 4865 KB              | 2834 KB (-42%)           |\n| 100k    | 44514 KB             | 24202 KB (-46%)          |\n\nDateTime-bearing records (DateTimeBenchmarks, 10k):\n\n| Method         | Allocated baseline | Allocated this branch |\n|----------------|--------------------|------------------------|\n| Extract_Memory | 3.70 MB            | 3.32 MB (-10%)         |\n| Load_Memory    | 4.62 MB            | 3.40 MB (-26%)         |\n\nMean times are within ShortRun noise (overlapping CIs) on the writer\nside and modestly faster on DateTime loading.\n\nAll 284 existing unit tests pass on net10.0 and net8.0.",
          "timestamp": "2026-05-08T23:31:39Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/3459d7b55f0481551270b17b13f46ed11b5d5a1b"
        },
        "date": 1779155352138,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4298081.580729167,
            "unit": "ns",
            "range": "± 64885.278903267084"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3304413.3216145835,
            "unit": "ns",
            "range": "± 29364.72728133162"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 415567.66015625,
            "unit": "ns",
            "range": "± 4103.886608364988"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 503945.8759765625,
            "unit": "ns",
            "range": "± 11005.125242670265"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 426519.5380859375,
            "unit": "ns",
            "range": "± 1663.7466962372403"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 500433.7229817708,
            "unit": "ns",
            "range": "± 10265.896443414216"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 4283786.015625,
            "unit": "ns",
            "range": "± 37392.22578417833"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3957491.3567708335,
            "unit": "ns",
            "range": "± 12645.996293844799"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 4168800.2135416665,
            "unit": "ns",
            "range": "± 36208.48833186619"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 4313231.109375,
            "unit": "ns",
            "range": "± 24832.18448159547"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 39958175.41025641,
            "unit": "ns",
            "range": "± 257505.74786971748"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 39997145.41025641,
            "unit": "ns",
            "range": "± 46358.364153584014"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 41755406.615384616,
            "unit": "ns",
            "range": "± 184471.5572257258"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 40409636.74358974,
            "unit": "ns",
            "range": "± 81631.01688509586"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 225603.21394856772,
            "unit": "ns",
            "range": "± 1814.368624794429"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 371687.9895833333,
            "unit": "ns",
            "range": "± 1669.9149630192592"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 568494.6341145834,
            "unit": "ns",
            "range": "± 30654.90086886506"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 636615.6233723959,
            "unit": "ns",
            "range": "± 6394.5667886217925"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3521159.9088541665,
            "unit": "ns",
            "range": "± 10736.463623924197"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3040017.9440104165,
            "unit": "ns",
            "range": "± 11260.409676956722"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3573455.9427083335,
            "unit": "ns",
            "range": "± 56661.68860969581"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3082757.15234375,
            "unit": "ns",
            "range": "± 6344.792198363988"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 25733243.791666668,
            "unit": "ns",
            "range": "± 786956.9012307953"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25380994.447916668,
            "unit": "ns",
            "range": "± 533988.4635309328"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 32300696.5,
            "unit": "ns",
            "range": "± 670590.141558305"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 27094205.020833332,
            "unit": "ns",
            "range": "± 150185.4251086007"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 401149.57421875,
            "unit": "ns",
            "range": "± 8936.7847373017"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 399250.96923828125,
            "unit": "ns",
            "range": "± 1572.0892738860014"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 874494.0432942709,
            "unit": "ns",
            "range": "± 17782.172849802744"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4782195.84375,
            "unit": "ns",
            "range": "± 19847.01723461601"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 43281261.361111104,
            "unit": "ns",
            "range": "± 712924.4742719276"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 400191884.6666667,
            "unit": "ns",
            "range": "± 6275816.586435134"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "id": "6dbffc3598d734622e678c7ac6fcdca584fc3497",
          "message": "test: address Copilot feedback on review naming + threshold robustness\n\n- Rename ParseValue numeric/bool tests to describe behavior\n  (\"returns_parsed_value\") instead of implementation detail\n  (\"uses_span_fast_path\"). The tests run on every TFM and exercise\n  the span path on net8+ or the TypeDescriptor fallback on older TFMs;\n  either way the observable behavior is the same.\n- Widen the >stackalloc-threshold tests' field length from 300 to 1024\n  and reword the comment to be honest about the dependency on the\n  WriteFieldSegment stackalloc cap. The test still requires the field\n  width to exceed the cap; 1024 just leaves more headroom.",
          "timestamp": "2026-05-09T14:31:56Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/6dbffc3598d734622e678c7ac6fcdca584fc3497"
        },
        "date": 1779155708630,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4145582.03125,
            "unit": "ns",
            "range": "± 31000.42900002921"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3085008.296875,
            "unit": "ns",
            "range": "± 31829.831889909627"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 398665.7604166667,
            "unit": "ns",
            "range": "± 1211.3595056139573"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 501076.8551432292,
            "unit": "ns",
            "range": "± 9683.042530127756"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 421319.72867838544,
            "unit": "ns",
            "range": "± 1611.415800548259"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 503656.8821614583,
            "unit": "ns",
            "range": "± 11191.593514802069"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 4220623.111979167,
            "unit": "ns",
            "range": "± 228661.17110258923"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 4044679.3411458335,
            "unit": "ns",
            "range": "± 15575.084718710696"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 4267236.997395833,
            "unit": "ns",
            "range": "± 20426.84915041839"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 4037035.546875,
            "unit": "ns",
            "range": "± 21754.441448501202"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 39498676.461538464,
            "unit": "ns",
            "range": "± 133426.8832119802"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 42900632.5,
            "unit": "ns",
            "range": "± 37992.29614050202"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 41395262.769230776,
            "unit": "ns",
            "range": "± 295141.78917402925"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 39349244.20512821,
            "unit": "ns",
            "range": "± 56619.26560727493"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 226304.44978841147,
            "unit": "ns",
            "range": "± 302.9997727467151"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 382535.73649088544,
            "unit": "ns",
            "range": "± 25706.18537635276"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 515565.6539713542,
            "unit": "ns",
            "range": "± 25556.541798010625"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 642128.4720052084,
            "unit": "ns",
            "range": "± 854.302294411455"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3495064.3802083335,
            "unit": "ns",
            "range": "± 2864.9218742871935"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2927148.7578125,
            "unit": "ns",
            "range": "± 56512.97385726196"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3473276.3098958335,
            "unit": "ns",
            "range": "± 52012.40601924861"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3168012.4908854165,
            "unit": "ns",
            "range": "± 10492.213257196498"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 25135970.572916668,
            "unit": "ns",
            "range": "± 777157.4804047773"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25038997,
            "unit": "ns",
            "range": "± 59253.63398300886"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 34500698.11111111,
            "unit": "ns",
            "range": "± 2388008.22290503"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 26777045.71875,
            "unit": "ns",
            "range": "± 76091.6216519534"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 392365.0934244792,
            "unit": "ns",
            "range": "± 8996.673156611043"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 415684.5279947917,
            "unit": "ns",
            "range": "± 19978.773546752374"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 869398.6591796875,
            "unit": "ns",
            "range": "± 18163.430434017693"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4424896.497395833,
            "unit": "ns",
            "range": "± 40958.130206152615"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 41463406.82051282,
            "unit": "ns",
            "range": "± 215497.15261081365"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 398955452.6666667,
            "unit": "ns",
            "range": "± 2018774.4806323298"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "id": "1f215218bc7b7f73dc6e1cf367e33a7e74d504c8",
          "message": "chore: bump Wolfgang.Etl.FixedWidth to 0.2.1\n\nPatch bump for the perf-only improvements landed in #84\n(span-based writes + DateTime parse) — no public API change,\noutput is byte-for-byte identical to 0.2.0.",
          "timestamp": "2026-05-09T13:11:39Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/1f215218bc7b7f73dc6e1cf367e33a7e74d504c8"
        },
        "date": 1779156297786,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4451528.309895833,
            "unit": "ns",
            "range": "± 70695.47891751143"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3064823.5768229165,
            "unit": "ns",
            "range": "± 33524.33987691612"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 428618.81363932294,
            "unit": "ns",
            "range": "± 2682.133641873538"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 542805.849609375,
            "unit": "ns",
            "range": "± 5022.426526364942"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 442865.4557291667,
            "unit": "ns",
            "range": "± 1554.6411199218073"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 515394.3636067708,
            "unit": "ns",
            "range": "± 6982.003117634836"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 4108684.0989583335,
            "unit": "ns",
            "range": "± 21654.03499186924"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 4426536.067708333,
            "unit": "ns",
            "range": "± 36674.45509727732"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 4454445.684895833,
            "unit": "ns",
            "range": "± 49061.63491797129"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 4485369.6640625,
            "unit": "ns",
            "range": "± 21146.591790133985"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 41772611.27777777,
            "unit": "ns",
            "range": "± 197372.1871898889"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 40244963.76923077,
            "unit": "ns",
            "range": "± 173170.11235656717"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 44186225.88888889,
            "unit": "ns",
            "range": "± 110368.60538630944"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 42218854.72222222,
            "unit": "ns",
            "range": "± 716284.9338601533"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 230564.72550455728,
            "unit": "ns",
            "range": "± 121.46854395178704"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 355354.10628255206,
            "unit": "ns",
            "range": "± 1150.0735154025615"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 647001.3206380209,
            "unit": "ns",
            "range": "± 5438.190616293818"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 668747.7177734375,
            "unit": "ns",
            "range": "± 14635.597689812621"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3290230.1328125,
            "unit": "ns",
            "range": "± 7524.445055574757"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2848041.0403645835,
            "unit": "ns",
            "range": "± 57702.49907139804"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3709531.5390625,
            "unit": "ns",
            "range": "± 131316.80245137578"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3324437.7239583335,
            "unit": "ns",
            "range": "± 49657.62602116145"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 26186751.71875,
            "unit": "ns",
            "range": "± 775657.4333264789"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 26589437.458333332,
            "unit": "ns",
            "range": "± 930545.2814362574"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 32666820,
            "unit": "ns",
            "range": "± 1253910.1360044829"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 29278542.354166668,
            "unit": "ns",
            "range": "± 378405.2546627377"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 457318.9596354167,
            "unit": "ns",
            "range": "± 4921.5513451092565"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 448077.02620442706,
            "unit": "ns",
            "range": "± 14826.297006227947"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 926259.7024739584,
            "unit": "ns",
            "range": "± 9795.188799810847"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4739055.734375,
            "unit": "ns",
            "range": "± 30482.101239756812"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 43865169.94444444,
            "unit": "ns",
            "range": "± 254804.75654345463"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 414343647.6666667,
            "unit": "ns",
            "range": "± 3559372.7032623785"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "558367284823f36a9821a2b3c84d0ca4e7e7c7a4",
          "message": "Merge pull request #173 from Chris-Wolfgang/dependabot/nuget/dotnet-dependencies-0286896065\n\nBump the dotnet-dependencies group with 5 updates",
          "timestamp": "2026-06-19T13:31:58-04:00",
          "tree_id": "62d7c66bbbc1153655b8bc42c843727eaf27e22c",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/558367284823f36a9821a2b3c84d0ca4e7e7c7a4"
        },
        "date": 1781890610357,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4227165.625,
            "unit": "ns",
            "range": "± 13124.46095564388"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3088088.25,
            "unit": "ns",
            "range": "± 34586.17134762607"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 395911.60432942706,
            "unit": "ns",
            "range": "± 4705.57723671047"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 508774.7854817708,
            "unit": "ns",
            "range": "± 9621.13206794136"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 420953.87581380206,
            "unit": "ns",
            "range": "± 3713.2076097160893"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 490723.9599609375,
            "unit": "ns",
            "range": "± 14448.309315855193"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3906463.6328125,
            "unit": "ns",
            "range": "± 7463.2976591719735"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 4246526.5,
            "unit": "ns",
            "range": "± 15443.9861519274"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 4161214.7057291665,
            "unit": "ns",
            "range": "± 16065.060355689733"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 4175403.3203125,
            "unit": "ns",
            "range": "± 24955.419358895913"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 40726283.87179487,
            "unit": "ns",
            "range": "± 234545.13639524597"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 40768335.48717949,
            "unit": "ns",
            "range": "± 414690.3361953369"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 43161764.30555556,
            "unit": "ns",
            "range": "± 102461.2478759373"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 41397242,
            "unit": "ns",
            "range": "± 128452.07233925811"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 229818.38159179688,
            "unit": "ns",
            "range": "± 781.247484762072"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 348278.40771484375,
            "unit": "ns",
            "range": "± 2137.025909902019"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 517225.8994140625,
            "unit": "ns",
            "range": "± 3393.2151468709167"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 694505.3271484375,
            "unit": "ns",
            "range": "± 9911.281097894802"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3400817.8385416665,
            "unit": "ns",
            "range": "± 24902.218425702515"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2898823.27734375,
            "unit": "ns",
            "range": "± 62340.874188353584"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3591002.8489583335,
            "unit": "ns",
            "range": "± 98894.57454150423"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3475053.0169270835,
            "unit": "ns",
            "range": "± 18109.013348393837"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 27902443.75,
            "unit": "ns",
            "range": "± 1118615.6222293666"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 26918602.895833332,
            "unit": "ns",
            "range": "± 1194308.322745603"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 32001558.916666668,
            "unit": "ns",
            "range": "± 54617.612925368354"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 27594390.583333332,
            "unit": "ns",
            "range": "± 127714.09446457957"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 466046.91748046875,
            "unit": "ns",
            "range": "± 10957.108884041512"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 469256.00309244794,
            "unit": "ns",
            "range": "± 22694.380795221612"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 964230.9814453125,
            "unit": "ns",
            "range": "± 19066.901971972886"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4584398.958333333,
            "unit": "ns",
            "range": "± 38980.331469257755"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 44785191.166666664,
            "unit": "ns",
            "range": "± 204460.60605796296"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 435008076.6666667,
            "unit": "ns",
            "range": "± 1593284.4549879765"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1864696fc51439e533d2bf11911bc9bc66e30276",
          "message": "Merge pull request #176 from Chris-Wolfgang/dependabot/github_actions/github-actions-91b150d450\n\nbuild(deps): bump the github-actions group with 3 updates",
          "timestamp": "2026-06-26T18:08:50-04:00",
          "tree_id": "a8dd6d979ff157e97580674d254be6d1c2041b5e",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/1864696fc51439e533d2bf11911bc9bc66e30276"
        },
        "date": 1782512023874,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4587277.927083333,
            "unit": "ns",
            "range": "± 99219.42115777562"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3207184.9921875,
            "unit": "ns",
            "range": "± 83804.56045349891"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 409470.2154947917,
            "unit": "ns",
            "range": "± 2844.0712366705056"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 502041.6429036458,
            "unit": "ns",
            "range": "± 8552.960383420163"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 460785.15283203125,
            "unit": "ns",
            "range": "± 2610.2797071071036"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 531635.2434895834,
            "unit": "ns",
            "range": "± 5496.537575015127"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3937795.65234375,
            "unit": "ns",
            "range": "± 6516.525315145919"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 4526899.239583333,
            "unit": "ns",
            "range": "± 28775.975193196813"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 4469457.473958333,
            "unit": "ns",
            "range": "± 18593.970298662673"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 4222698.684895833,
            "unit": "ns",
            "range": "± 38366.13042676977"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 42829592.5,
            "unit": "ns",
            "range": "± 269447.7311401663"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 42730189.861111104,
            "unit": "ns",
            "range": "± 150358.34314961405"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 44094914,
            "unit": "ns",
            "range": "± 196009.66784586865"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 42132349.30555555,
            "unit": "ns",
            "range": "± 223031.87686483006"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 246608.94694010416,
            "unit": "ns",
            "range": "± 865.3526234531312"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 354918.04215494794,
            "unit": "ns",
            "range": "± 8772.745259731822"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 586797.7568359375,
            "unit": "ns",
            "range": "± 69518.86734173224"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 755770.3063151041,
            "unit": "ns",
            "range": "± 3133.0179712017743"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3314464.45703125,
            "unit": "ns",
            "range": "± 18068.759290079997"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2875035.17578125,
            "unit": "ns",
            "range": "± 20152.21215731388"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3604131.890625,
            "unit": "ns",
            "range": "± 47645.40933027735"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3421591.6575520835,
            "unit": "ns",
            "range": "± 8602.703529940627"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 25120074.302083332,
            "unit": "ns",
            "range": "± 230415.90948110382"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 27225460.71875,
            "unit": "ns",
            "range": "± 625579.3037785557"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 31345248.125,
            "unit": "ns",
            "range": "± 26393.940093146855"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 27858682.34375,
            "unit": "ns",
            "range": "± 150202.4381471507"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 445146.63720703125,
            "unit": "ns",
            "range": "± 14598.120636899761"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 433938.748046875,
            "unit": "ns",
            "range": "± 2817.920886012692"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 969904.9127604166,
            "unit": "ns",
            "range": "± 21668.031651834"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4530122.138020833,
            "unit": "ns",
            "range": "± 63994.42480968504"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 44351102.02777778,
            "unit": "ns",
            "range": "± 28974.467166192626"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 416659909,
            "unit": "ns",
            "range": "± 2293913.704794276"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ca42939f934d155ed8751545f307858340263a4f",
          "message": "Merge pull request #187 from Chris-Wolfgang/protected/v022-protected-files\n\nchore: protected-file changes for v0.2.2 (split from #134)",
          "timestamp": "2026-06-26T19:36:56-04:00",
          "tree_id": "58ce42eb2e1626360cf2bd7ecfed0712b1e07eb1",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/ca42939f934d155ed8751545f307858340263a4f"
        },
        "date": 1782517304992,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4076562.2135416665,
            "unit": "ns",
            "range": "± 31203.27893426282"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3145156.8125,
            "unit": "ns",
            "range": "± 48453.977876414334"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 414954.2819010417,
            "unit": "ns",
            "range": "± 3454.948323877392"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 510543.1350911458,
            "unit": "ns",
            "range": "± 14731.55095614492"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 421423.41585286456,
            "unit": "ns",
            "range": "± 455.2841072538355"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 510316.4371744792,
            "unit": "ns",
            "range": "± 15811.519128084059"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 4054631.3802083335,
            "unit": "ns",
            "range": "± 50578.32678061359"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 4082956.5026041665,
            "unit": "ns",
            "range": "± 20698.627942315823"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 4216146.791666667,
            "unit": "ns",
            "range": "± 13701.896311684495"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 4181790.0755208335,
            "unit": "ns",
            "range": "± 10191.118957275432"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 39221407.102564104,
            "unit": "ns",
            "range": "± 306960.9656537035"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 39025853.79487179,
            "unit": "ns",
            "range": "± 32052.472680079973"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 41576615.277777776,
            "unit": "ns",
            "range": "± 169915.86628882843"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 40910952.07692307,
            "unit": "ns",
            "range": "± 53393.83291450272"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 226030.44116210938,
            "unit": "ns",
            "range": "± 352.02239820930174"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 360797.65738932294,
            "unit": "ns",
            "range": "± 4407.057365874478"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 534193.9244791666,
            "unit": "ns",
            "range": "± 8393.663722136911"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 657491.2542317709,
            "unit": "ns",
            "range": "± 16657.795053282276"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3489652.1497395835,
            "unit": "ns",
            "range": "± 12834.425313887703"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2926752.0390625,
            "unit": "ns",
            "range": "± 17647.6621174147"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3554005.2565104165,
            "unit": "ns",
            "range": "± 52028.181350093146"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3212984.2447916665,
            "unit": "ns",
            "range": "± 9321.091663035802"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 24905228.385416668,
            "unit": "ns",
            "range": "± 197610.86283604696"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25102462.0625,
            "unit": "ns",
            "range": "± 369567.9393897212"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 32289688.25,
            "unit": "ns",
            "range": "± 327890.22526553547"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 26778261.302083332,
            "unit": "ns",
            "range": "± 199271.32943151813"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 385434.4003092448,
            "unit": "ns",
            "range": "± 6861.958704870768"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 402503.8053385417,
            "unit": "ns",
            "range": "± 2669.299357236071"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 874892.6497395834,
            "unit": "ns",
            "range": "± 4403.446615420743"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4722054.8046875,
            "unit": "ns",
            "range": "± 41237.66726815047"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 40444957.15384615,
            "unit": "ns",
            "range": "± 184235.035253837"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 428254298.6666667,
            "unit": "ns",
            "range": "± 3471635.658563602"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d5263305e0cf93934543b1ba0f628fdf581e52ae",
          "message": "Merge pull request #134 from Chris-Wolfgang/vNext\n\nRelease v0.2.2: canonical maintenance round + AssemblyVersion fix",
          "timestamp": "2026-06-26T21:57:29-04:00",
          "tree_id": "e205503b58c1c3bcb3ba95d36934410f1892a3d0",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/d5263305e0cf93934543b1ba0f628fdf581e52ae"
        },
        "date": 1782525746035,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4720484.71875,
            "unit": "ns",
            "range": "± 16557.487662207182"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3165916.546875,
            "unit": "ns",
            "range": "± 21756.80585891342"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 451044.8837890625,
            "unit": "ns",
            "range": "± 565.2110013908896"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 570290.244140625,
            "unit": "ns",
            "range": "± 8696.17279832186"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 503992.1891276042,
            "unit": "ns",
            "range": "± 1969.3523150020555"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 596400.3209635416,
            "unit": "ns",
            "range": "± 4518.697599301911"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 4503943.25,
            "unit": "ns",
            "range": "± 7738.92097899891"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 4795110.020833333,
            "unit": "ns",
            "range": "± 10554.182479221583"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 4599461.28125,
            "unit": "ns",
            "range": "± 10096.77296710103"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 4460902.859375,
            "unit": "ns",
            "range": "± 5331.153661817089"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 47688844.424242415,
            "unit": "ns",
            "range": "± 551639.5475259932"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 45533738.63636365,
            "unit": "ns",
            "range": "± 80227.3795373501"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 47645877.57575757,
            "unit": "ns",
            "range": "± 204262.84319982814"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 44893476.111111104,
            "unit": "ns",
            "range": "± 260486.0104503947"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 234708.89095052084,
            "unit": "ns",
            "range": "± 1699.568298249577"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 348283.462890625,
            "unit": "ns",
            "range": "± 830.71007580769"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 627911.3649088541,
            "unit": "ns",
            "range": "± 13383.753198595248"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 746105.1653645834,
            "unit": "ns",
            "range": "± 15181.636991175712"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3443376.39453125,
            "unit": "ns",
            "range": "± 17954.844941892574"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2846603.5026041665,
            "unit": "ns",
            "range": "± 38161.3794206448"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3644023.9466145835,
            "unit": "ns",
            "range": "± 26240.827454327115"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3378843.8489583335,
            "unit": "ns",
            "range": "± 27018.124537237574"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 26548784.083333332,
            "unit": "ns",
            "range": "± 89175.95553109658"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25840913.5,
            "unit": "ns",
            "range": "± 68784.69382618286"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 32738985.979166668,
            "unit": "ns",
            "range": "± 326610.6099946173"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 28259970.40625,
            "unit": "ns",
            "range": "± 245112.00968073256"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 425848.46175130206,
            "unit": "ns",
            "range": "± 7971.132720935127"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 452793.02034505206,
            "unit": "ns",
            "range": "± 14610.2022880905"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 1006138.841796875,
            "unit": "ns",
            "range": "± 8107.327414689691"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 5321150.096354167,
            "unit": "ns",
            "range": "± 32815.443767360885"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 48847428.81818181,
            "unit": "ns",
            "range": "± 153034.3746933761"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 436442121.6666667,
            "unit": "ns",
            "range": "± 3551143.11437674"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9c81f9dce2c202df428d91dbf1acf8013250686",
          "message": "Merge pull request #192 from Chris-Wolfgang/vNext\n\nRelease v0.2.2: code-review fixes + CHANGELOG",
          "timestamp": "2026-06-27T16:10:27-04:00",
          "tree_id": "1902ace9d0b65839ddc1af68967a18bca83be2d0",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/f9c81f9dce2c202df428d91dbf1acf8013250686"
        },
        "date": 1782591310084,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4892813.395833333,
            "unit": "ns",
            "range": "± 23830.730416268652"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3150260.96875,
            "unit": "ns",
            "range": "± 24928.463835580467"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 434756.52587890625,
            "unit": "ns",
            "range": "± 4649.950753485282"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 519446.388671875,
            "unit": "ns",
            "range": "± 10348.730643506637"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 490633.4514973958,
            "unit": "ns",
            "range": "± 6821.259721942293"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 518907.7249348958,
            "unit": "ns",
            "range": "± 12799.835235281147"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 4291925.234375,
            "unit": "ns",
            "range": "± 14239.607826771133"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 4437828.934895833,
            "unit": "ns",
            "range": "± 10851.811800559235"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 4988561.0546875,
            "unit": "ns",
            "range": "± 41865.13055478511"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 4502498.140625,
            "unit": "ns",
            "range": "± 7501.6898380762705"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 45891294.72727273,
            "unit": "ns",
            "range": "± 183866.5018322852"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 47292721.81818181,
            "unit": "ns",
            "range": "± 82501.97069306448"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 46915033.72727273,
            "unit": "ns",
            "range": "± 154898.10661152183"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 48874484.03030303,
            "unit": "ns",
            "range": "± 795518.9221719919"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 227681.36726888022,
            "unit": "ns",
            "range": "± 449.43949803053806"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 346744.24267578125,
            "unit": "ns",
            "range": "± 201.31390913132907"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 546298.2682291666,
            "unit": "ns",
            "range": "± 51930.40730504326"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 723865.0240885416,
            "unit": "ns",
            "range": "± 10776.597826890196"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3295053.1158854165,
            "unit": "ns",
            "range": "± 3246.999960545041"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2892570.6328125,
            "unit": "ns",
            "range": "± 61021.31127877299"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3560777.7630208335,
            "unit": "ns",
            "range": "± 16301.216537239443"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3399978.59375,
            "unit": "ns",
            "range": "± 13174.266724703983"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 24887281.697916668,
            "unit": "ns",
            "range": "± 260268.8955719123"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25368424.739583332,
            "unit": "ns",
            "range": "± 206112.8838923947"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 33278373.333333332,
            "unit": "ns",
            "range": "± 713352.7163914095"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 28185220.03125,
            "unit": "ns",
            "range": "± 91740.20683713075"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 453185.7278645833,
            "unit": "ns",
            "range": "± 22743.290873284368"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 477006.48486328125,
            "unit": "ns",
            "range": "± 23093.677211040726"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 960785.12109375,
            "unit": "ns",
            "range": "± 18276.0776995131"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4900050.153645833,
            "unit": "ns",
            "range": "± 45000.788538860994"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 44308700.05555556,
            "unit": "ns",
            "range": "± 304774.0675235287"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 440637437.3333333,
            "unit": "ns",
            "range": "± 2839798.521244832"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e8a8b9ba116782c2eb1892a7f3547aa7d19adec3",
          "message": "Merge pull request #250 from Chris-Wolfgang/release/v0.5.1-app\n\nRelease v0.5.1 (1/2): application, tests, docs",
          "timestamp": "2026-07-17T22:23:20-04:00",
          "tree_id": "bd546a2160a41bc1e66569c8d8ec1a8310deff38",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/e8a8b9ba116782c2eb1892a7f3547aa7d19adec3"
        },
        "date": 1784341710375,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3749449.7473958335,
            "unit": "ns",
            "range": "± 69201.64057643326"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3119639.5078125,
            "unit": "ns",
            "range": "± 21821.08302516674"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 347174.5149739583,
            "unit": "ns",
            "range": "± 9510.7763029054"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 436011.27880859375,
            "unit": "ns",
            "range": "± 5135.096819284473"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 364223.83154296875,
            "unit": "ns",
            "range": "± 1634.6698918253487"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 446829.12906901044,
            "unit": "ns",
            "range": "± 6064.282259177724"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3327193.8333333335,
            "unit": "ns",
            "range": "± 22345.675761506132"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3314842.0247395835,
            "unit": "ns",
            "range": "± 18626.260462451497"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3547442.78125,
            "unit": "ns",
            "range": "± 90080.82382969568"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3399701.93359375,
            "unit": "ns",
            "range": "± 18085.525073788736"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 32911552.25,
            "unit": "ns",
            "range": "± 186058.57248627086"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 33465323.8125,
            "unit": "ns",
            "range": "± 65666.99465113139"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 35767507.9047619,
            "unit": "ns",
            "range": "± 163320.43216396918"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 33425826.5625,
            "unit": "ns",
            "range": "± 123096.05022609631"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 230372.72509765625,
            "unit": "ns",
            "range": "± 723.8889769451989"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 366652.84130859375,
            "unit": "ns",
            "range": "± 2236.670662000557"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 515102.6608072917,
            "unit": "ns",
            "range": "± 14426.310903307836"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 623134.896484375,
            "unit": "ns",
            "range": "± 16365.596808778826"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3728490.1653645835,
            "unit": "ns",
            "range": "± 2120.9349192422123"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2955489.3450520835,
            "unit": "ns",
            "range": "± 13240.957178372199"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3407463.7083333335,
            "unit": "ns",
            "range": "± 11036.52075504809"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3292311.6575520835,
            "unit": "ns",
            "range": "± 8084.014035724093"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 25136426.572916668,
            "unit": "ns",
            "range": "± 276808.11050543335"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25040964.447916668,
            "unit": "ns",
            "range": "± 133924.38086172225"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 32239754.833333332,
            "unit": "ns",
            "range": "± 690005.0507018198"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 26773006.041666668,
            "unit": "ns",
            "range": "± 37052.5655036158"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 404361.7486979167,
            "unit": "ns",
            "range": "± 9339.672341961048"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 387082.7356770833,
            "unit": "ns",
            "range": "± 6790.104808911453"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 812925.3180338541,
            "unit": "ns",
            "range": "± 20012.695771489143"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4156164.7135416665,
            "unit": "ns",
            "range": "± 10253.205820652745"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 33813131.22222222,
            "unit": "ns",
            "range": "± 264706.60629278084"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 337832832,
            "unit": "ns",
            "range": "± 3743851.3876824756"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "884480cd13bc5115d6a0820a051b3e1559f80d6f",
          "message": "Merge pull request #252 from Chris-Wolfgang/chore/bump-packagevalidation-baseline-0.5.1\n\nchore: bump PackageValidation baseline to 0.5.1 (post-release)",
          "timestamp": "2026-07-18T08:15:15-04:00",
          "tree_id": "4514ebaa13beb2df00d51fe0948ea7f1cff9b0eb",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/884480cd13bc5115d6a0820a051b3e1559f80d6f"
        },
        "date": 1784377221498,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4073405.8411458335,
            "unit": "ns",
            "range": "± 40881.282471257065"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3082086.1640625,
            "unit": "ns",
            "range": "± 124181.38845446713"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 343517.51383463544,
            "unit": "ns",
            "range": "± 1613.126552148309"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 441918.8453776042,
            "unit": "ns",
            "range": "± 3092.4823569217897"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 369756.6207682292,
            "unit": "ns",
            "range": "± 1305.3922983380019"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 450324.07470703125,
            "unit": "ns",
            "range": "± 3981.9401994565733"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3317033.9908854165,
            "unit": "ns",
            "range": "± 27801.847048530984"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3550757.0716145835,
            "unit": "ns",
            "range": "± 13730.257013126884"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3538449.3776041665,
            "unit": "ns",
            "range": "± 17732.436039915337"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3606060.84375,
            "unit": "ns",
            "range": "± 34710.656898313726"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 34220385.6,
            "unit": "ns",
            "range": "± 39906.89272811708"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 35228778.35555556,
            "unit": "ns",
            "range": "± 90547.11305785856"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 35497371.37777778,
            "unit": "ns",
            "range": "± 266051.1315270319"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 36252677.4,
            "unit": "ns",
            "range": "± 693366.9161365232"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 226853.24055989584,
            "unit": "ns",
            "range": "± 925.6691401387747"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 360726.2223307292,
            "unit": "ns",
            "range": "± 1181.5232261397302"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 681217.6139322916,
            "unit": "ns",
            "range": "± 29498.13236806126"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 764119.4889322916,
            "unit": "ns",
            "range": "± 6083.00875207952"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3387589.7955729165,
            "unit": "ns",
            "range": "± 10998.588758492671"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2915973.1276041665,
            "unit": "ns",
            "range": "± 10153.127177981612"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3817481.6484375,
            "unit": "ns",
            "range": "± 108967.4679609722"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3443941.9947916665,
            "unit": "ns",
            "range": "± 14549.726482352795"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 26450881.270833332,
            "unit": "ns",
            "range": "± 336353.5887051081"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 26368939.572916668,
            "unit": "ns",
            "range": "± 1134496.8417194162"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 32677571.291666668,
            "unit": "ns",
            "range": "± 135983.48116571593"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 28829014.489583332,
            "unit": "ns",
            "range": "± 248587.4847409781"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 489189.23909505206,
            "unit": "ns",
            "range": "± 1545.5836988812953"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 477730.591796875,
            "unit": "ns",
            "range": "± 12724.612069628583"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 918924.2132161459,
            "unit": "ns",
            "range": "± 39400.200594862974"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4168493.8802083335,
            "unit": "ns",
            "range": "± 33210.36250073456"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 36120215.52380952,
            "unit": "ns",
            "range": "± 298160.64243379293"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 355310134.3333333,
            "unit": "ns",
            "range": "± 4483893.507081355"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d23eb724cfbcbc87e059ac449ddd5b07dee29014",
          "message": "Merge pull request #259 from Chris-Wolfgang/vNext\n\nRelease v0.6.0",
          "timestamp": "2026-07-20T09:16:46-04:00",
          "tree_id": "4b21e1f6cc205c67ef1afd7fa0ca1b8d85776fb7",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/d23eb724cfbcbc87e059ac449ddd5b07dee29014"
        },
        "date": 1784553725157,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4049116.78125,
            "unit": "ns",
            "range": "± 23939.984647497673"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3172788.875,
            "unit": "ns",
            "range": "± 12795.276521388832"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 341047.6256510417,
            "unit": "ns",
            "range": "± 2978.266551620133"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 448602.70524088544,
            "unit": "ns",
            "range": "± 5044.874506606099"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 384801.2041015625,
            "unit": "ns",
            "range": "± 343.15106834895363"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 447472.0654296875,
            "unit": "ns",
            "range": "± 11901.67576244638"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3544415.6614583335,
            "unit": "ns",
            "range": "± 14669.932569985811"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3652788.2486979165,
            "unit": "ns",
            "range": "± 11306.084282003578"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3633642.90625,
            "unit": "ns",
            "range": "± 20873.835662011777"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3551423.54296875,
            "unit": "ns",
            "range": "± 5032.535529980828"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 36134596.166666664,
            "unit": "ns",
            "range": "± 77998.10863498208"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 34857660.00000001,
            "unit": "ns",
            "range": "± 125171.9841228771"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 37156954.52380953,
            "unit": "ns",
            "range": "± 99734.92202942909"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 37258349.428571425,
            "unit": "ns",
            "range": "± 53830.65947245982"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 240374.73868815103,
            "unit": "ns",
            "range": "± 2214.2334568256206"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 345121.13623046875,
            "unit": "ns",
            "range": "± 1696.6772445675526"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 646742.3863932291,
            "unit": "ns",
            "range": "± 13241.178729041882"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 781208.5393880209,
            "unit": "ns",
            "range": "± 9870.92144626151"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3311178.9440104165,
            "unit": "ns",
            "range": "± 14517.436305463822"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2870681.3541666665,
            "unit": "ns",
            "range": "± 10543.09373912901"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3885374.1484375,
            "unit": "ns",
            "range": "± 52040.43429508006"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3494163.6354166665,
            "unit": "ns",
            "range": "± 64347.15744674224"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 26623723.541666668,
            "unit": "ns",
            "range": "± 522910.7548742673"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25610028.395833332,
            "unit": "ns",
            "range": "± 285817.9333359745"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 33424685.266666666,
            "unit": "ns",
            "range": "± 667833.0902589569"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 28223727.885416668,
            "unit": "ns",
            "range": "± 132740.7633183206"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 455809.25732421875,
            "unit": "ns",
            "range": "± 24744.04490919939"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 509192.7399088542,
            "unit": "ns",
            "range": "± 8237.884707967332"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 917263.6412760416,
            "unit": "ns",
            "range": "± 19848.02122626411"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4116114.3385416665,
            "unit": "ns",
            "range": "± 30440.510443826475"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 35567656.800000004,
            "unit": "ns",
            "range": "± 156680.69636510135"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 361257537,
            "unit": "ns",
            "range": "± 1442566.2386954715"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "32d0645e09f7c44877aa3df9a86326b6ab182a5c",
          "message": "Merge pull request #260 from Chris-Wolfgang/chore/bump-packagevalidation-baseline-0.6.0\n\nchore: bump PackageValidation baseline to 0.6.0 (post-release)",
          "timestamp": "2026-07-20T15:53:21-04:00",
          "tree_id": "953f6d21abe9ce410ca16f6b740e926f119b5288",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/32d0645e09f7c44877aa3df9a86326b6ab182a5c"
        },
        "date": 1784577507910,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3765677.85546875,
            "unit": "ns",
            "range": "± 43008.71493335948"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3145605.2825520835,
            "unit": "ns",
            "range": "± 47145.0955292289"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 335121.34554036456,
            "unit": "ns",
            "range": "± 1528.5611502208906"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 455402.6321614583,
            "unit": "ns",
            "range": "± 675.1315757957645"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 365432.5068359375,
            "unit": "ns",
            "range": "± 668.8056294309608"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 466544.84326171875,
            "unit": "ns",
            "range": "± 2658.4918572576194"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3266653.6328125,
            "unit": "ns",
            "range": "± 13902.152641245926"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3436143.5729166665,
            "unit": "ns",
            "range": "± 39710.40848414206"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3539058.6809895835,
            "unit": "ns",
            "range": "± 48190.07546294215"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3392567.46484375,
            "unit": "ns",
            "range": "± 13874.469101881145"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 36267555,
            "unit": "ns",
            "range": "± 239111.24665648106"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 33925756.4,
            "unit": "ns",
            "range": "± 161632.76508523227"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 36194776.166666664,
            "unit": "ns",
            "range": "± 108700.92009751835"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 34250379.93333334,
            "unit": "ns",
            "range": "± 131679.89849727732"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 227780.7781575521,
            "unit": "ns",
            "range": "± 749.8036556340866"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 358091.1650390625,
            "unit": "ns",
            "range": "± 1221.7398152486935"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 513812.2451171875,
            "unit": "ns",
            "range": "± 8779.226530148528"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 648353.2744140625,
            "unit": "ns",
            "range": "± 3541.874891705004"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3548836.8450520835,
            "unit": "ns",
            "range": "± 27215.518492351297"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2901378.96484375,
            "unit": "ns",
            "range": "± 103542.34991916006"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3399237.1770833335,
            "unit": "ns",
            "range": "± 29176.884745358424"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3218243.79296875,
            "unit": "ns",
            "range": "± 34421.75052402432"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 24889891.71875,
            "unit": "ns",
            "range": "± 24468.89226485223"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 26104561.208333332,
            "unit": "ns",
            "range": "± 854035.4384259557"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 43261684.88888889,
            "unit": "ns",
            "range": "± 601043.4373305643"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 27197966.46875,
            "unit": "ns",
            "range": "± 66332.14582800303"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 394030.86474609375,
            "unit": "ns",
            "range": "± 10853.903405593217"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 411652.59554036456,
            "unit": "ns",
            "range": "± 10546.057820766886"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 867948.3551432291,
            "unit": "ns",
            "range": "± 8319.741898603166"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 3932029.3515625,
            "unit": "ns",
            "range": "± 27241.867942321383"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 35035625.45238095,
            "unit": "ns",
            "range": "± 9107.907666858393"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 342383306.3333333,
            "unit": "ns",
            "range": "± 2371016.645941005"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f1e29ce962869d66c8f8e6d2b92ba748f133e933",
          "message": "Merge pull request #271 from Chris-Wolfgang/dependabot/nuget/dotnet-dependencies-8f606db41f\n\nBump the dotnet-dependencies group with 3 updates",
          "timestamp": "2026-07-24T18:30:17-04:00",
          "tree_id": "339905e2a765ff449001617ecd9088872b85c236",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/f1e29ce962869d66c8f8e6d2b92ba748f133e933"
        },
        "date": 1784932482917,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 2752812.453125,
            "unit": "ns",
            "range": "± 506015.49566114065"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 1978183.3671875,
            "unit": "ns",
            "range": "± 1189.1062482455886"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 214705.5908203125,
            "unit": "ns",
            "range": "± 8776.023351898182"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 224750.3380533854,
            "unit": "ns",
            "range": "± 10993.434285958805"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 201137.92154947916,
            "unit": "ns",
            "range": "± 1028.9711266356856"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 238500.83585611978,
            "unit": "ns",
            "range": "± 7135.807319883076"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 1923858.7473958333,
            "unit": "ns",
            "range": "± 11358.094487205353"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 1930519.4921875,
            "unit": "ns",
            "range": "± 13553.83058211983"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 1999853.453125,
            "unit": "ns",
            "range": "± 11347.40275596877"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 1984771.1341145833,
            "unit": "ns",
            "range": "± 9584.489141577451"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 18956459.46875,
            "unit": "ns",
            "range": "± 22566.61774952818"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 18757441.229166668,
            "unit": "ns",
            "range": "± 136979.06332613537"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 20073491.583333332,
            "unit": "ns",
            "range": "± 2253.7418835937233"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 19085486.052083332,
            "unit": "ns",
            "range": "± 109477.31890069248"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 152318.61751302084,
            "unit": "ns",
            "range": "± 676.1961596454936"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 200085.32076009116,
            "unit": "ns",
            "range": "± 968.6808186226051"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 809089.54296875,
            "unit": "ns",
            "range": "± 499492.51049381465"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 521052.81754557294,
            "unit": "ns",
            "range": "± 20075.26151546153"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2054171.70703125,
            "unit": "ns",
            "range": "± 64666.79875149183"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2024940.5611979167,
            "unit": "ns",
            "range": "± 273691.76318546175"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3872078.7096354165,
            "unit": "ns",
            "range": "± 1534534.0409544867"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3450002.0416666665,
            "unit": "ns",
            "range": "± 459133.2073157485"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 18572796.239583332,
            "unit": "ns",
            "range": "± 19700.95475176736"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 18832058.479166668,
            "unit": "ns",
            "range": "± 499832.3599851011"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 45271997.481481485,
            "unit": "ns",
            "range": "± 11757010.666282792"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 35936038.44444444,
            "unit": "ns",
            "range": "± 3339433.094041724"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 272660.68766276044,
            "unit": "ns",
            "range": "± 2241.6252697429504"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 272648.0606282552,
            "unit": "ns",
            "range": "± 7435.4391158498875"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 501278.6800130208,
            "unit": "ns",
            "range": "± 5456.447772018115"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 2083944.6380208333,
            "unit": "ns",
            "range": "± 19351.794103059863"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 18705086.34375,
            "unit": "ns",
            "range": "± 17884.122134657428"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 195044626.44444442,
            "unit": "ns",
            "range": "± 754584.9550835806"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bfa6ced071e01e9eba96e5b9c133f49efb35ede1",
          "message": "Merge pull request #273 from Chris-Wolfgang/release/0.7.0-to-main\n\nrelease: 0.7.0 → main (pipeline extensions + metrics)",
          "timestamp": "2026-07-24T19:37:50-04:00",
          "tree_id": "67de77bff363ab492b236cd2a47f288ff9d2b515",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/bfa6ced071e01e9eba96e5b9c133f49efb35ede1"
        },
        "date": 1784936595255,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3791596.9205729165,
            "unit": "ns",
            "range": "± 12099.429147960556"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3305756.48828125,
            "unit": "ns",
            "range": "± 89236.15174457082"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 347617.8922526042,
            "unit": "ns",
            "range": "± 297.7427120879589"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 440581.4729817708,
            "unit": "ns",
            "range": "± 3793.247412570934"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 354778.4775390625,
            "unit": "ns",
            "range": "± 416.01359800806665"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 421450.0927734375,
            "unit": "ns",
            "range": "± 14794.911171882706"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3475583.26171875,
            "unit": "ns",
            "range": "± 2150.75267422572"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3558995.4114583335,
            "unit": "ns",
            "range": "± 77849.7913224835"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3647018.94921875,
            "unit": "ns",
            "range": "± 19466.6231472645"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3537320.5416666665,
            "unit": "ns",
            "range": "± 14967.294570018394"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 34283835.64444444,
            "unit": "ns",
            "range": "± 40025.557734878894"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 34319368.37777778,
            "unit": "ns",
            "range": "± 179863.14247971337"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 36117375.071428575,
            "unit": "ns",
            "range": "± 9999.938778383728"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 35401057.26666667,
            "unit": "ns",
            "range": "± 100351.18335952949"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 228380.0888671875,
            "unit": "ns",
            "range": "± 581.1156331958459"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 307453.84977213544,
            "unit": "ns",
            "range": "± 2367.0577178211242"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 471834.4524739583,
            "unit": "ns",
            "range": "± 48553.83965382651"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 633517.2906901041,
            "unit": "ns",
            "range": "± 8343.159029779988"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3075619.4205729165,
            "unit": "ns",
            "range": "± 19680.58113563724"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2972525.7747395835,
            "unit": "ns",
            "range": "± 12156.37034196208"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3149362.8802083335,
            "unit": "ns",
            "range": "± 46942.8247960422"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3135469.0078125,
            "unit": "ns",
            "range": "± 29192.912437473075"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 26104727.520833332,
            "unit": "ns",
            "range": "± 356581.52296767646"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 26383137.510416668,
            "unit": "ns",
            "range": "± 128420.14845030499"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 29420314.020833332,
            "unit": "ns",
            "range": "± 449047.5171458081"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 25631279.010416668,
            "unit": "ns",
            "range": "± 42790.911984967184"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 359860.0888671875,
            "unit": "ns",
            "range": "± 12458.233786088593"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 379275.2506510417,
            "unit": "ns",
            "range": "± 6905.2197582285435"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 839407.5481770834,
            "unit": "ns",
            "range": "± 28121.372271604356"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4360200.221354167,
            "unit": "ns",
            "range": "± 21573.291875476556"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 35097570.6,
            "unit": "ns",
            "range": "± 130295.53540660466"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 351939207.3333333,
            "unit": "ns",
            "range": "± 2269544.557539317"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4e1e255c8bc3bc7cef4a6bbca09f018c01d3d6d7",
          "message": "Merge pull request #290 from Chris-Wolfgang/release/0.8.0-to-main\n\nrelease: 0.8.0 to main (non-protected)",
          "timestamp": "2026-08-09T14:55:47-04:00",
          "tree_id": "0636046048c7ccd00d4647459344e8bf0a8b383b",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/4e1e255c8bc3bc7cef4a6bbca09f018c01d3d6d7"
        },
        "date": 1786302055459,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4351729.838541667,
            "unit": "ns",
            "range": "± 35747.610009894575"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3329690.33984375,
            "unit": "ns",
            "range": "± 186381.37876506898"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 371232.80517578125,
            "unit": "ns",
            "range": "± 3599.338263944914"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 481710.15804036456,
            "unit": "ns",
            "range": "± 3087.579830127618"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 407554.8427734375,
            "unit": "ns",
            "range": "± 616.1470998253036"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 490947.7291666667,
            "unit": "ns",
            "range": "± 12126.607175873218"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3578386.5364583335,
            "unit": "ns",
            "range": "± 23382.616416369492"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3730978.5598958335,
            "unit": "ns",
            "range": "± 2508.0581503803473"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3774314.0364583335,
            "unit": "ns",
            "range": "± 25281.357662755392"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3843033.7473958335,
            "unit": "ns",
            "range": "± 2348.8904643930578"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 35966531.78571429,
            "unit": "ns",
            "range": "± 86648.46245420806"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 36455493.30952381,
            "unit": "ns",
            "range": "± 22091.83645676289"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 39861893.43589744,
            "unit": "ns",
            "range": "± 356507.2374974303"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 36824696,
            "unit": "ns",
            "range": "± 245392.84249868992"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 232469.47176106772,
            "unit": "ns",
            "range": "± 586.0524071828037"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 364195.1875,
            "unit": "ns",
            "range": "± 508.5679602072608"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 639750.3889973959,
            "unit": "ns",
            "range": "± 29751.315115397272"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 672916.4788411459,
            "unit": "ns",
            "range": "± 26454.019683688897"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3401587.9713541665,
            "unit": "ns",
            "range": "± 17738.281138261696"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2880153.5377604165,
            "unit": "ns",
            "range": "± 44195.920256743135"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3924861.4817708335,
            "unit": "ns",
            "range": "± 158592.04467453886"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3698084.9375,
            "unit": "ns",
            "range": "± 64515.83370716007"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 26397590.739583332,
            "unit": "ns",
            "range": "± 672902.0515125142"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25957533.84375,
            "unit": "ns",
            "range": "± 119981.68017632356"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 34722464.333333336,
            "unit": "ns",
            "range": "± 870450.2215789143"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 29808241.010416668,
            "unit": "ns",
            "range": "± 631533.8470110934"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 519386.2132161458,
            "unit": "ns",
            "range": "± 6479.824527627439"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 555290.4371744791,
            "unit": "ns",
            "range": "± 9802.790863727034"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 987351.4817708334,
            "unit": "ns",
            "range": "± 16533.267742748143"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4994949.986979167,
            "unit": "ns",
            "range": "± 50521.06420067544"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 37776745.11904762,
            "unit": "ns",
            "range": "± 200103.36497341972"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 360579888.3333333,
            "unit": "ns",
            "range": "± 2311830.302814273"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4eda8c307f2f733372cfce7e26a8c47e0dd96a5f",
          "message": "Merge pull request #292 from Chris-Wolfgang/chore/baseline-0.8.0\n\nchore: bump PackageValidation baseline to 0.8.0 (post-release)",
          "timestamp": "2026-08-09T16:30:04-04:00",
          "tree_id": "420a84b9958f2892465a69b45e4c9f44e2e37df9",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/4eda8c307f2f733372cfce7e26a8c47e0dd96a5f"
        },
        "date": 1786307710924,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3362960.765625,
            "unit": "ns",
            "range": "± 25497.812862523377"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2805405.62890625,
            "unit": "ns",
            "range": "± 8757.416943015172"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 268490.7177734375,
            "unit": "ns",
            "range": "± 91.62070253736334"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 366718.9905598958,
            "unit": "ns",
            "range": "± 18373.284044522818"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 286370.33479817706,
            "unit": "ns",
            "range": "± 381.084728521234"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 374043.26708984375,
            "unit": "ns",
            "range": "± 9168.433042485063"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2756450.5481770835,
            "unit": "ns",
            "range": "± 79955.24393953366"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2818432.5325520835,
            "unit": "ns",
            "range": "± 11874.465512694816"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2813945.9518229165,
            "unit": "ns",
            "range": "± 10292.211447299687"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2877633.2591145835,
            "unit": "ns",
            "range": "± 18721.685347051796"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 27030985.072916668,
            "unit": "ns",
            "range": "± 71641.19640620223"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 27151704.395833332,
            "unit": "ns",
            "range": "± 61381.968699115794"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 28927291.729166668,
            "unit": "ns",
            "range": "± 676493.3924344791"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 27429957.6875,
            "unit": "ns",
            "range": "± 121819.42916594783"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 197465.3250325521,
            "unit": "ns",
            "range": "± 240.04958285183116"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 291571.3466796875,
            "unit": "ns",
            "range": "± 3429.11227790651"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 744117.2623697916,
            "unit": "ns",
            "range": "± 175481.1745809675"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 1255687.265625,
            "unit": "ns",
            "range": "± 375406.43691150914"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2888846.2825520835,
            "unit": "ns",
            "range": "± 23520.58720633863"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2420868.90234375,
            "unit": "ns",
            "range": "± 52852.55713635124"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 4674662.640625,
            "unit": "ns",
            "range": "± 39319.71652710833"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 4608392.114583333,
            "unit": "ns",
            "range": "± 116591.90735816765"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 24410764.15625,
            "unit": "ns",
            "range": "± 205687.34471546527"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 22792267.291666668,
            "unit": "ns",
            "range": "± 196733.6562295397"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 50331336.48484849,
            "unit": "ns",
            "range": "± 469470.1997561117"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 46142327.96969697,
            "unit": "ns",
            "range": "± 416030.97318397614"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 401798.3531901042,
            "unit": "ns",
            "range": "± 4833.1078165080435"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 405612.6175130208,
            "unit": "ns",
            "range": "± 9471.070184951164"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 759315.7568359375,
            "unit": "ns",
            "range": "± 10748.356182850119"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 3037639.2591145835,
            "unit": "ns",
            "range": "± 6784.937558078762"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 29577927.760416668,
            "unit": "ns",
            "range": "± 531933.4235946904"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 281360592,
            "unit": "ns",
            "range": "± 1715538.5248661716"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dddc232984c17b1dc1dcbe41a1d30db8f49105ff",
          "message": "Merge pull request #305 from Chris-Wolfgang/vNext\n\nRelease 0.9.0",
          "timestamp": "2026-08-12T20:34:49-04:00",
          "tree_id": "d0e6185ffb52ac3801b1a904eed2ae758a6d07c4",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/dddc232984c17b1dc1dcbe41a1d30db8f49105ff"
        },
        "date": 1786581593498,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4421414.700520833,
            "unit": "ns",
            "range": "± 15605.472236103986"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3314960.1484375,
            "unit": "ns",
            "range": "± 6120.14835100446"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 379623.55712890625,
            "unit": "ns",
            "range": "± 1495.8027225408816"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 491121.0104166667,
            "unit": "ns",
            "range": "± 5800.764198158686"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 414345.5078125,
            "unit": "ns",
            "range": "± 290.5308262851773"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 513426.9322916667,
            "unit": "ns",
            "range": "± 17777.84209500495"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3857465.6705729165,
            "unit": "ns",
            "range": "± 27739.93887548893"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3915647.390625,
            "unit": "ns",
            "range": "± 13125.95835704786"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3955123.1888020835,
            "unit": "ns",
            "range": "± 37209.315935019375"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3780340.0416666665,
            "unit": "ns",
            "range": "± 18297.816359410906"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 38628590,
            "unit": "ns",
            "range": "± 52694.14238939305"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 36717457.47619048,
            "unit": "ns",
            "range": "± 66993.05481039174"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 39334068.51282051,
            "unit": "ns",
            "range": "± 173822.64901616352"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 37826469.047619045,
            "unit": "ns",
            "range": "± 116055.12156897402"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 244680.15185546875,
            "unit": "ns",
            "range": "± 2203.5002929348316"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 343726.45198567706,
            "unit": "ns",
            "range": "± 3865.7841702144065"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 594934.939453125,
            "unit": "ns",
            "range": "± 1859.1206244160264"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 708132.3219401041,
            "unit": "ns",
            "range": "± 9825.495067657188"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3417466.9713541665,
            "unit": "ns",
            "range": "± 14784.202728882945"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2818039.6640625,
            "unit": "ns",
            "range": "± 64537.49039863948"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3601587.96875,
            "unit": "ns",
            "range": "± 30634.56596385864"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3241722.2955729165,
            "unit": "ns",
            "range": "± 15849.166222062768"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 25448233.760416668,
            "unit": "ns",
            "range": "± 825156.543399554"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 24400489.520833332,
            "unit": "ns",
            "range": "± 286097.56652645225"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 35432997.222222224,
            "unit": "ns",
            "range": "± 2038446.0181774728"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 28808807.8125,
            "unit": "ns",
            "range": "± 171255.53544360024"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 461547.21826171875,
            "unit": "ns",
            "range": "± 15064.66822254371"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 452554.7932942708,
            "unit": "ns",
            "range": "± 17361.0958360291"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 935058.9137369791,
            "unit": "ns",
            "range": "± 7658.825044434848"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4217155.380208333,
            "unit": "ns",
            "range": "± 5726.382066384566"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 37204816.61904762,
            "unit": "ns",
            "range": "± 82987.22383074307"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 348177640.6666667,
            "unit": "ns",
            "range": "± 3230451.977591423"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5d974c50e35a937754f36448759dd50bd9c4e5fd",
          "message": "Merge pull request #312 from Chris-Wolfgang/chore/baseline-0.9.0\n\nBump PackageValidationBaselineVersion to 0.9.0",
          "timestamp": "2026-08-13T20:18:35-04:00",
          "tree_id": "55fa2e5ee971a68b019e9fecf87499728e1533bc",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/5d974c50e35a937754f36448759dd50bd9c4e5fd"
        },
        "date": 1786667030364,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3793191.140625,
            "unit": "ns",
            "range": "± 12836.17673807325"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3170625.1002604165,
            "unit": "ns",
            "range": "± 6045.114851186118"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 346099.0670572917,
            "unit": "ns",
            "range": "± 1163.0202719036386"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 461538.146484375,
            "unit": "ns",
            "range": "± 1885.4653060025562"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 400194.20784505206,
            "unit": "ns",
            "range": "± 6144.678294210699"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 503375.7467447917,
            "unit": "ns",
            "range": "± 33078.26101730927"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3485196.2565104165,
            "unit": "ns",
            "range": "± 24542.399853301762"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3524402.625,
            "unit": "ns",
            "range": "± 60556.1035576289"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3672296.5286458335,
            "unit": "ns",
            "range": "± 22588.63308013142"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3546439.2721354165,
            "unit": "ns",
            "range": "± 29214.154208555337"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 35037045.91111111,
            "unit": "ns",
            "range": "± 281564.7714698033"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 34411291.16666667,
            "unit": "ns",
            "range": "± 48253.02102873665"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 36936991.9047619,
            "unit": "ns",
            "range": "± 222677.69440808252"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 35092212.08888889,
            "unit": "ns",
            "range": "± 128876.56185981008"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 244754.59049479166,
            "unit": "ns",
            "range": "± 1278.943193383297"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 356055.97477213544,
            "unit": "ns",
            "range": "± 979.5809936132578"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 539460.650390625,
            "unit": "ns",
            "range": "± 1084.9752320288508"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 635311.6617838541,
            "unit": "ns",
            "range": "± 14999.864454618337"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3497464.2252604165,
            "unit": "ns",
            "range": "± 12164.202572188166"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2882755.984375,
            "unit": "ns",
            "range": "± 18964.93063574853"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3448996.9166666665,
            "unit": "ns",
            "range": "± 28376.072251345755"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3322987.3268229165,
            "unit": "ns",
            "range": "± 192729.45442571607"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 24500624.958333332,
            "unit": "ns",
            "range": "± 70783.76687619781"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 26184710.854166668,
            "unit": "ns",
            "range": "± 1264130.4538040003"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 35266636,
            "unit": "ns",
            "range": "± 807974.0847721827"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 26695093.729166668,
            "unit": "ns",
            "range": "± 97172.13367964007"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 442645.9296875,
            "unit": "ns",
            "range": "± 11424.036879993058"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 434031.0833333333,
            "unit": "ns",
            "range": "± 32844.97046252255"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 890386.4287109375,
            "unit": "ns",
            "range": "± 11365.118422192305"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4133760.6380208335,
            "unit": "ns",
            "range": "± 157637.3592071018"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 35636331.666666664,
            "unit": "ns",
            "range": "± 276745.5077542452"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 344233828.3333333,
            "unit": "ns",
            "range": "± 1608669.6420335448"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cb20dc599c02644a79a7f49b9899feb50f4218d6",
          "message": "Merge pull request #314 from Chris-Wolfgang/chore/security-scorecard\n\nchore(security): SHA-pin GitHub Actions across every workflow (#307)",
          "timestamp": "2026-08-13T20:40:20-04:00",
          "tree_id": "2ef3d8e19802cbaab8f0818e67755933e1171999",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/cb20dc599c02644a79a7f49b9899feb50f4218d6"
        },
        "date": 1786668311771,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 1820775.0891927083,
            "unit": "ns",
            "range": "± 19407.657899732243"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 1691874.6555989583,
            "unit": "ns",
            "range": "± 47954.93013027954"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 161999.24617513022,
            "unit": "ns",
            "range": "± 1309.0280387997973"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 228297.09529622397,
            "unit": "ns",
            "range": "± 1860.0540682109981"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 186868.13273111978,
            "unit": "ns",
            "range": "± 7486.120500214523"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 249957.02604166666,
            "unit": "ns",
            "range": "± 16999.478797843312"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 1630498.9700520833,
            "unit": "ns",
            "range": "± 43411.51812019009"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 1799405.736328125,
            "unit": "ns",
            "range": "± 41546.9658759324"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 1711654.9303385417,
            "unit": "ns",
            "range": "± 67693.12958351587"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 1640648.2141927083,
            "unit": "ns",
            "range": "± 7001.512611512468"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 15984103.96875,
            "unit": "ns",
            "range": "± 69158.70311947002"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 16317229.833333334,
            "unit": "ns",
            "range": "± 113925.83763006204"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 17990205.427083332,
            "unit": "ns",
            "range": "± 126773.43221021409"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 16256165.208333334,
            "unit": "ns",
            "range": "± 50760.243797360876"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 123815.20955403645,
            "unit": "ns",
            "range": "± 2236.0099830432887"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 201067.5303955078,
            "unit": "ns",
            "range": "± 622.0296527107561"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 566268.6640625,
            "unit": "ns",
            "range": "± 87413.80394078506"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 1019832.9860026041,
            "unit": "ns",
            "range": "± 333710.52080361266"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 1904272.8046875,
            "unit": "ns",
            "range": "± 15352.720703214822"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 1620342.275390625,
            "unit": "ns",
            "range": "± 17682.543869209963"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3893164.1927083335,
            "unit": "ns",
            "range": "± 1473955.660656981"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3161843.3411458335,
            "unit": "ns",
            "range": "± 59664.60216742587"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 14108920.817708334,
            "unit": "ns",
            "range": "± 257702.12868198793"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 14995821.296875,
            "unit": "ns",
            "range": "± 253579.43373773096"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 63157645.11111111,
            "unit": "ns",
            "range": "± 15510082.691658"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 31677634.333333332,
            "unit": "ns",
            "range": "± 3564741.2071892917"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 217907.70987955728,
            "unit": "ns",
            "range": "± 669.0920041228111"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 222149.16935221353,
            "unit": "ns",
            "range": "± 1948.1150059551717"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 451237.0651041667,
            "unit": "ns",
            "range": "± 12396.121672911337"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 2161418.13671875,
            "unit": "ns",
            "range": "± 7521.013526645918"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 18176952.114583332,
            "unit": "ns",
            "range": "± 215196.42653781417"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 160499592,
            "unit": "ns",
            "range": "± 6640978.835064325"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8f4301ed5942798b1125062f66cc7d3800c08887",
          "message": "Merge pull request #315 from Chris-Wolfgang/vNext\n\nRelease 0.10.0",
          "timestamp": "2026-08-13T21:24:12-04:00",
          "tree_id": "0839c9038fe96ee12c9e95213138128815dec77f",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/8f4301ed5942798b1125062f66cc7d3800c08887"
        },
        "date": 1786670965944,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3836845.7760416665,
            "unit": "ns",
            "range": "± 43203.632318751625"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3192540.46875,
            "unit": "ns",
            "range": "± 101840.36818084118"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 348675.46500651044,
            "unit": "ns",
            "range": "± 1515.8874899341338"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 459387.19189453125,
            "unit": "ns",
            "range": "± 3673.301044358918"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 390714.8515625,
            "unit": "ns",
            "range": "± 1021.9164437950103"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 459589.4521484375,
            "unit": "ns",
            "range": "± 7419.329607130369"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3435945.35546875,
            "unit": "ns",
            "range": "± 19380.905675217735"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3749242.1067708335,
            "unit": "ns",
            "range": "± 42798.43444771448"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3701761.5911458335,
            "unit": "ns",
            "range": "± 50965.08399251322"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3540199.0611979165,
            "unit": "ns",
            "range": "± 35175.36944867949"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 34388355.4,
            "unit": "ns",
            "range": "± 212220.65644748157"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 37867624.85714286,
            "unit": "ns",
            "range": "± 138790.25644370227"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 36626334.21428571,
            "unit": "ns",
            "range": "± 101819.15720583637"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 35243310.08888889,
            "unit": "ns",
            "range": "± 35494.086485895365"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 225180.37312825522,
            "unit": "ns",
            "range": "± 267.2591955960264"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 356156.5009765625,
            "unit": "ns",
            "range": "± 2355.2685808068454"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 513133.4781901042,
            "unit": "ns",
            "range": "± 11871.818355064133"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 624105.4052734375,
            "unit": "ns",
            "range": "± 22978.05703702646"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3498499.2526041665,
            "unit": "ns",
            "range": "± 30105.37306356546"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3272664.59375,
            "unit": "ns",
            "range": "± 30430.146358661525"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3527429.0520833335,
            "unit": "ns",
            "range": "± 36774.18870469406"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3219588.8424479165,
            "unit": "ns",
            "range": "± 49090.11855071742"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 25027788.75,
            "unit": "ns",
            "range": "± 465150.6002087985"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25346618.8125,
            "unit": "ns",
            "range": "± 599650.3025088018"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 33817540.333333336,
            "unit": "ns",
            "range": "± 1947768.5113630889"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 26599817.34375,
            "unit": "ns",
            "range": "± 376752.2657859248"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 433605.1790364583,
            "unit": "ns",
            "range": "± 5486.825252713228"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 413873.2373046875,
            "unit": "ns",
            "range": "± 21088.890324239404"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 850109.8043619791,
            "unit": "ns",
            "range": "± 12319.225273850265"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4456316.0859375,
            "unit": "ns",
            "range": "± 35220.09275217922"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 35680107.61904762,
            "unit": "ns",
            "range": "± 95373.3198884384"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 343714596.3333333,
            "unit": "ns",
            "range": "± 3980848.53096351"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9980d6756a323efe646d2be857fe76c25f5459cd",
          "message": "Merge pull request #317 from Chris-Wolfgang/chore/baseline-0.10.0\n\nchore(release): advance PackageValidation baseline to 0.10.0",
          "timestamp": "2026-08-14T14:36:10-04:00",
          "tree_id": "66b295befecef6f518500633708c6061aa0cb9e9",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/9980d6756a323efe646d2be857fe76c25f5459cd"
        },
        "date": 1786732886581,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4249550.40625,
            "unit": "ns",
            "range": "± 24850.441277192716"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3047700.9153645835,
            "unit": "ns",
            "range": "± 60907.566267660455"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 358011.36832682294,
            "unit": "ns",
            "range": "± 1612.2297653612168"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 465191.7493489583,
            "unit": "ns",
            "range": "± 4070.1046827803993"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 420838.583984375,
            "unit": "ns",
            "range": "± 1557.0803092523283"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 483153.8313802083,
            "unit": "ns",
            "range": "± 12285.693508283803"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3680158.9296875,
            "unit": "ns",
            "range": "± 3644.261553565788"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3696334.3971354165,
            "unit": "ns",
            "range": "± 31014.992574932465"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3845026.75,
            "unit": "ns",
            "range": "± 9718.960758663414"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 4048424.5,
            "unit": "ns",
            "range": "± 22842.559980884052"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 37083863.78571429,
            "unit": "ns",
            "range": "± 76992.95797539354"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 38128568.307692304,
            "unit": "ns",
            "range": "± 93113.30869217034"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 40255613.48717948,
            "unit": "ns",
            "range": "± 77357.05732523679"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 38212139.38095238,
            "unit": "ns",
            "range": "± 557454.0325812228"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 237510.33829752603,
            "unit": "ns",
            "range": "± 1177.670924037645"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 354613.08772786456,
            "unit": "ns",
            "range": "± 245.22052802377124"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 631105.5514322916,
            "unit": "ns",
            "range": "± 9967.44974445571"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 677038.8668619791,
            "unit": "ns",
            "range": "± 36446.752037113234"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3421218.30859375,
            "unit": "ns",
            "range": "± 13392.814205201132"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2861578.3971354165,
            "unit": "ns",
            "range": "± 5373.021049903196"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3792610.3229166665,
            "unit": "ns",
            "range": "± 52426.73232238096"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3433353.7552083335,
            "unit": "ns",
            "range": "± 67531.36740803072"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 27079535.916666668,
            "unit": "ns",
            "range": "± 291335.15557707666"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25447497.552083332,
            "unit": "ns",
            "range": "± 110692.38395811341"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 34676334.222222224,
            "unit": "ns",
            "range": "± 2326108.930104194"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 28533337.375,
            "unit": "ns",
            "range": "± 496903.0545569275"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 476479.0432942708,
            "unit": "ns",
            "range": "± 13802.585726362297"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 475619.3753255208,
            "unit": "ns",
            "range": "± 6821.667945964056"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 919789.7125651041,
            "unit": "ns",
            "range": "± 38767.63940393384"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4718279.703125,
            "unit": "ns",
            "range": "± 22573.37621079346"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 36832469.88095238,
            "unit": "ns",
            "range": "± 144877.85233578648"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 378406649.3333333,
            "unit": "ns",
            "range": "± 2430788.62983813"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ef23872afb69cec21e2bcc0fa1c7ad52abf5328a",
          "message": "Merge pull request #318 from Chris-Wolfgang/dependabot/github_actions/github-actions-544df0f19e\n\nchore(deps): bump the github-actions group with 5 updates",
          "timestamp": "2026-08-17T21:30:01-04:00",
          "tree_id": "52535c7766a667dd2de30375e4db8183459b7f2e",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/ef23872afb69cec21e2bcc0fa1c7ad52abf5328a"
        },
        "date": 1787016921137,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4004628.1171875,
            "unit": "ns",
            "range": "± 21432.353869573566"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3139683.3307291665,
            "unit": "ns",
            "range": "± 11004.777272350688"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 355150.81852213544,
            "unit": "ns",
            "range": "± 3901.130127443608"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 472011.45654296875,
            "unit": "ns",
            "range": "± 1832.5218994360162"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 386745.76481119794,
            "unit": "ns",
            "range": "± 2415.700060330913"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 481677.9833984375,
            "unit": "ns",
            "range": "± 4480.636090316728"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3475571.3033854165,
            "unit": "ns",
            "range": "± 19230.625578911113"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3539091.4166666665,
            "unit": "ns",
            "range": "± 66994.10229410404"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3717811.80859375,
            "unit": "ns",
            "range": "± 5426.178094838363"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3592544.44921875,
            "unit": "ns",
            "range": "± 29012.264983672838"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 35920387.38095238,
            "unit": "ns",
            "range": "± 131512.97666542142"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 35512640.78571429,
            "unit": "ns",
            "range": "± 281086.13652199536"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 37417609.52380953,
            "unit": "ns",
            "range": "± 224850.98330743014"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 35699138.21428571,
            "unit": "ns",
            "range": "± 191497.44188975694"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 228588.455078125,
            "unit": "ns",
            "range": "± 1615.7480657998433"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 357803.0315755208,
            "unit": "ns",
            "range": "± 2503.5038392739266"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 507734.6416015625,
            "unit": "ns",
            "range": "± 9168.101646458244"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 642445.82421875,
            "unit": "ns",
            "range": "± 876.2691154800223"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3507255.7825520835,
            "unit": "ns",
            "range": "± 45871.842756607984"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3034596.9908854165,
            "unit": "ns",
            "range": "± 55811.11999580857"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3489171.5104166665,
            "unit": "ns",
            "range": "± 59758.95492134038"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3196102.1796875,
            "unit": "ns",
            "range": "± 19349.1644370745"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 25012838.5625,
            "unit": "ns",
            "range": "± 17591.848010313435"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25062894.78125,
            "unit": "ns",
            "range": "± 122109.10552417883"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 31312176.6875,
            "unit": "ns",
            "range": "± 224359.95857521254"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 27017150.28125,
            "unit": "ns",
            "range": "± 20033.821654662406"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 421524.6858723958,
            "unit": "ns",
            "range": "± 7690.66299796944"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 416147.90055338544,
            "unit": "ns",
            "range": "± 7341.039762609432"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 933376.5494791666,
            "unit": "ns",
            "range": "± 18730.36586455075"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4471605.783854167,
            "unit": "ns",
            "range": "± 26027.899375096473"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 36558417.5,
            "unit": "ns",
            "range": "± 237027.79800715"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 360533899.6666667,
            "unit": "ns",
            "range": "± 1801194.9788238732"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e295c7970e1a1a142c5eac0df4061e2ccacbba7c",
          "message": "Merge pull request #325 from Chris-Wolfgang/chore/release-0.10.1\n\nchore(release): 0.10.1",
          "timestamp": "2026-08-19T08:06:59-04:00",
          "tree_id": "789f8c81bd934518b34652f8f0dbee4fa7570f1b",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/e295c7970e1a1a142c5eac0df4061e2ccacbba7c"
        },
        "date": 1787141544618,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4071523.8828125,
            "unit": "ns",
            "range": "± 95585.30827268535"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3284296.9596354165,
            "unit": "ns",
            "range": "± 23959.197631034953"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 359822.22281901044,
            "unit": "ns",
            "range": "± 375.1654474729572"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 482512.7252604167,
            "unit": "ns",
            "range": "± 7466.421284777749"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 371770.6031901042,
            "unit": "ns",
            "range": "± 1108.9769980456153"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 485999.4778645833,
            "unit": "ns",
            "range": "± 4368.514725553721"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3559300.9947916665,
            "unit": "ns",
            "range": "± 2883.1510466870964"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3754803.1940104165,
            "unit": "ns",
            "range": "± 81441.63164544228"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3630195.1106770835,
            "unit": "ns",
            "range": "± 6060.875887783874"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3682606.9114583335,
            "unit": "ns",
            "range": "± 51536.2626635336"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 35978686.95238095,
            "unit": "ns",
            "range": "± 16489.306166072976"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 34951704.62222222,
            "unit": "ns",
            "range": "± 11355.583752759923"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 36719338.5952381,
            "unit": "ns",
            "range": "± 234838.2565848319"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 35401552.688888885,
            "unit": "ns",
            "range": "± 57314.768796815915"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 233862.1092122396,
            "unit": "ns",
            "range": "± 618.9259817968131"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 306984.53466796875,
            "unit": "ns",
            "range": "± 105.75702343945292"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 590600.271484375,
            "unit": "ns",
            "range": "± 11099.692603001551"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 697496.3531901041,
            "unit": "ns",
            "range": "± 10025.271782623844"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3279175.0455729165,
            "unit": "ns",
            "range": "± 8137.227404136787"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3017480.1315104165,
            "unit": "ns",
            "range": "± 68082.34700512172"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3317606.7213541665,
            "unit": "ns",
            "range": "± 95447.16671067708"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3269118.9934895835,
            "unit": "ns",
            "range": "± 29571.27749547276"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 27138211.677083332,
            "unit": "ns",
            "range": "± 528729.9252740691"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 26942660.197916668,
            "unit": "ns",
            "range": "± 259190.69929021585"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 28934854.197916668,
            "unit": "ns",
            "range": "± 268610.2085818611"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 26543932.458333332,
            "unit": "ns",
            "range": "± 215126.6304872713"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 354958.8430989583,
            "unit": "ns",
            "range": "± 7900.226117569149"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 364635.48225911456,
            "unit": "ns",
            "range": "± 5760.99002430371"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 839635.6041666666,
            "unit": "ns",
            "range": "± 9894.331592314204"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4629795.776041667,
            "unit": "ns",
            "range": "± 9546.555861499568"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 37736983.92857143,
            "unit": "ns",
            "range": "± 90974.92723326056"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 358148390.3333333,
            "unit": "ns",
            "range": "± 1563696.0317863359"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "634e6aeff79cbb2de65e5a64600d22c5e2631556",
          "message": "Merge pull request #329 from Chris-Wolfgang/chore/baseline-0.10.1\n\nchore(release): advance PackageValidation baseline to 0.10.1",
          "timestamp": "2026-08-19T09:02:44-04:00",
          "tree_id": "465916dcecaa49c55555f93698b886fb30cdf621",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/634e6aeff79cbb2de65e5a64600d22c5e2631556"
        },
        "date": 1787144884927,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3929739.6510416665,
            "unit": "ns",
            "range": "± 39444.35850879449"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3247309.39453125,
            "unit": "ns",
            "range": "± 96391.78894029684"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 352856.45589192706,
            "unit": "ns",
            "range": "± 2903.519539721186"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 466923.33577473956,
            "unit": "ns",
            "range": "± 9296.862943685332"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 395627.89339192706,
            "unit": "ns",
            "range": "± 2424.0896739054933"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 473000.86328125,
            "unit": "ns",
            "range": "± 5863.401423560119"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3521418.7434895835,
            "unit": "ns",
            "range": "± 24174.3373351558"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3621964.8463541665,
            "unit": "ns",
            "range": "± 40424.183149867735"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3765134.8411458335,
            "unit": "ns",
            "range": "± 95738.2034950864"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3606502.2630208335,
            "unit": "ns",
            "range": "± 27541.597514690373"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 35443279.95555556,
            "unit": "ns",
            "range": "± 449500.9713156097"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 35885465.6,
            "unit": "ns",
            "range": "± 366171.78095497534"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 38246560.09523809,
            "unit": "ns",
            "range": "± 1589299.7542532606"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 35604263.55555555,
            "unit": "ns",
            "range": "± 327203.36251715856"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 224847.4638671875,
            "unit": "ns",
            "range": "± 772.2145763410782"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 353468.9020182292,
            "unit": "ns",
            "range": "± 869.0567367371301"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 515759.6184895833,
            "unit": "ns",
            "range": "± 5236.495309494908"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 625387.8597005209,
            "unit": "ns",
            "range": "± 2132.5558051438784"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3487607.9791666665,
            "unit": "ns",
            "range": "± 3506.957532558306"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2891062.3541666665,
            "unit": "ns",
            "range": "± 20843.91644790056"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3481038.4817708335,
            "unit": "ns",
            "range": "± 35214.22502753787"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3188523.15625,
            "unit": "ns",
            "range": "± 23045.55234085856"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 24471096.895833332,
            "unit": "ns",
            "range": "± 34821.29954144745"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25064003.40625,
            "unit": "ns",
            "range": "± 513230.87658781564"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 37200698.083333336,
            "unit": "ns",
            "range": "± 4163501.91880174"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 26833149.927083332,
            "unit": "ns",
            "range": "± 228630.9479552673"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 424556.39957682294,
            "unit": "ns",
            "range": "± 6559.027804799437"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 428069.54378255206,
            "unit": "ns",
            "range": "± 8574.46923026635"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 909155.3844401041,
            "unit": "ns",
            "range": "± 12038.164345124807"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4538598.265625,
            "unit": "ns",
            "range": "± 1585.58829204575"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 35535877.23809523,
            "unit": "ns",
            "range": "± 140216.6047547867"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 353175233,
            "unit": "ns",
            "range": "± 3944203.7491923515"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "03adf09d5c90989b787c557a2675d7390a6d155d",
          "message": "Merge pull request #337 from Chris-Wolfgang/chore/release-0.11.0\n\nrelease: 0.11.0 — uniform constructor configuration (binary-compatible)",
          "timestamp": "2026-08-27T07:24:28-04:00",
          "tree_id": "d65ad01a2c7e5784e1c58ac15476bcb679110b12",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/03adf09d5c90989b787c557a2675d7390a6d155d"
        },
        "date": 1787830186034,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3993406.3489583335,
            "unit": "ns",
            "range": "± 30949.448861716657"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3186076.83984375,
            "unit": "ns",
            "range": "± 87653.88803576533"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 360315.5891927083,
            "unit": "ns",
            "range": "± 419.73742060767023"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 457102.3229166667,
            "unit": "ns",
            "range": "± 4943.292925177242"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 372065.0550130208,
            "unit": "ns",
            "range": "± 1428.7174044002488"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 478353.34391276044,
            "unit": "ns",
            "range": "± 8610.796031275268"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3591417.5755208335,
            "unit": "ns",
            "range": "± 18658.352514174112"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3664773.140625,
            "unit": "ns",
            "range": "± 58260.21598917639"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3732515.50390625,
            "unit": "ns",
            "range": "± 8844.329061096414"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3679294.9388020835,
            "unit": "ns",
            "range": "± 43055.20137413462"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 35673919.71111111,
            "unit": "ns",
            "range": "± 67463.43632162306"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 36220539.547619045,
            "unit": "ns",
            "range": "± 56849.32538748384"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 36154105.19047619,
            "unit": "ns",
            "range": "± 107575.53746350713"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 36056267.333333336,
            "unit": "ns",
            "range": "± 37235.39488383293"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 225144.30216471353,
            "unit": "ns",
            "range": "± 1344.3433316087276"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 303904.1969401042,
            "unit": "ns",
            "range": "± 1425.022942778401"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 508743.6832682292,
            "unit": "ns",
            "range": "± 6591.71721316913"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 546996.8603515625,
            "unit": "ns",
            "range": "± 8053.199530504432"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3110293.5859375,
            "unit": "ns",
            "range": "± 5589.870591896213"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2756189.3255208335,
            "unit": "ns",
            "range": "± 76928.42185602285"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3226723.3059895835,
            "unit": "ns",
            "range": "± 50280.557177706585"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3073591.6848958335,
            "unit": "ns",
            "range": "± 19696.18029194284"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 26272920.875,
            "unit": "ns",
            "range": "± 78073.47698459985"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25887175.25,
            "unit": "ns",
            "range": "± 372810.6382714032"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 27977218.333333332,
            "unit": "ns",
            "range": "± 108984.74779839614"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 26004154.125,
            "unit": "ns",
            "range": "± 104546.12528004702"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 359222.42887369794,
            "unit": "ns",
            "range": "± 4206.802005002984"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 354181.3271484375,
            "unit": "ns",
            "range": "± 11142.171026819762"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 902540.5133463541,
            "unit": "ns",
            "range": "± 14174.946051161478"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4655568.9375,
            "unit": "ns",
            "range": "± 26794.480938624743"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 38186469.61904762,
            "unit": "ns",
            "range": "± 610976.0000690987"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 363768853.6666667,
            "unit": "ns",
            "range": "± 5368890.603752729"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d5a4ac9e3ef2c9f88c6ac9389cb2e61cf6fa3be7",
          "message": "Merge pull request #339 from Chris-Wolfgang/chore/baseline-0.11.0\n\nchore: bump PackageValidationBaselineVersion to 0.11.0",
          "timestamp": "2026-08-27T08:51:44-04:00",
          "tree_id": "bf17daddf93ab782ff1101183692ca5ca26d48cd",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/d5a4ac9e3ef2c9f88c6ac9389cb2e61cf6fa3be7"
        },
        "date": 1787835416804,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4206459.861979167,
            "unit": "ns",
            "range": "± 31257.78187861723"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3160187.35546875,
            "unit": "ns",
            "range": "± 48551.41547876554"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 398983.98225911456,
            "unit": "ns",
            "range": "± 5251.668315712501"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 476085.1409505208,
            "unit": "ns",
            "range": "± 12165.309839269918"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 408735.5930989583,
            "unit": "ns",
            "range": "± 5780.118259272173"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 476348.7893880208,
            "unit": "ns",
            "range": "± 9220.298614362264"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3720247.1770833335,
            "unit": "ns",
            "range": "± 42961.22077769739"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3754689.90625,
            "unit": "ns",
            "range": "± 17550.717888731386"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3923108.0234375,
            "unit": "ns",
            "range": "± 4509.542262042454"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3868339.4765625,
            "unit": "ns",
            "range": "± 57243.358669047324"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 38035343.05128205,
            "unit": "ns",
            "range": "± 46103.90699922782"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 35793239.833333336,
            "unit": "ns",
            "range": "± 350100.01858758356"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 38928569.30769231,
            "unit": "ns",
            "range": "± 853082.0340626755"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 35117555.688888885,
            "unit": "ns",
            "range": "± 98926.53896149111"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 227367.3037109375,
            "unit": "ns",
            "range": "± 2678.502473422994"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 352848.5455729167,
            "unit": "ns",
            "range": "± 1957.37498396387"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 619934.6764322916,
            "unit": "ns",
            "range": "± 15007.325787878734"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 728691.2109375,
            "unit": "ns",
            "range": "± 37321.253973543884"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3291917.6354166665,
            "unit": "ns",
            "range": "± 102294.90907091375"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3008460.7864583335,
            "unit": "ns",
            "range": "± 3422.1640902925233"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3891302.5286458335,
            "unit": "ns",
            "range": "± 61788.1818049021"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3488139.04296875,
            "unit": "ns",
            "range": "± 34905.078710621434"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 25970002.427083332,
            "unit": "ns",
            "range": "± 184073.55996873323"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25217461.46875,
            "unit": "ns",
            "range": "± 466531.23802246555"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 37069780.333333336,
            "unit": "ns",
            "range": "± 1597995.2481153118"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 27666621.947916668,
            "unit": "ns",
            "range": "± 263239.38535866764"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 469574.9576822917,
            "unit": "ns",
            "range": "± 19991.602389302152"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 453855.3245442708,
            "unit": "ns",
            "range": "± 7017.928707139569"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 949980.6416015625,
            "unit": "ns",
            "range": "± 12450.603253005971"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4688508.234375,
            "unit": "ns",
            "range": "± 40101.63965540944"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 39604425.384615384,
            "unit": "ns",
            "range": "± 196188.8340662299"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 372235308.3333333,
            "unit": "ns",
            "range": "± 3423540.8574200384"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97bcbfbe1c4b59d81484318e9e7efd61d340d6c8",
          "message": "Merge pull request #346 from Chris-Wolfgang/fix/427-benchmark-regression-gate\n\nfix: retry-confirmed absolute-floor benchmark regression gate (#427)",
          "timestamp": "2026-08-28T20:15:19-04:00",
          "tree_id": "be024aa280fa473fa601fd64a61744b0c724a3f3",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/97bcbfbe1c4b59d81484318e9e7efd61d340d6c8"
        },
        "date": 1787962832709,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4052207.234375,
            "unit": "ns",
            "range": "± 36664.93125999766"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3266041.9596354165,
            "unit": "ns",
            "range": "± 80326.90454609694"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 364783.8141276042,
            "unit": "ns",
            "range": "± 2674.5898897278207"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 474278.7659505208,
            "unit": "ns",
            "range": "± 9322.334923880655"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 377474.40641276044,
            "unit": "ns",
            "range": "± 2747.3347617992595"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 457849.0530598958,
            "unit": "ns",
            "range": "± 1062.923868490086"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3637054.75,
            "unit": "ns",
            "range": "± 35879.40004960381"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3743630.9947916665,
            "unit": "ns",
            "range": "± 67845.81985477293"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3704074.9127604165,
            "unit": "ns",
            "range": "± 18867.757618304724"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3717995.6640625,
            "unit": "ns",
            "range": "± 78158.55493049417"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 35993378.23809523,
            "unit": "ns",
            "range": "± 503003.6468674147"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 35841708,
            "unit": "ns",
            "range": "± 158805.2633716044"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 36921624.35714286,
            "unit": "ns",
            "range": "± 110200.34041756955"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 36760620.047619045,
            "unit": "ns",
            "range": "± 328319.36912953213"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 227933.71053059897,
            "unit": "ns",
            "range": "± 575.9588357365586"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 305502.86051432294,
            "unit": "ns",
            "range": "± 1772.6758767913134"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 481417.1722005208,
            "unit": "ns",
            "range": "± 6270.865999821902"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 616279.6393229166,
            "unit": "ns",
            "range": "± 10102.828241835366"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3246520.8671875,
            "unit": "ns",
            "range": "± 39415.431127691554"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2808479.18359375,
            "unit": "ns",
            "range": "± 14139.009519642756"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3715688.4375,
            "unit": "ns",
            "range": "± 76318.10862773778"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3122888.9700520835,
            "unit": "ns",
            "range": "± 22346.352500067802"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 28280832.895833332,
            "unit": "ns",
            "range": "± 667017.4192700137"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 27617361.25,
            "unit": "ns",
            "range": "± 516175.0020910281"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 29368755.270833332,
            "unit": "ns",
            "range": "± 222393.22868294295"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 26216601.541666668,
            "unit": "ns",
            "range": "± 167094.2182089047"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 344030.8805338542,
            "unit": "ns",
            "range": "± 13159.423480458476"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 354693.00146484375,
            "unit": "ns",
            "range": "± 1567.2341690186563"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 851332.3287760416,
            "unit": "ns",
            "range": "± 6533.625773719241"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4831744.296875,
            "unit": "ns",
            "range": "± 29435.778425942786"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 38808752.333333336,
            "unit": "ns",
            "range": "± 346283.65506764664"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 375891734.3333333,
            "unit": "ns",
            "range": "± 2297210.698345786"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5db898f4ba9defb48e0dd630b5ba476ec1e61875",
          "message": "Merge pull request #350 from Chris-Wolfgang/dependabot/nuget/dotnet-dependencies-0a7cd4b251\n\nBump the dotnet-dependencies group with 8 updates",
          "timestamp": "2026-09-05T14:53:55-04:00",
          "tree_id": "ad5d14553ce37a3e0372dc2742d4c9e6106fac0e",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/5db898f4ba9defb48e0dd630b5ba476ec1e61875"
        },
        "date": 1788634734989,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 1761681.65234375,
            "unit": "ns",
            "range": "± 15290.871167384805"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 1650173.7298177083,
            "unit": "ns",
            "range": "± 12697.56395143158"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 156315.0135091146,
            "unit": "ns",
            "range": "± 2509.331289998388"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 223535.74186197916,
            "unit": "ns",
            "range": "± 2964.2583741782178"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 174052.85799153647,
            "unit": "ns",
            "range": "± 1156.809131788843"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 228845.9454752604,
            "unit": "ns",
            "range": "± 918.5314162338682"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 1688599.0904947917,
            "unit": "ns",
            "range": "± 60605.19919206019"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 1583546.5774739583,
            "unit": "ns",
            "range": "± 7629.560764790088"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 1710030.2819010417,
            "unit": "ns",
            "range": "± 1589.1357608753794"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 1572348.390625,
            "unit": "ns",
            "range": "± 15899.910779208925"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 15622409.302083334,
            "unit": "ns",
            "range": "± 13937.670120364974"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 16243247.958333334,
            "unit": "ns",
            "range": "± 709534.7514841188"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 16872259.364583332,
            "unit": "ns",
            "range": "± 23978.908376224397"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 15621261.802083334,
            "unit": "ns",
            "range": "± 24796.054528256995"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 120405.89575195312,
            "unit": "ns",
            "range": "± 160.39007485388728"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 198260.52990722656,
            "unit": "ns",
            "range": "± 1729.5365808966872"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 367760.00667317706,
            "unit": "ns",
            "range": "± 2858.1945113391316"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 694380.6261393229,
            "unit": "ns",
            "range": "± 292651.73427166755"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 1894626.15625,
            "unit": "ns",
            "range": "± 1076.4088314783507"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 1483583.4095052083,
            "unit": "ns",
            "range": "± 44411.006898077605"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3014088.3736979165,
            "unit": "ns",
            "range": "± 22960.3630684997"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2891131.2083333335,
            "unit": "ns",
            "range": "± 234133.96593428327"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 13657936.265625,
            "unit": "ns",
            "range": "± 16573.401488887706"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 14002477.03125,
            "unit": "ns",
            "range": "± 308696.7195781667"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 37872908.28205128,
            "unit": "ns",
            "range": "± 1350728.9886372471"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 33295423.555555552,
            "unit": "ns",
            "range": "± 980816.4267019638"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 218474.49381510416,
            "unit": "ns",
            "range": "± 562.2817304507354"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 216485.94734700522,
            "unit": "ns",
            "range": "± 595.9608129943919"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 441465.8414713542,
            "unit": "ns",
            "range": "± 2886.284130430591"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 1829474.09765625,
            "unit": "ns",
            "range": "± 6884.998221610622"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 16962211.864583332,
            "unit": "ns",
            "range": "± 102414.6840604581"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 160132177.66666666,
            "unit": "ns",
            "range": "± 374095.05072318634"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "5db898f4ba9defb48e0dd630b5ba476ec1e61875",
          "message": "Merge pull request #350 from Chris-Wolfgang/dependabot/nuget/dotnet-dependencies-0a7cd4b251\n\nBump the dotnet-dependencies group with 8 updates",
          "timestamp": "2026-09-05T18:53:55Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/5db898f4ba9defb48e0dd630b5ba476ec1e61875"
        },
        "date": 1789494671842,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4185533.6380208335,
            "unit": "ns",
            "range": "± 36542.95886860363"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3131970.0559895835,
            "unit": "ns",
            "range": "± 2446.038454897702"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 355787.0543619792,
            "unit": "ns",
            "range": "± 829.4689754182582"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 454711.04736328125,
            "unit": "ns",
            "range": "± 6506.476903240393"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 383316.1598307292,
            "unit": "ns",
            "range": "± 2306.8600554182585"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 469951.92431640625,
            "unit": "ns",
            "range": "± 14316.732035100482"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3672406.4244791665,
            "unit": "ns",
            "range": "± 25343.868001921146"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3596879.6067708335,
            "unit": "ns",
            "range": "± 53884.651634122005"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3717375.2317708335,
            "unit": "ns",
            "range": "± 13891.82293221154"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3647028.0208333335,
            "unit": "ns",
            "range": "± 15017.871057727414"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 36149486.928571425,
            "unit": "ns",
            "range": "± 129102.90309049003"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 35542509.666666664,
            "unit": "ns",
            "range": "± 93253.10097681113"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 38080471.38095238,
            "unit": "ns",
            "range": "± 44671.008192911184"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 35429954.46666667,
            "unit": "ns",
            "range": "± 337542.50836360076"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 227818.34431966147,
            "unit": "ns",
            "range": "± 1532.0605689711351"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 357761.5804036458,
            "unit": "ns",
            "range": "± 3762.989359034568"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 519055.5608723958,
            "unit": "ns",
            "range": "± 15527.102007323605"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 626346.5348307291,
            "unit": "ns",
            "range": "± 30931.878599923537"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3541603.8033854165,
            "unit": "ns",
            "range": "± 11140.187932119388"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2952375.84765625,
            "unit": "ns",
            "range": "± 3693.737465904386"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3500661.7916666665,
            "unit": "ns",
            "range": "± 34887.39048564726"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3212022.5182291665,
            "unit": "ns",
            "range": "± 15814.70302160123"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 26056621.09375,
            "unit": "ns",
            "range": "± 596159.6414360725"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 27395717.270833332,
            "unit": "ns",
            "range": "± 647155.5089020134"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 32771870.833333332,
            "unit": "ns",
            "range": "± 334653.0721258522"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 27347300.4375,
            "unit": "ns",
            "range": "± 113492.9383003191"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 401284.49983723956,
            "unit": "ns",
            "range": "± 11977.396493431665"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 391641.89241536456,
            "unit": "ns",
            "range": "± 13974.095814609407"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 811912.1315104166,
            "unit": "ns",
            "range": "± 15058.199410708403"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4493178.716145833,
            "unit": "ns",
            "range": "± 26136.87054146292"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 37269107.4047619,
            "unit": "ns",
            "range": "± 402947.01304545364"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 358805462.6666667,
            "unit": "ns",
            "range": "± 5392204.755451089"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a0dbb7ce77067a1433538c02edc69d0d6d95312c",
          "message": "Merge pull request #351 from Chris-Wolfgang/dependabot/nuget/dotnet-dependencies-e672afe64e\n\nBump the dotnet-dependencies group with 6 updates",
          "timestamp": "2026-09-15T15:03:48-04:00",
          "tree_id": "6263bcce0fa905168db310cb47b0f4df7ede3026",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/a0dbb7ce77067a1433538c02edc69d0d6d95312c"
        },
        "date": 1789499318473,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 2129579.7265625,
            "unit": "ns",
            "range": "± 57021.275441045145"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 1788063.052734375,
            "unit": "ns",
            "range": "± 50149.67308438894"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 175046.0213216146,
            "unit": "ns",
            "range": "± 645.1413842644804"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 253678.39892578125,
            "unit": "ns",
            "range": "± 2421.754818273874"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 187732.52294921875,
            "unit": "ns",
            "range": "± 1657.0748187209085"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 258156.4845377604,
            "unit": "ns",
            "range": "± 11328.498672852633"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 1749309.6796875,
            "unit": "ns",
            "range": "± 56614.58171051845"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 1842557.7506510417,
            "unit": "ns",
            "range": "± 75387.85482880608"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 1762538.5397135417,
            "unit": "ns",
            "range": "± 45065.66276514307"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 1674744.44140625,
            "unit": "ns",
            "range": "± 49482.00624063345"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 17655650.1875,
            "unit": "ns",
            "range": "± 120817.00168252672"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 19166587.604166668,
            "unit": "ns",
            "range": "± 2045330.0551435428"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 18883138.5625,
            "unit": "ns",
            "range": "± 298916.16239852854"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 17422999.583333332,
            "unit": "ns",
            "range": "± 278660.8161660786"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 124896.83553059895,
            "unit": "ns",
            "range": "± 611.0501987505459"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 205524.36083984375,
            "unit": "ns",
            "range": "± 3139.97047064247"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 396452.4505208333,
            "unit": "ns",
            "range": "± 2639.0943728217353"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 432282.0481770833,
            "unit": "ns",
            "range": "± 32618.931736256938"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2203438.9322916665,
            "unit": "ns",
            "range": "± 127995.50439436955"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 1597367.3307291667,
            "unit": "ns",
            "range": "± 52192.545574022355"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3019005.3385416665,
            "unit": "ns",
            "range": "± 80337.96952380962"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3127597.1432291665,
            "unit": "ns",
            "range": "± 88251.8217687944"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 14443953.036458334,
            "unit": "ns",
            "range": "± 360475.0082164612"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 14382380.239583334,
            "unit": "ns",
            "range": "± 209992.683518547"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 38759298.84615385,
            "unit": "ns",
            "range": "± 1481845.6800153998"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 33282916.911111113,
            "unit": "ns",
            "range": "± 429388.9013924024"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 223986.7450764974,
            "unit": "ns",
            "range": "± 4941.960296888013"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 219331.6492513021,
            "unit": "ns",
            "range": "± 1106.9162625631448"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 472627.77164713544,
            "unit": "ns",
            "range": "± 10517.856828149708"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 2079679.2604166667,
            "unit": "ns",
            "range": "± 75193.41353634653"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 17696969.916666668,
            "unit": "ns",
            "range": "± 391868.5592164985"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 169775587.66666666,
            "unit": "ns",
            "range": "± 1722260.8244062029"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "a0dbb7ce77067a1433538c02edc69d0d6d95312c",
          "message": "Merge pull request #351 from Chris-Wolfgang/dependabot/nuget/dotnet-dependencies-e672afe64e\n\nBump the dotnet-dependencies group with 6 updates",
          "timestamp": "2026-09-15T19:03:48Z",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/a0dbb7ce77067a1433538c02edc69d0d6d95312c"
        },
        "date": 1789510565050,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4081976.8515625,
            "unit": "ns",
            "range": "± 118817.81600003738"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3089351.21875,
            "unit": "ns",
            "range": "± 42623.28899098755"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 360659.2272135417,
            "unit": "ns",
            "range": "± 443.95546759690853"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 475912.00927734375,
            "unit": "ns",
            "range": "± 3684.8999262567477"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 387298.8815104167,
            "unit": "ns",
            "range": "± 3326.1376954276307"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 485265.703125,
            "unit": "ns",
            "range": "± 15448.551044802432"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3647444.4713541665,
            "unit": "ns",
            "range": "± 12941.29019871688"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3691902.9348958335,
            "unit": "ns",
            "range": "± 38072.87135678201"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3866729.3958333335,
            "unit": "ns",
            "range": "± 11634.151590250787"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3670491.2174479165,
            "unit": "ns",
            "range": "± 31902.927200020607"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 36858660.69047619,
            "unit": "ns",
            "range": "± 384292.7129642849"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 35774711.55555555,
            "unit": "ns",
            "range": "± 88324.38521420794"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 38238585.45238095,
            "unit": "ns",
            "range": "± 124477.60651408827"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 37050335.452380955,
            "unit": "ns",
            "range": "± 247297.72693718123"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 232129.86547851562,
            "unit": "ns",
            "range": "± 2315.703363980855"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 357360.7763671875,
            "unit": "ns",
            "range": "± 5782.045491838815"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 509853.2434895833,
            "unit": "ns",
            "range": "± 686.7132287003052"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 650985.1119791666,
            "unit": "ns",
            "range": "± 9689.968941239053"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3605879.2109375,
            "unit": "ns",
            "range": "± 20330.751950406495"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2991157.8958333335,
            "unit": "ns",
            "range": "± 122144.33923672057"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3535094.6119791665,
            "unit": "ns",
            "range": "± 36395.37277648299"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3263049.5455729165,
            "unit": "ns",
            "range": "± 8766.34949228429"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 26700860.770833332,
            "unit": "ns",
            "range": "± 754887.8159367795"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25600860.083333332,
            "unit": "ns",
            "range": "± 187849.07086887895"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 32514294.479166668,
            "unit": "ns",
            "range": "± 159567.84748053606"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 27165813.15625,
            "unit": "ns",
            "range": "± 66957.28158756655"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 408879.90087890625,
            "unit": "ns",
            "range": "± 7582.279722298986"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 404245.08740234375,
            "unit": "ns",
            "range": "± 9552.35156507909"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 834743.2822265625,
            "unit": "ns",
            "range": "± 25420.052544277583"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4189001.5989583335,
            "unit": "ns",
            "range": "± 19626.13566471146"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 37471318.833333336,
            "unit": "ns",
            "range": "± 88138.89958658056"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 361271339.6666667,
            "unit": "ns",
            "range": "± 1627227.7451252276"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9364912707a2578c3a30d3b8977c97dcadcdd315",
          "message": "Merge pull request #361 from Chris-Wolfgang/fix/355-gate-median-tmpfs\n\nfix(benchmarks): median-based gate for same-runner baselines; file benchmarks on tmpfs (#355, part 1)",
          "timestamp": "2026-09-15T19:27:55-04:00",
          "tree_id": "f6393d0106cdb3e0c943bbe618cc190ec6d5d6ed",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/9364912707a2578c3a30d3b8977c97dcadcdd315"
        },
        "date": 1789515187691,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4268138.666666667,
            "unit": "ns",
            "range": "± 106816.30912312803"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2921980.9127604165,
            "unit": "ns",
            "range": "± 11621.859842863292"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 362655.78515625,
            "unit": "ns",
            "range": "± 2201.6797472906937"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 463431.24723307294,
            "unit": "ns",
            "range": "± 7092.898444168527"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 406443.7112630208,
            "unit": "ns",
            "range": "± 699.5807266485747"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 492787.6051432292,
            "unit": "ns",
            "range": "± 13582.078774676109"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3721582.54296875,
            "unit": "ns",
            "range": "± 60251.4230925526"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3839426.8828125,
            "unit": "ns",
            "range": "± 12052.909200317617"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3890310.4713541665,
            "unit": "ns",
            "range": "± 17981.098434621497"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3643966.3736979165,
            "unit": "ns",
            "range": "± 48750.17364136186"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 37431354.52380952,
            "unit": "ns",
            "range": "± 212104.2291115174"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 36857153.4047619,
            "unit": "ns",
            "range": "± 1178217.2795750613"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 38519392.7948718,
            "unit": "ns",
            "range": "± 145602.22985552467"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 39270610,
            "unit": "ns",
            "range": "± 70673.26114968916"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 230237.2010091146,
            "unit": "ns",
            "range": "± 2110.27266718549"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 356255.6904296875,
            "unit": "ns",
            "range": "± 1642.911192560916"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 349349.8720703125,
            "unit": "ns",
            "range": "± 16400.622642032136"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 505074.0729166667,
            "unit": "ns",
            "range": "± 1013.8509498711078"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3231329.5559895835,
            "unit": "ns",
            "range": "± 5098.3519195069875"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2833123.2513020835,
            "unit": "ns",
            "range": "± 21058.009707238343"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2941491.9505208335,
            "unit": "ns",
            "range": "± 31071.54519630889"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2849862.6640625,
            "unit": "ns",
            "range": "± 6112.153792507279"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 25765482.197916668,
            "unit": "ns",
            "range": "± 563919.1901030283"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25610221.145833332,
            "unit": "ns",
            "range": "± 1097847.506115173"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 27729778.541666668,
            "unit": "ns",
            "range": "± 501139.7849809641"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 25574114.260416668,
            "unit": "ns",
            "range": "± 84114.80407313594"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 436449.7623697917,
            "unit": "ns",
            "range": "± 13172.9653355728"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 480685.8606770833,
            "unit": "ns",
            "range": "± 11442.721594666542"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 910286.7080078125,
            "unit": "ns",
            "range": "± 22641.613205120622"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4354817.653645833,
            "unit": "ns",
            "range": "± 19334.375620582545"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 38309147.07142857,
            "unit": "ns",
            "range": "± 269366.3361671359"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 365695325.6666667,
            "unit": "ns",
            "range": "± 1624635.7907569108"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bfeeb65e1c1ddac3ca86c07a576783851dde7575",
          "message": "Release v0.12.0 — options records inherit the Abstractions 0.24 base records; 20 setters deprecated; builders rewritten onto the records (#365)\n\n* feat(options): extractor/loader options records with constructors; Encoding moves to *StreamOptions (#341, part 1)\n\nADR-0009 adoption for the two stages that still configure through live\nsetters. This is the additive half of #341: records, constructors, tests. The\n19 setters are untouched here; their [Obsolete] markers and the ~175 call-site\nmigration are the stacked second half, so this diff stays reviewable.\n\nRecords (all { get; init; }, invalid values rejected from the init accessor):\n  FixedWidthExtractorOptions<TRecord>   12 parsing settings; generic because\n                                        RecordValidator is Func<TRecord, …>\n  FixedWidthExtractorStreamOptions<TRecord> : adds Encoding (sealed)\n  FixedWidthLoaderOptions               7 formatting settings incl. IsDryRun\n  FixedWidthLoaderStreamOptions         : adds Encoding (sealed)\nSplit by input shape, as #341 specifies: TextReader/TextWriter constructors\ntake the base record (a reader/writer has already decided its encoding, so an\nEncoding there would be settable-but-inert — the footgun 0.11.0 removed from\nfour other types); Stream constructors take the derived record.\n\nThe one non-additive change: the shipped Encoding-only records\nFixedWidthExtractorOptions (non-generic) and FixedWidthLoaderOptions are the\nnames #341 needs for the base records, so Encoding moves to the new Stream\nrecords. Migration is a one-word type rename. Pre-1.0, recorded under Changed,\nand it is what keeps the loader record non-generic (a generic loader record\nwith an unused type parameter was the only additive alternative).\n\nConstructors: new (TextReader, FixedWidthExtractorOptions<T>, ILogger?) and\n(TextWriter, FixedWidthLoaderOptions, ILogger?) — options required, not\noptional, so `new X(reader)` still binds the existing (reader, logger)\noverload unambiguously. Stream overloads now type their parameter as the\nStream record. The private core constructors take the base record plus an\nexplicit Encoding? and end with ApplyOptions(options), the single place the\nrecord is copied onto the stage.\n\nFixedWidthLoader no longer implements ISupportDryRun (removed upstream in\nETL-Abstractions#457). IsDryRun lives on the loader record; its setter stays\nfor now. The TestKit contract test is replaced by FixedWidthLoaderDryRunTests\nbecause the 0.23.x contract base constrains TSut to the retired interface.\n\nTests: FixedWidthExtractorOptionsTests / FixedWidthLoaderOptionsTests —\ndefaults agree with the stage defaults, every member applied through the\nreader/writer ctor, Stream ctor applies Encoding + base members, null options\non the Stream path keeps defaults, null on the reader/writer path throws\nnaming `options`, every guard, `with` preserves unset members.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* feat(options): the record is optional on the TextReader/TextWriter constructors (review on #353)\n\nChris asked why options was required here when the Stream constructors take\nit optionally. The stated reason - keeping new X(reader) bound to the\nexisting (reader, logger = null) overload - was wrong: the shipped\nsingle-argument (TextReader) / (TextWriter) constructors still exist and win\nthat call by exact match, so an optional record introduces no ambiguity.\noptions is now FixedWidthExtractorOptions<TRecord>? options = null and\nFixedWidthLoaderOptions? options = null, mirroring the Stream constructors;\nnull keeps every default. The two null-throws facts become null-keeps-\ndefaults facts; PublicAPI entries updated.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* feat(options): deprecate the 20 configuration setters; migrate every write site to the records (#341, part 2)\n\nSecond half of #341, stacked on part 1. The setters on FixedWidthExtractor\nand FixedWidthLoader are marked [Obsolete] on the accessor only, so reads stay\nwarning-free and existing initializers compile with a warning that names the\nrecord to use. Nothing is removed; removal is #342.\n\nBecause this repo builds Release with TreatWarningsAsErrors, deprecating the\nsetters made every internal write a build error, so the migration lands here\nrather than in #342 (as #341 specifies):\n\n  src      ApplyOptions writes them by design (CS0618 pragma, same as Csv);\n           the two builders write them for a caller-supplied instance (file\n           pragma until #342 rewrites them); 39 XML-doc example statements\n           rewritten to the record-initializer form.\n  tests    63 object-initializer sites folded into an options argument;\n           13 contiguous post-construction blocks folded into an options\n           block above the construction; 24 helper-constructed sites routed\n           through CreateExtractor/CreateEmployeeExtractor/CreateLoader,\n           which gained an optional options parameter; the snapshot Write\n           helper takes FixedWidthLoaderOptions instead of a configuring\n           lambda; the two HasHeader setter-interaction tests replaced by a\n           HasHeader-is-a-projection theory (per #341); one setter-guard\n           test kept under a CS0618 pragma.\n  examples all 28 post-construction assignments folded, comments preserved\n           inside the initializers.\n\nHasHeader = true/false folded to HeaderLineCount = 1/0 everywhere.\n\nThe folding was scripted with brace/string-aware parsing and then reviewed\nby hand. Two defects it produced were caught before commit: a comma inside a\ntrailing // comment split an initializer entry (two sites, reconstructed),\nand a trailing comment swallowed the entry's comma (regex-fixed across the\ntree). Cross-object mis-attribution is impossible by construction — each fold\noperates on one construction's own initializer or one variable's own\nassignments — and the compiler independently rejects a base record passed to\na Stream constructor.\n\nNo public API text changes (accessor-level [Obsolete]); CHANGELOG Deprecated.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* docs: OnError example uses the options record; CHANGELOG first-half wording points at Deprecated (#354 review)\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* feat(options): inherit the Abstractions 0.24 base records; dry-run contract test back on the TestKit base\n\nFixedWidthExtractorOptions<TRecord> : ExtractorOptions and\nFixedWidthLoaderOptions : LoaderOptions (ADR-0009); the *StreamOptions\nrecords inherit through them. The private core constructors chain\nbase(options), so ReportingInterval, MaximumItemCount, SkipItemCount and\nErrorPolicy are applied by the base constructor and ApplyOptions applies\nonly the fixed-width settings. No member overlap, so nothing is renamed.\n\nWolfgang.Etl.Abstractions 0.23.4 -> 0.24.0 (TestKit / TestKit.Xunit for the\ntest project and examples). 0.24.0 is not published: this builds only\nagainst the local feed and the PR stays draft until it is.\n\nFixedWidthLoaderDryRunTests derives from the now non-generic\nSupportsDryRunContractTests again (RunAndReportSideEffectAsync over a\nMemoryStream); the two behavioural facts it duplicated are gone, the\noption-default/applied/still-counts facts stay. New\nFixedWidthOptionsBaseRecordTests (6 facts).\n\nPublicAPI: the two synthesized Equals(base?) overrides recorded; four\nentries flip virtual -> override (PrintMembers, EqualityContract on both\nroot records) and the root records' <Clone>$ lines are dropped as\nunmatchable. The capture also re-surfaced the 49 unrecorded members #352\ntracks; left out. ApiCompat: CP0002 x3 for FixedWidthLoaderOptions.<Clone>$\nreturning LoaderOptions on net462/netstandard2.x (binary-only break for\n`with` callers compiled against 0.11.0). CHANGELOG Added / Changed.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* feat(options): the pipeline builders accumulate an options record and pass it to the constructor (review on #354)\n\nChris asked why #354 left the builders on the deprecated setters under a\nfile-level pragma. There was no reason: both builders construct the stage\nthemselves, so they can accumulate the record and pass it to the options\nconstructor. Constructed sources (path, stream, reader/writer) now do\nexactly that; the stream shapes get an internal copy constructor on the\n*StreamOptions records that takes the accumulated base record plus the\nbuilder's encoding.\n\nThe one path that still writes a setter is a caller-supplied extractor\n(FromExtractor): it is already configured, and a whole record cannot be\napplied to it without resetting what the caller set, so the members\nconfigured through the builder are flagged and copied one by one in a\nsingle ApplyTo method, the only place under a CS0618 pragma. It goes with\nthe setters (#342). The loader builder has no wrap path and no pragma.\n\nNew test: a wrapped, pre-configured extractor keeps the caller's own\nsettings when one member is configured through the builder.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* feat(options): deprecate the 20 configuration setters; migrate every write site to the records (#341 part 2) (#354)\n\n* feat(options): deprecate the 20 configuration setters; migrate every write site to the records (#341, part 2)\n\nSecond half of #341, stacked on part 1. The setters on FixedWidthExtractor\nand FixedWidthLoader are marked [Obsolete] on the accessor only, so reads stay\nwarning-free and existing initializers compile with a warning that names the\nrecord to use. Nothing is removed; removal is #342.\n\nBecause this repo builds Release with TreatWarningsAsErrors, deprecating the\nsetters made every internal write a build error, so the migration lands here\nrather than in #342 (as #341 specifies):\n\n  src      ApplyOptions writes them by design (CS0618 pragma, same as Csv);\n           the two builders write them for a caller-supplied instance (file\n           pragma until #342 rewrites them); 39 XML-doc example statements\n           rewritten to the record-initializer form.\n  tests    63 object-initializer sites folded into an options argument;\n           13 contiguous post-construction blocks folded into an options\n           block above the construction; 24 helper-constructed sites routed\n           through CreateExtractor/CreateEmployeeExtractor/CreateLoader,\n           which gained an optional options parameter; the snapshot Write\n           helper takes FixedWidthLoaderOptions instead of a configuring\n           lambda; the two HasHeader setter-interaction tests replaced by a\n           HasHeader-is-a-projection theory (per #341); one setter-guard\n           test kept under a CS0618 pragma.\n  examples all 28 post-construction assignments folded, comments preserved\n           inside the initializers.\n\nHasHeader = true/false folded to HeaderLineCount = 1/0 everywhere.\n\nThe folding was scripted with brace/string-aware parsing and then reviewed\nby hand. Two defects it produced were caught before commit: a comma inside a\ntrailing // comment split an initializer entry (two sites, reconstructed),\nand a trailing comment swallowed the entry's comma (regex-fixed across the\ntree). Cross-object mis-attribution is impossible by construction — each fold\noperates on one construction's own initializer or one variable's own\nassignments — and the compiler independently rejects a base record passed to\na Stream constructor.\n\nNo public API text changes (accessor-level [Obsolete]); CHANGELOG Deprecated.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* docs: OnError example uses the options record; CHANGELOG first-half wording points at Deprecated (#354 review)\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* feat(options): the pipeline builders accumulate an options record and pass it to the constructor (review on #354)\n\nChris asked why #354 left the builders on the deprecated setters under a\nfile-level pragma. There was no reason: both builders construct the stage\nthemselves, so they can accumulate the record and pass it to the options\nconstructor. Constructed sources (path, stream, reader/writer) now do\nexactly that; the stream shapes get an internal copy constructor on the\n*StreamOptions records that takes the accumulated base record plus the\nbuilder's encoding.\n\nThe one path that still writes a setter is a caller-supplied extractor\n(FromExtractor): it is already configured, and a whole record cannot be\napplied to it without resetting what the caller set, so the members\nconfigured through the builder are flagged and copied one by one in a\nsingle ApplyTo method, the only place under a CS0618 pragma. It goes with\nthe setters (#342). The loader builder has no wrap path and no pragma.\n\nNew test: a wrapped, pre-configured extractor keeps the caller's own\nsettings when one member is configured through the builder.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>\n\n* docs(changelog): the binary-only <Clone>$ note lists the TFMs this project ships (net462, net481, netstandard2.0) (Copilot review on #363)\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* release: v0.12.0\n\noptions records inherit the Abstractions 0.24 base records; 20 setters deprecated; builders rewritten onto the records MINOR bump from v0.11.0: new public surface (options records inheriting the Abstractions 0.24.0 base records, new constructors) and new [Obsolete] markers; no removals.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* docs: complete options-initializer examples, CHANGELOG Deprecated entry for the 20 setters; overload guard test (review on #365)\n\nNine XML-doc <example> blocks on FixedWidthConverter, FixedWidthExtractor\nand FixedWidthLoader showed bare `Member = ...` fragments after #354; each\nalternative is now a complete `new FixedWidthLoaderOptions { ... }` /\n`new FixedWidthExtractorOptions<TRecord> { ... }` initializer.\n\nThe 0.12.0 CHANGELOG's Added section pointed at a Deprecated entry for\nthe 20 setters that was never written; added (13 on the extractor, 7 on\nthe loader, [Obsolete] on the accessor, removal in #342).\n\nConstructorOverloadResolutionTests pins that (reader, null) and\n(writer, null) still bind the shipped (source, ILogger?) overloads and\n(reader) the single-argument ones: an all-arguments-supplied candidate\nbeats one needing default substitution, so the optional record introduced\nno ambiguity. The file fails to compile if that ever changes.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T20:07:21-04:00",
          "tree_id": "e984b3e019c68a849661b0358697fd3d14de6169",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/bfeeb65e1c1ddac3ca86c07a576783851dde7575"
        },
        "date": 1789603954770,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3046496.703125,
            "unit": "ns",
            "range": "± 7421.589781805802"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2504835.3619791665,
            "unit": "ns",
            "range": "± 140609.13143876585"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 265627.51643880206,
            "unit": "ns",
            "range": "± 203.1413940611914"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 336102.2408854167,
            "unit": "ns",
            "range": "± 4607.502216536876"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 278603.7604166667,
            "unit": "ns",
            "range": "± 287.3495974985827"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 322224.4231770833,
            "unit": "ns",
            "range": "± 8009.106230171797"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2607987.2942708335,
            "unit": "ns",
            "range": "± 3945.9281376151675"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2675977.9583333335,
            "unit": "ns",
            "range": "± 16484.6922427751"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2813910.74609375,
            "unit": "ns",
            "range": "± 3214.325827976468"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2758124.4036458335,
            "unit": "ns",
            "range": "± 13890.849865970655"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 26147932.760416668,
            "unit": "ns",
            "range": "± 94065.02211061372"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25545354.208333332,
            "unit": "ns",
            "range": "± 99874.76372225618"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 27448954.291666668,
            "unit": "ns",
            "range": "± 131930.3863567915"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 26299684.90625,
            "unit": "ns",
            "range": "± 29936.577428194054"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 195481.29931640625,
            "unit": "ns",
            "range": "± 326.61463031072964"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 270856.6282552083,
            "unit": "ns",
            "range": "± 461.7755971621392"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 254350.3605143229,
            "unit": "ns",
            "range": "± 968.6447490080302"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 366219.91324869794,
            "unit": "ns",
            "range": "± 5766.47973170205"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2671963.95703125,
            "unit": "ns",
            "range": "± 8793.943213964214"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2221598.21484375,
            "unit": "ns",
            "range": "± 87188.74074457884"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2181182.3489583335,
            "unit": "ns",
            "range": "± 30510.541379534432"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2405485.3723958335,
            "unit": "ns",
            "range": "± 22658.905758817797"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 21948314.947916668,
            "unit": "ns",
            "range": "± 201415.72636040702"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 22279589.333333332,
            "unit": "ns",
            "range": "± 28888.317378387183"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 20609797.895833332,
            "unit": "ns",
            "range": "± 102711.34337702348"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 19722965.333333332,
            "unit": "ns",
            "range": "± 54552.65122123718"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 393690.05094401044,
            "unit": "ns",
            "range": "± 16348.940223494053"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 390722.4365234375,
            "unit": "ns",
            "range": "± 5244.047258328011"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 810545.4541015625,
            "unit": "ns",
            "range": "± 17796.082353447535"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 2909003.5807291665,
            "unit": "ns",
            "range": "± 3288.0634528771925"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 26698466.885416668,
            "unit": "ns",
            "range": "± 101775.25173468514"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 275282419.6666667,
            "unit": "ns",
            "range": "± 2387964.5500855604"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9be8387174aa14615cbf1b03c04bc8283874b964",
          "message": "ci: pin every workflow action to a commit SHA with an exact # vX.Y.Z comment (#366)\n\nRan repo-template's scripts/pin-actions.ps1 -PinTags: tag references become\nSHA pins and major-only comments (# v7) become the exact tag on the pinned\ncommit (# v7.0.1), so zizmor's ref-version-mismatch stops firing when the\nmajor tag moves on. Only the ref/comment text changed. Dependabot keeps the\nprecision it finds, so this stays converted.\n\n11 already exact, 76 line(s) rewritten, 0 tag reference(s), 0 pinned SHA(s) with no tag\n\nRefs Chris-Wolfgang/repo-template#447\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T22:58:39-04:00",
          "tree_id": "b9a9697d4ab74c063df461b09e479d6416eec398",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/9be8387174aa14615cbf1b03c04bc8283874b964"
        },
        "date": 1789614236168,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4126961.6588541665,
            "unit": "ns",
            "range": "± 28844.89496413047"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3090224.2122395835,
            "unit": "ns",
            "range": "± 29918.482160548374"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 346608.78922526044,
            "unit": "ns",
            "range": "± 253.98002574196374"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 441066.3326822917,
            "unit": "ns",
            "range": "± 11630.172340267445"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 386004.85270182294,
            "unit": "ns",
            "range": "± 3837.973767867249"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 487448.2734375,
            "unit": "ns",
            "range": "± 3102.104626851374"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3577760.0104166665,
            "unit": "ns",
            "range": "± 6064.777606065294"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3571051.6328125,
            "unit": "ns",
            "range": "± 24946.287739221498"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3844477.7421875,
            "unit": "ns",
            "range": "± 19158.930588819145"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3653144.3932291665,
            "unit": "ns",
            "range": "± 29273.222665608944"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 36348403.166666664,
            "unit": "ns",
            "range": "± 76313.46601696372"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 35812204.78571429,
            "unit": "ns",
            "range": "± 174087.97807956536"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 37971204.0952381,
            "unit": "ns",
            "range": "± 70407.80076057144"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 35825425.177777775,
            "unit": "ns",
            "range": "± 39904.903900389014"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 230579.09920247397,
            "unit": "ns",
            "range": "± 1434.6452499246286"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 347669.0830078125,
            "unit": "ns",
            "range": "± 2298.7770177421826"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 337552.0784505208,
            "unit": "ns",
            "range": "± 3152.981233699043"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 488413.9973958333,
            "unit": "ns",
            "range": "± 14332.543763952755"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3340801.94140625,
            "unit": "ns",
            "range": "± 18541.08765060481"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2887330.98828125,
            "unit": "ns",
            "range": "± 44666.92553371043"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2924020.7317708335,
            "unit": "ns",
            "range": "± 39576.55438381409"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2842205.7200520835,
            "unit": "ns",
            "range": "± 4654.287837886496"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 24325820.614583332,
            "unit": "ns",
            "range": "± 202494.50941894855"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 24836801.510416668,
            "unit": "ns",
            "range": "± 463522.6481319707"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 36862523.833333336,
            "unit": "ns",
            "range": "± 1766767.2554135656"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 27180149.78125,
            "unit": "ns",
            "range": "± 368084.163853564"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 480290.7708333333,
            "unit": "ns",
            "range": "± 32204.861176948838"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 476855.4508463542,
            "unit": "ns",
            "range": "± 19475.470423222356"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 926851.7796223959,
            "unit": "ns",
            "range": "± 25886.644073709635"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4168032.8515625,
            "unit": "ns",
            "range": "± 13831.112559746625"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 37310800.11904762,
            "unit": "ns",
            "range": "± 345466.4520131928"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 374164794.6666667,
            "unit": "ns",
            "range": "± 3482251.1730386904"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "096252fff400aa8415d94ac6e8e7cc82ba570a4c",
          "message": "chore(pack): advance PackageValidation baseline to 0.12.0 (#372)\n\nv0.12.0 is published and indexed on nuget.org; CompatibilitySuppressions.xml regenerated against it (the ADR-0009 entries were one-release-lived and are now pruned, as PackageValidation requires).\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-17T15:17:21-04:00",
          "tree_id": "04998596c915297f7d8896532ada2e34840587ed",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/096252fff400aa8415d94ac6e8e7cc82ba570a4c"
        },
        "date": 1789672940277,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 2987832.8072916665,
            "unit": "ns",
            "range": "± 13292.111867365806"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2410432.5377604165,
            "unit": "ns",
            "range": "± 137541.925726376"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 290149.76904296875,
            "unit": "ns",
            "range": "± 4771.376499201849"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 352168.5686848958,
            "unit": "ns",
            "range": "± 16724.964514285282"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 303014.09944661456,
            "unit": "ns",
            "range": "± 4523.596471301891"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 353984.40250651044,
            "unit": "ns",
            "range": "± 11176.242499585846"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2870446.0247395835,
            "unit": "ns",
            "range": "± 21230.901809521143"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2829719.0559895835,
            "unit": "ns",
            "range": "± 22062.24743403079"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2922293.79296875,
            "unit": "ns",
            "range": "± 54716.95860873175"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2839478.28515625,
            "unit": "ns",
            "range": "± 34043.57611940775"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 27801097.822916668,
            "unit": "ns",
            "range": "± 104457.34177028063"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 27101633.885416668,
            "unit": "ns",
            "range": "± 17260.283974579852"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 30362881.354166668,
            "unit": "ns",
            "range": "± 55015.03797713245"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 27983314.78125,
            "unit": "ns",
            "range": "± 268577.63874895626"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 181798.89933268228,
            "unit": "ns",
            "range": "± 5088.171110411966"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 283912.6520182292,
            "unit": "ns",
            "range": "± 498.94578188926346"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 260875.10009765625,
            "unit": "ns",
            "range": "± 4659.136028980643"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 375152.20654296875,
            "unit": "ns",
            "range": "± 5695.167879424476"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2776212.4375,
            "unit": "ns",
            "range": "± 8620.605866770205"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2341759.2604166665,
            "unit": "ns",
            "range": "± 6727.667140002734"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2232602.03125,
            "unit": "ns",
            "range": "± 31134.040825998687"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2263371.1783854165,
            "unit": "ns",
            "range": "± 9029.740697961559"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 20704706.96875,
            "unit": "ns",
            "range": "± 129845.73965130595"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 19985451.489583332,
            "unit": "ns",
            "range": "± 591497.0783202434"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 22044294.625,
            "unit": "ns",
            "range": "± 22520.24090000673"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 20078369.40625,
            "unit": "ns",
            "range": "± 71365.44056836335"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 301156.57633463544,
            "unit": "ns",
            "range": "± 4613.803553079038"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 331520.31819661456,
            "unit": "ns",
            "range": "± 9973.63790946771"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 658281.0862630209,
            "unit": "ns",
            "range": "± 17057.435381700987"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 3575236.28125,
            "unit": "ns",
            "range": "± 3579.833151476515"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 29492713.0625,
            "unit": "ns",
            "range": "± 70790.1526402306"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 280380699,
            "unit": "ns",
            "range": "± 2526723.536419794"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "167e6368a707797f30aaa4ff30160c90e0119971",
          "message": "fix(tfm): ship net5.0/net6.0/net7.0 assemblies (inherited init-setter modreq hazard) (#374)\n\n* fix(tfm): ship net5.0/net6.0/net7.0 assemblies — inherited init setters would fail on .NET 5-7\n\nWolfgang.Etl.Abstractions ships per-runtime assemblies, and an init-only setter's IsExternalInit modreq has a different identity in its netstandard2.0 build (internal polyfill) and its net5.0+ builds (System.Runtime). This package's netstandard2.0 assembly is compiled against the former but, on .NET 5/6/7, runs beside the latter, so any write to an inherited options-record property (SkipItemCount / MaximumItemCount / ReportingInterval) from this assembly throws MissingMethodException — the defect Etl-Csv 0.9.0 hit in its release gate (Chris-Wolfgang/Etl-Csv#287). Nothing in this repo writes one today; the extra targets make it impossible to reintroduce. Same remedy as Abstractions, Etl-DbClient and Etl-Csv: each runtime gets an assembly compiled against its matching Abstractions asset.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* docs: changelog fragment instead of a CHANGELOG.md edit; framework lists brought in line\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-17T19:30:07-04:00",
          "tree_id": "593709d6ef78143b5b38ce869916e982173831dd",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/167e6368a707797f30aaa4ff30160c90e0119971"
        },
        "date": 1789688135324,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4213973.059895833,
            "unit": "ns",
            "range": "± 161558.9449833903"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2950899.3294270835,
            "unit": "ns",
            "range": "± 69536.06886448726"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 364389.3603515625,
            "unit": "ns",
            "range": "± 1803.6020984207594"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 457447.0657552083,
            "unit": "ns",
            "range": "± 4897.404061326913"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 379453.9052734375,
            "unit": "ns",
            "range": "± 355.07175725214773"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 476561.39274088544,
            "unit": "ns",
            "range": "± 4609.377638837527"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3478300.7213541665,
            "unit": "ns",
            "range": "± 24198.57253182463"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3709230.9557291665,
            "unit": "ns",
            "range": "± 12328.577922549777"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3777734.9869791665,
            "unit": "ns",
            "range": "± 14049.16303240869"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3796441.7122395835,
            "unit": "ns",
            "range": "± 29693.302351181002"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 35806719.46666667,
            "unit": "ns",
            "range": "± 91483.9967134748"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 36313163.71428571,
            "unit": "ns",
            "range": "± 307225.21754370525"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 40594405.92307692,
            "unit": "ns",
            "range": "± 392521.0253025746"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 37752866.97619048,
            "unit": "ns",
            "range": "± 204874.67561980034"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 231549.35310872397,
            "unit": "ns",
            "range": "± 1675.8176293784077"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 342727.978515625,
            "unit": "ns",
            "range": "± 951.0779034960983"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 350548.6236979167,
            "unit": "ns",
            "range": "± 10332.224800009184"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 493054.7073567708,
            "unit": "ns",
            "range": "± 6612.273400715274"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3288136.5052083335,
            "unit": "ns",
            "range": "± 42259.767043318665"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2768815.01171875,
            "unit": "ns",
            "range": "± 34235.55608404052"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2868831.5390625,
            "unit": "ns",
            "range": "± 41387.687433887484"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2829842.5052083335,
            "unit": "ns",
            "range": "± 12953.270938714248"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 25825180.083333332,
            "unit": "ns",
            "range": "± 74872.08553260873"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 26058242.916666668,
            "unit": "ns",
            "range": "± 193431.6996498127"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 27150339.166666668,
            "unit": "ns",
            "range": "± 298799.7657114528"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 25733987.9375,
            "unit": "ns",
            "range": "± 514546.87605018733"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 458916.97705078125,
            "unit": "ns",
            "range": "± 25380.70047193685"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 477123.21370442706,
            "unit": "ns",
            "range": "± 2559.719379169311"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 910942.0302734375,
            "unit": "ns",
            "range": "± 40649.42814744164"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4081798.5885416665,
            "unit": "ns",
            "range": "± 14637.604085158238"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 41317372.102564104,
            "unit": "ns",
            "range": "± 59270.95112834486"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 359232245,
            "unit": "ns",
            "range": "± 3718377.2874009167"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a16cd29501040c35cf2d7ec59b07249b0d28a533",
          "message": "chore(publicapi): record the synthesized record members; per-TFM split for the covariant <Clone>$ lines (#375)\n\n* fix(tfm): ship net5.0/net6.0/net7.0 assemblies — inherited init setters would fail on .NET 5-7\n\nWolfgang.Etl.Abstractions ships per-runtime assemblies, and an init-only setter's IsExternalInit modreq has a different identity in its netstandard2.0 build (internal polyfill) and its net5.0+ builds (System.Runtime). This package's netstandard2.0 assembly is compiled against the former but, on .NET 5/6/7, runs beside the latter, so any write to an inherited options-record property (SkipItemCount / MaximumItemCount / ReportingInterval) from this assembly throws MissingMethodException — the defect Etl-Csv 0.9.0 hit in its release gate (Chris-Wolfgang/Etl-Csv#287). Nothing in this repo writes one today; the extra targets make it impossible to reintroduce. Same remedy as Abstractions, Etl-DbClient and Etl-Csv: each runtime gets an assembly compiled against its matching Abstractions asset.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* docs: changelog fragment instead of a CHANGELOG.md edit; framework lists brought in line\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* chore(publicapi): record the synthesized record members that shipped unrecorded; per-TFM split for the covariant <Clone>$ lines\n\nRS0016 is muzzled by the blanket analyzer severity, so the compiler-synthesized members of every shipped record (<Clone>$, copy ctor, Deconstruct, Equals, GetHashCode, ToString, PrintMembers, EqualityContract, ==/!=) have been shipping without an entry in PublicAPI.Shipped.txt. Harvested by raising RS0016 to warning on the project across every target framework and appended to Shipped — they are already public.\n\nThe <Clone>$ of every record that derives from an Abstractions record has a covariant return (the derived type) on net5.0+ but returns the base type on net462 / netstandard2.0, so those lines cannot live in the shared file. Adopts Try-Pattern's layout: PublicApi/modern and PublicApi/legacy PublicAPI.{Shipped,Unshipped}.txt, wired by IsTargetFrameworkCompatible(net5.0) in the csproj; the shared file keeps the TFM-invariant surface. On PublicApiAnalyzers 5.6.0 RS0017 accepts the <Clone>$ lines in the form RS0016 emits, so the blocker recorded in Chris-Wolfgang/Etl-Csv#263 no longer reproduces once the split is in place. Verified: RS0016 raised again reports nothing on any target; plain Release build has no RS0017.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* chore: changelog fragment (internal) for the PublicAPI backfill\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-17T19:52:26-04:00",
          "tree_id": "75747dbd1b416e6ef58a66658ba2f4752ba7ad24",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/a16cd29501040c35cf2d7ec59b07249b0d28a533"
        },
        "date": 1789689443912,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 2533570.53125,
            "unit": "ns",
            "range": "± 29252.093828976187"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2275686.1901041665,
            "unit": "ns",
            "range": "± 162577.08975665155"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 217476.70450846353,
            "unit": "ns",
            "range": "± 2824.3388565941864"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 260696.716796875,
            "unit": "ns",
            "range": "± 5910.204719122333"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 215818.54036458334,
            "unit": "ns",
            "range": "± 353.1216427002316"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 258731.2234700521,
            "unit": "ns",
            "range": "± 26555.896421243433"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2009267.6927083333,
            "unit": "ns",
            "range": "± 14921.362217785161"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2136014.1549479165,
            "unit": "ns",
            "range": "± 15282.074978101864"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2334063.4947916665,
            "unit": "ns",
            "range": "± 201297.25470106138"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2246639.9518229165,
            "unit": "ns",
            "range": "± 94419.15484637547"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 20021600.5,
            "unit": "ns",
            "range": "± 53190.14194070058"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 19689657.791666668,
            "unit": "ns",
            "range": "± 30828.58267454131"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 22216285.177083332,
            "unit": "ns",
            "range": "± 1154711.3525583502"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 20469092.364583332,
            "unit": "ns",
            "range": "± 432226.20630715817"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 143239.2950846354,
            "unit": "ns",
            "range": "± 116.41957632560258"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 210100.7763671875,
            "unit": "ns",
            "range": "± 5065.213770735058"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 195587.4718424479,
            "unit": "ns",
            "range": "± 555.7996529877782"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 305623.83121744794,
            "unit": "ns",
            "range": "± 4469.62021934575"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2032286.2565104167,
            "unit": "ns",
            "range": "± 7315.010433517945"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 1907473.7083333333,
            "unit": "ns",
            "range": "± 39359.60821556427"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 1674393.71875,
            "unit": "ns",
            "range": "± 15205.57808790351"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 1621493.1471354167,
            "unit": "ns",
            "range": "± 2150.709558256219"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 19777254.65625,
            "unit": "ns",
            "range": "± 75361.40312455935"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 20853069.114583332,
            "unit": "ns",
            "range": "± 375502.92754733027"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 16138255.604166666,
            "unit": "ns",
            "range": "± 14637.903291583907"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 15328067.947916666,
            "unit": "ns",
            "range": "± 81967.03005702043"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 299859.2197265625,
            "unit": "ns",
            "range": "± 10778.445121235689"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 305559.8762207031,
            "unit": "ns",
            "range": "± 12881.161231051285"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 610564.0517578125,
            "unit": "ns",
            "range": "± 10650.768789297821"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 2230415.3216145835,
            "unit": "ns",
            "range": "± 23613.28358274076"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 21234416.822916668,
            "unit": "ns",
            "range": "± 701335.8263025815"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 217458030,
            "unit": "ns",
            "range": "± 7881610.111253427"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9d150bfca2b5f87d0bc239266fe7a2b0d2e92e35",
          "message": "chore(deps): bump benchmark-action/github-action-benchmark (#446)\n\nBumps the github-actions group with 1 update in the / directory: [benchmark-action/github-action-benchmark](https://github.com/benchmark-action/github-action-benchmark).\n\n\nUpdates `benchmark-action/github-action-benchmark` from 1.22.1 to 1.22.2\n- [Release notes](https://github.com/benchmark-action/github-action-benchmark/releases)\n- [Changelog](https://github.com/benchmark-action/github-action-benchmark/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/benchmark-action/github-action-benchmark/compare/52576c92bccf6ac60c8223ec7eb2565637cae9ba...4322e5726e6334590d251fc4f92bec0efafc45dc)\n\n---\nupdated-dependencies:\n- dependency-name: benchmark-action/github-action-benchmark\n  dependency-version: 1.22.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-18T20:35:11-04:00",
          "tree_id": "4215103ce9a1fd0cf6ad84a90f868f1a38e13b7e",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/9d150bfca2b5f87d0bc239266fe7a2b0d2e92e35"
        },
        "date": 1789778785830,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4393865.7265625,
            "unit": "ns",
            "range": "± 30740.750402146143"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3454395.6627604165,
            "unit": "ns",
            "range": "± 3676.0401942913204"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 387767.29215494794,
            "unit": "ns",
            "range": "± 705.314338087144"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 499627.958984375,
            "unit": "ns",
            "range": "± 4001.5998713170543"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 403118.634765625,
            "unit": "ns",
            "range": "± 5883.210434914512"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 510314.0361328125,
            "unit": "ns",
            "range": "± 8741.555352508794"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3877260.8411458335,
            "unit": "ns",
            "range": "± 7092.4910776757415"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 4072526.0338541665,
            "unit": "ns",
            "range": "± 12823.973391200885"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 4170582.578125,
            "unit": "ns",
            "range": "± 7737.324539156346"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3969236.8828125,
            "unit": "ns",
            "range": "± 12257.07912786836"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 38146287.69047619,
            "unit": "ns",
            "range": "± 66990.56154827305"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 36448882.4047619,
            "unit": "ns",
            "range": "± 77784.11332572544"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 38740525,
            "unit": "ns",
            "range": "± 236295.88327743704"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 38869752.64102564,
            "unit": "ns",
            "range": "± 295987.3856644682"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 228951.83797200522,
            "unit": "ns",
            "range": "± 1212.7825759994157"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 358932.1943359375,
            "unit": "ns",
            "range": "± 2476.7683519937505"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 361858.7604166667,
            "unit": "ns",
            "range": "± 7413.187604895753"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 525457.5052083334,
            "unit": "ns",
            "range": "± 32283.41943646673"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3458394.44921875,
            "unit": "ns",
            "range": "± 16915.78961540752"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2865943.7291666665,
            "unit": "ns",
            "range": "± 42054.33334965049"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3149448.9609375,
            "unit": "ns",
            "range": "± 57670.7266429676"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2949814.859375,
            "unit": "ns",
            "range": "± 62625.18353702256"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 26273912.010416668,
            "unit": "ns",
            "range": "± 230004.49690113126"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 26765594.46875,
            "unit": "ns",
            "range": "± 471819.42480852717"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 29146626.760416668,
            "unit": "ns",
            "range": "± 481664.436624412"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 25668199.760416668,
            "unit": "ns",
            "range": "± 123756.00920757616"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 505780.732421875,
            "unit": "ns",
            "range": "± 13586.965777498403"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 505302.7386067708,
            "unit": "ns",
            "range": "± 2300.3196902471877"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 959422.9427083334,
            "unit": "ns",
            "range": "± 18814.241119319926"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4558662.817708333,
            "unit": "ns",
            "range": "± 70573.79177509125"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 39242696.512820505,
            "unit": "ns",
            "range": "± 187071.00399964157"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 369616156,
            "unit": "ns",
            "range": "± 2825837.4417004245"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ac95d7bbac0380b6448450c025825ba6d55ef7af",
          "message": "build: adopt Wolfgang.Etl.Abstractions 0.25.0 (contract tests take the base config through CreateSut) (#443)\n\n* build: adopt Wolfgang.Etl.Abstractions / TestKit / TestKit.Xunit 0.25.0\n\nThe base contract classes now take the base configuration through CreateSut(int itemCount, int maximumItemCount, int skipItemCount, int reportingInterval); every implementer forwards the three values into its options record. Tests that configured a stage through the now-deprecated base setters configure through the record instead; the vestigial CreateSutWithTimer overrides go (Chris-Wolfgang/ETL-Abstractions#372 removes the member next).\n\nFixedWidth's Binary/MultiRecord records were standalone and could not carry the base configuration; they now derive from the base records (stages pass them to base(options)); FixedWidthMultiRecordExtractor gains a (TextReader, options, logger) ctor; new FixedWidthTransformerOptions + ctor. New surface recorded in PublicAPI.Unshipped.txt.\n\nVerified locally: Release build 0 errors; unit suites green on net462 / netcoreapp3.1 / net10.0; coverage gate reproduced with no class below 90 %.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* build(test): reference TestKit / TestKit.Xunit 0.25.0 in the unit-test project\n\nThe adoption commit bumped Abstractions but left the unit-test project on TestKit 0.24.0; a stale project.assets.json (restored against the local 0.25.0 feed) hid it locally while CI failed with CS0534 on the old CreateSut(int) contract.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-18T21:24:37-04:00",
          "tree_id": "d72294531f07551cc4f9ce8a8a973f889f380f4b",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/ac95d7bbac0380b6448450c025825ba6d55ef7af"
        },
        "date": 1789781388436,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3837814.8880208335,
            "unit": "ns",
            "range": "± 19672.049574601944"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3029137.9817708335,
            "unit": "ns",
            "range": "± 5886.08602348476"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 351807.3818359375,
            "unit": "ns",
            "range": "± 2382.790983378185"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 471753.72477213544,
            "unit": "ns",
            "range": "± 2945.9411104117357"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 383691.1344401042,
            "unit": "ns",
            "range": "± 1231.6787006739548"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 476307.4000651042,
            "unit": "ns",
            "range": "± 3440.5553632809665"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3571296.9674479165,
            "unit": "ns",
            "range": "± 16456.527391991454"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3698210.7565104165,
            "unit": "ns",
            "range": "± 20103.033804343697"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3976104.2578125,
            "unit": "ns",
            "range": "± 6300.803004147195"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3657942.609375,
            "unit": "ns",
            "range": "± 25572.69432797564"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 35445847.57777778,
            "unit": "ns",
            "range": "± 91733.92783083586"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 36643251.85714286,
            "unit": "ns",
            "range": "± 169828.57910033994"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 39106697.974358976,
            "unit": "ns",
            "range": "± 192712.6665118539"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 36785272.76190477,
            "unit": "ns",
            "range": "± 50061.43255787158"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 243162.4765625,
            "unit": "ns",
            "range": "± 2399.313142250751"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 356849.22835286456,
            "unit": "ns",
            "range": "± 1983.5556165112773"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 342669.57828776044,
            "unit": "ns",
            "range": "± 3056.5087890693776"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 472951.0013020833,
            "unit": "ns",
            "range": "± 3023.197002524317"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3484678.875,
            "unit": "ns",
            "range": "± 4755.865914043567"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3038961.6640625,
            "unit": "ns",
            "range": "± 71831.94743629117"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2846473.2408854165,
            "unit": "ns",
            "range": "± 13771.7526507685"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3000062.5924479165,
            "unit": "ns",
            "range": "± 46590.78093212115"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 26790463.479166668,
            "unit": "ns",
            "range": "± 386801.8507637004"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25254527.239583332,
            "unit": "ns",
            "range": "± 398529.4113059653"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 34047170.66666667,
            "unit": "ns",
            "range": "± 2016973.5080775789"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 25594224.291666668,
            "unit": "ns",
            "range": "± 69250.87549134457"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 410831.0481770833,
            "unit": "ns",
            "range": "± 8311.05268443634"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 386337.94026692706,
            "unit": "ns",
            "range": "± 6934.176114394433"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 818717.5462239584,
            "unit": "ns",
            "range": "± 6622.520548731181"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4556324.848958333,
            "unit": "ns",
            "range": "± 29614.849121828855"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 36695236.76190476,
            "unit": "ns",
            "range": "± 487793.0653902083"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 357766111.6666667,
            "unit": "ns",
            "range": "± 2472068.679723388"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e6bb6be4b489d653bd897483b99fec110359b878",
          "message": "refactor: options constructor assigns backing fields, not the deprecated setters (#441) (#445)\n\nEvery `{ get; [Obsolete] set; }` property now has an explicit backing field the constructor / ApplyOptions writes, so the constructor no longer calls the setters it deprecates and the CS0618 pragma blocks that wrapped those writes are dropped (observation-only reads keep theirs). The only validating setter (`StartByteOffset`) was already guarded on the record's init accessor, so no record change was needed; the four `ResolvedEncoding` observation reads stay as the issue scopes.\n\nVerified locally: Release build 0 errors; unit suites green on net462 / net10.0; coverage gate reproduced with no class below 90 %.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-18T22:08:13-04:00",
          "tree_id": "d47b8212aa68a030a34935b5e98ae7701f48b20f",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/e6bb6be4b489d653bd897483b99fec110359b878"
        },
        "date": 1789784019742,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4053145.2838541665,
            "unit": "ns",
            "range": "± 140671.6338095323"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3197935.57421875,
            "unit": "ns",
            "range": "± 9000.882097174528"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 361912.173828125,
            "unit": "ns",
            "range": "± 3562.6199632357557"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 481253.8548177083,
            "unit": "ns",
            "range": "± 3924.6229302121233"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 386668.4270833333,
            "unit": "ns",
            "range": "± 200.7823237939365"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 499938.8121744792,
            "unit": "ns",
            "range": "± 3360.704293551268"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3705739.8059895835,
            "unit": "ns",
            "range": "± 138573.76827846665"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3692228.5078125,
            "unit": "ns",
            "range": "± 18346.093835071097"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3811338.8255208335,
            "unit": "ns",
            "range": "± 17618.55841208425"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3682941.6197916665,
            "unit": "ns",
            "range": "± 25175.181555807983"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 36117548.666666664,
            "unit": "ns",
            "range": "± 101749.9505692417"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 36107320.92857143,
            "unit": "ns",
            "range": "± 219488.72304199953"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 38506675.35897436,
            "unit": "ns",
            "range": "± 81517.3741707518"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 37306105.14285714,
            "unit": "ns",
            "range": "± 200396.43541415242"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 230731.71427408853,
            "unit": "ns",
            "range": "± 1536.3397356258376"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 353173.46630859375,
            "unit": "ns",
            "range": "± 1021.1738616028657"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 339029.17399088544,
            "unit": "ns",
            "range": "± 10472.959945572024"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 472287.0042317708,
            "unit": "ns",
            "range": "± 753.8058699367491"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3508941.83984375,
            "unit": "ns",
            "range": "± 2534.9680905833666"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2967389.4140625,
            "unit": "ns",
            "range": "± 9098.999232283653"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2880573.8684895835,
            "unit": "ns",
            "range": "± 41399.525537952526"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2853070.828125,
            "unit": "ns",
            "range": "± 7678.1611366812085"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 24702188.427083332,
            "unit": "ns",
            "range": "± 6791.846727730373"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25076510.96875,
            "unit": "ns",
            "range": "± 98073.26405744757"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 29880166.78125,
            "unit": "ns",
            "range": "± 354119.66464785405"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 25342963.125,
            "unit": "ns",
            "range": "± 38564.30665643558"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 399168.8766276042,
            "unit": "ns",
            "range": "± 4038.0750203242033"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 409050.21468098956,
            "unit": "ns",
            "range": "± 2814.98838605248"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 855624.5494791666,
            "unit": "ns",
            "range": "± 14487.077934813478"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4466941.5390625,
            "unit": "ns",
            "range": "± 61443.23409477507"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 36566073.0952381,
            "unit": "ns",
            "range": "± 276929.62432384334"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 359928334.3333333,
            "unit": "ns",
            "range": "± 3450854.0946389395"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6c0dd6d70cb009386c14eb8c50ac108632f0f146",
          "message": "refactor: constructor overloads — dead defaults dropped (S3427), remaining RS0026 justified (#479)\n\nResolves the 5 S3427 and 2 RS0026 alerts on the stage constructors.\n\nVerified locally: Release build 0 errors; unit suites green on net462 / net10.0.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-19T15:10:59-04:00",
          "tree_id": "34acaa45bd4302cb2b70f4de9b378e4bf604e447",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/6c0dd6d70cb009386c14eb8c50ac108632f0f146"
        },
        "date": 1789845378114,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4221890.2421875,
            "unit": "ns",
            "range": "± 32859.73004604998"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3065739.046875,
            "unit": "ns",
            "range": "± 5467.8830845060165"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 364176.7845052083,
            "unit": "ns",
            "range": "± 1190.9445211497675"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 449642.2913411458,
            "unit": "ns",
            "range": "± 4311.568907860012"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 382748.76839192706,
            "unit": "ns",
            "range": "± 1967.4529679275659"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 492387.1373697917,
            "unit": "ns",
            "range": "± 14304.293744957013"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3798868.95703125,
            "unit": "ns",
            "range": "± 15953.082286652865"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3630026.3606770835,
            "unit": "ns",
            "range": "± 30134.584394848946"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3714229.6380208335,
            "unit": "ns",
            "range": "± 4682.635676309846"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3669283.17578125,
            "unit": "ns",
            "range": "± 13535.074714872677"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 35965181.14285714,
            "unit": "ns",
            "range": "± 96616.30271280748"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 35901222.547619045,
            "unit": "ns",
            "range": "± 175821.74182018908"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 39492752.76923076,
            "unit": "ns",
            "range": "± 317608.9385089847"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 36748632.21428571,
            "unit": "ns",
            "range": "± 109476.0095618035"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 222260.1591796875,
            "unit": "ns",
            "range": "± 393.2162109017296"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 346434.90771484375,
            "unit": "ns",
            "range": "± 1086.6564342534934"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 362526.3655598958,
            "unit": "ns",
            "range": "± 10624.067541359505"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 483835.1725260417,
            "unit": "ns",
            "range": "± 10411.755712759355"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3407560.265625,
            "unit": "ns",
            "range": "± 5540.2174137338525"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2938595.08203125,
            "unit": "ns",
            "range": "± 6378.793610178134"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2861865.421875,
            "unit": "ns",
            "range": "± 9272.590473103723"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2941798.6419270835,
            "unit": "ns",
            "range": "± 8766.103907965047"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 25126643.5,
            "unit": "ns",
            "range": "± 52518.81574720871"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25556850.0625,
            "unit": "ns",
            "range": "± 94008.18231235434"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 27049688.8125,
            "unit": "ns",
            "range": "± 181549.24621152156"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 26554379.260416668,
            "unit": "ns",
            "range": "± 172353.63390951967"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 472329.123046875,
            "unit": "ns",
            "range": "± 10803.596706890841"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 470405.0009765625,
            "unit": "ns",
            "range": "± 19714.50373531773"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 945835.1048177084,
            "unit": "ns",
            "range": "± 24502.30463368765"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4638172.830729167,
            "unit": "ns",
            "range": "± 52460.52875666014"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 37103694.64285714,
            "unit": "ns",
            "range": "± 149724.68465059335"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 363825913,
            "unit": "ns",
            "range": "± 4809261.57430317"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cd59019b792906beb42e2e9b5fdccd8b74ebe6d2",
          "message": "chore(analyzers): S1133 off — every [Obsolete] here is a scheduled removal (#478)\n\nResolves the 34 S1133 alerts on the deliberate obsolete members.\n\nVerified locally: Release build 0 errors.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-19T15:50:40-04:00",
          "tree_id": "e583866249bf59ede204a69e0c56ffb0a6ba9503",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/cd59019b792906beb42e2e9b5fdccd8b74ebe6d2"
        },
        "date": 1789847734976,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 2698571.53125,
            "unit": "ns",
            "range": "± 17068.510655118742"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2279808.7291666665,
            "unit": "ns",
            "range": "± 54823.151633147594"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 229157.19702148438,
            "unit": "ns",
            "range": "± 8754.116440946082"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 271024.8639322917,
            "unit": "ns",
            "range": "± 11342.617766111909"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 249324.19091796875,
            "unit": "ns",
            "range": "± 1313.0722967450827"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 290671.87581380206,
            "unit": "ns",
            "range": "± 11748.686975011786"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2398390.8515625,
            "unit": "ns",
            "range": "± 21389.201924730933"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2465851.8815104165,
            "unit": "ns",
            "range": "± 62565.81643302763"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2522061.22265625,
            "unit": "ns",
            "range": "± 8726.07449480128"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2533114.0755208335,
            "unit": "ns",
            "range": "± 21596.68459026529"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 23695872.739583332,
            "unit": "ns",
            "range": "± 124559.36892166878"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 24302561.739583332,
            "unit": "ns",
            "range": "± 173170.1352023053"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 25111981.84375,
            "unit": "ns",
            "range": "± 205152.6514330458"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 24450993.177083332,
            "unit": "ns",
            "range": "± 473833.8703482307"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 166494.60864257812,
            "unit": "ns",
            "range": "± 971.7830548580188"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 243791.55834960938,
            "unit": "ns",
            "range": "± 5597.517392834006"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 232382.69563802084,
            "unit": "ns",
            "range": "± 5080.621494686761"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 321759.95817057294,
            "unit": "ns",
            "range": "± 3254.7845243984257"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2369104.30078125,
            "unit": "ns",
            "range": "± 8321.044873143548"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2278380.5455729165,
            "unit": "ns",
            "range": "± 65829.12885103164"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 1952937.4921875,
            "unit": "ns",
            "range": "± 10673.82030059683"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 1888138.12890625,
            "unit": "ns",
            "range": "± 28602.768978592827"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 20585265.020833332,
            "unit": "ns",
            "range": "± 182674.19891401543"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 20890749,
            "unit": "ns",
            "range": "± 87659.18650163773"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 18875653.802083332,
            "unit": "ns",
            "range": "± 156200.64452458834"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 18421676.03125,
            "unit": "ns",
            "range": "± 131910.8369509444"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 361541.625,
            "unit": "ns",
            "range": "± 14790.408211747705"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 345622.48356119794,
            "unit": "ns",
            "range": "± 8237.254303276271"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 673851.5696614584,
            "unit": "ns",
            "range": "± 16190.27835442999"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 2674644.8020833335,
            "unit": "ns",
            "range": "± 28546.113554898006"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 27338624.833333332,
            "unit": "ns",
            "range": "± 789553.5707274474"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 254198083.66666666,
            "unit": "ns",
            "range": "± 922428.000782491"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bb21e7f9a241f404a78c3f43ee9dcc9a06f18f5a",
          "message": "chore: src doc/comment fixes and justified suppressions (inheritdoc, S125, S2094, ReSharper ids) (#481)\n\nResolves 7 InspectCode alerts in src that are documentation, comments or justified suppressions.\n\nVerified locally: Release build 0 errors.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-19T18:51:27-04:00",
          "tree_id": "af4ce0f15c087bce4d0ca999708f6126f72d7e42",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/bb21e7f9a241f404a78c3f43ee9dcc9a06f18f5a"
        },
        "date": 1789858589123,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 2963670.8359375,
            "unit": "ns",
            "range": "± 31897.063905107236"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2401235.6953125,
            "unit": "ns",
            "range": "± 31493.458334657626"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 276596.2171223958,
            "unit": "ns",
            "range": "± 1093.1550095312316"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 338663.42887369794,
            "unit": "ns",
            "range": "± 8553.273425170899"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 308378.2766927083,
            "unit": "ns",
            "range": "± 109.40847579092451"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 367646.69905598956,
            "unit": "ns",
            "range": "± 7810.385893450135"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2782306.5989583335,
            "unit": "ns",
            "range": "± 59155.59171997411"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2777271.81640625,
            "unit": "ns",
            "range": "± 29513.808715598534"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2962424.2018229165,
            "unit": "ns",
            "range": "± 6553.578976987545"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3063617.20703125,
            "unit": "ns",
            "range": "± 22215.27007063941"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 27331107.989583332,
            "unit": "ns",
            "range": "± 83898.65464912962"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 28329660.510416668,
            "unit": "ns",
            "range": "± 510603.7407895726"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 30345535.3125,
            "unit": "ns",
            "range": "± 715061.201936106"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 29591208.645833332,
            "unit": "ns",
            "range": "± 225573.07048697805"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 178131.25630696616,
            "unit": "ns",
            "range": "± 790.9544826502146"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 276827.4069010417,
            "unit": "ns",
            "range": "± 388.7815855709742"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 262214.37613932294,
            "unit": "ns",
            "range": "± 6370.671466770959"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 375976.23746744794,
            "unit": "ns",
            "range": "± 7325.020641209034"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2672786.5859375,
            "unit": "ns",
            "range": "± 6377.114018855858"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2339337.9752604165,
            "unit": "ns",
            "range": "± 7600.988291172277"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2308481.4934895835,
            "unit": "ns",
            "range": "± 54674.259464594536"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2217098.3815104165,
            "unit": "ns",
            "range": "± 8696.288530053618"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 20756830.958333332,
            "unit": "ns",
            "range": "± 431200.7534576461"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 20368644.635416668,
            "unit": "ns",
            "range": "± 795261.448358667"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 21633459.583333332,
            "unit": "ns",
            "range": "± 483859.19760624226"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 19674623.885416668,
            "unit": "ns",
            "range": "± 32758.504926147336"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 315613.76904296875,
            "unit": "ns",
            "range": "± 5365.468841944368"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 315399.08837890625,
            "unit": "ns",
            "range": "± 19076.211320344213"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 659687.3147786459,
            "unit": "ns",
            "range": "± 5682.187522612626"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 3190035.8841145835,
            "unit": "ns",
            "range": "± 19127.92399381135"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 28201778.302083332,
            "unit": "ns",
            "range": "± 186474.18376636578"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 277405070.8333333,
            "unit": "ns",
            "range": "± 1357571.394673622"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0f19c0941f9909646e6ef8a019e077f4986c21f2",
          "message": "fix(options): keep the binary / multi-record records standalone — deriving broke <Clone>$ on legacy TFMs (#485)\n\n#443 made FixedWidthBinaryExtractorOptions, FixedWidthBinaryLoaderOptions and FixedWidthMultiRecordExtractorOptions derive from ExtractorOptions / LoaderOptions. On net462 / net481 / netstandard2.0 (no covariant returns) a derived record's synthesized <Clone>$ returns the base type, so callers compiled against 0.12.0 that use a with-expression hit MissingMethodException (ApiCompat CP0002 x9 against the 0.12.0 baseline). Until the 2026-12-15 wave (#373) the three records carry the four shared settings themselves — same init-time validation as the base records, same defaults (the abort policy is taken from a base instance because DefaultItemErrorPolicy is internal there) — and project onto a base record through an internal ToExtractorOptions() / ToLoaderOptions() the constructors hand to base(). PublicAPI: the derived-form entries (override Equals(base), per-TFM <Clone>$ overrides) are removed from Shipped, the standalone <Clone>$ lines that 0.12.0 actually shipped are restored, and the four properties x3 are recorded as Unshipped.\n\nVerified: dotnet pack against the 0.12.0 baseline is clean (was 9 x CP0002); Release build 0 errors; suites green on net462 / netcoreapp3.1 / net10.0; coverage gate reproduced.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-20T10:46:59-04:00",
          "tree_id": "14106f0db3e1b0371f52e036061e0d537a01cc56",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/0f19c0941f9909646e6ef8a019e077f4986c21f2"
        },
        "date": 1789915935977,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4343393.145833333,
            "unit": "ns",
            "range": "± 85960.80834136608"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3181776.80078125,
            "unit": "ns",
            "range": "± 18727.602793642294"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 364707.8795572917,
            "unit": "ns",
            "range": "± 1397.475717001789"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 461383.07535807294,
            "unit": "ns",
            "range": "± 7327.085197832655"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 387551.36572265625,
            "unit": "ns",
            "range": "± 516.1381602710145"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 491464.6376953125,
            "unit": "ns",
            "range": "± 2309.736997084481"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3718713.3723958335,
            "unit": "ns",
            "range": "± 9174.973772203202"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3821848.9166666665,
            "unit": "ns",
            "range": "± 40361.326021696"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3806071.2994791665,
            "unit": "ns",
            "range": "± 12346.979876836891"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 4059857.8671875,
            "unit": "ns",
            "range": "± 32903.94204865687"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 37251495.85714286,
            "unit": "ns",
            "range": "± 221617.96106703777"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 36805895.666666664,
            "unit": "ns",
            "range": "± 122910.84324130138"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 38258466.09523809,
            "unit": "ns",
            "range": "± 154745.74283843642"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 38462008.9047619,
            "unit": "ns",
            "range": "± 190586.5133170195"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 234551.5372721354,
            "unit": "ns",
            "range": "± 990.0618923215111"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 356280.0071614583,
            "unit": "ns",
            "range": "± 1543.220250377365"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 360871.3665364583,
            "unit": "ns",
            "range": "± 5297.730240170671"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 476828.1497395833,
            "unit": "ns",
            "range": "± 5435.206320518239"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3391510.63671875,
            "unit": "ns",
            "range": "± 12047.67854923659"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3052234.50390625,
            "unit": "ns",
            "range": "± 3587.01056920141"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2904079.15625,
            "unit": "ns",
            "range": "± 45066.967489464914"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2828890.8489583335,
            "unit": "ns",
            "range": "± 10122.701918877592"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 25261670.4375,
            "unit": "ns",
            "range": "± 608504.3063725887"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25221636.5,
            "unit": "ns",
            "range": "± 31870.537434873848"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 27916451.270833332,
            "unit": "ns",
            "range": "± 281309.49800865276"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 26516211.020833332,
            "unit": "ns",
            "range": "± 236672.0621087292"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 481951.99169921875,
            "unit": "ns",
            "range": "± 12125.208236488575"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 445421.9544270833,
            "unit": "ns",
            "range": "± 8845.030333130586"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 946375.6318359375,
            "unit": "ns",
            "range": "± 17543.73718861962"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4601347.513020833,
            "unit": "ns",
            "range": "± 52004.06031796307"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 42756043.75,
            "unit": "ns",
            "range": "± 111177.86958615383"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 371613720.3333333,
            "unit": "ns",
            "range": "± 4482865.8652974805"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "95b1f4ad4b8e22803d955928d9070580f72c66c5",
          "message": "build(analyzers): S3427 off for the three base-stage files until the 2026-12-15 wave (#496)\n\nCompanion of the constructor-default revert: the defaults come back for\n0.13.0 and the rule is silenced for exactly those files until #495.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-22T09:10:42-04:00",
          "tree_id": "7d27670d94033f15b98453f97a4d5a3d183ac189",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/95b1f4ad4b8e22803d955928d9070580f72c66c5"
        },
        "date": 1790083044276,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4234358.197916667,
            "unit": "ns",
            "range": "± 26816.969154499584"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3163417.3619791665,
            "unit": "ns",
            "range": "± 26296.83741232225"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 385476.77880859375,
            "unit": "ns",
            "range": "± 2221.901608436595"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 465526.16129557294,
            "unit": "ns",
            "range": "± 5122.2097356055265"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 387706.1754557292,
            "unit": "ns",
            "range": "± 1516.0728486522735"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 462455.14013671875,
            "unit": "ns",
            "range": "± 4641.704364724349"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3604141.9921875,
            "unit": "ns",
            "range": "± 21445.405637633234"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3686202.8971354165,
            "unit": "ns",
            "range": "± 28051.702083589476"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3879906.4986979165,
            "unit": "ns",
            "range": "± 13373.00136759519"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3698133.0716145835,
            "unit": "ns",
            "range": "± 4278.2703983163365"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 36996262.69047619,
            "unit": "ns",
            "range": "± 70916.81671847288"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 36650616.5,
            "unit": "ns",
            "range": "± 214486.24597541915"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 39558818.12820513,
            "unit": "ns",
            "range": "± 120795.39519443273"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 37402638.45238095,
            "unit": "ns",
            "range": "± 77525.21459151768"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 230174.8367513021,
            "unit": "ns",
            "range": "± 1463.3581956049895"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 347226.0992838542,
            "unit": "ns",
            "range": "± 1283.8172617624143"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 349721.125,
            "unit": "ns",
            "range": "± 13846.887279615215"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 498882.6813151042,
            "unit": "ns",
            "range": "± 11730.688339548817"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3244622.5716145835,
            "unit": "ns",
            "range": "± 16307.46423661184"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2959186.7552083335,
            "unit": "ns",
            "range": "± 45233.50381098076"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2996698.3984375,
            "unit": "ns",
            "range": "± 89315.22783640849"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2840449.26171875,
            "unit": "ns",
            "range": "± 6333.41917234628"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 25328235.364583332,
            "unit": "ns",
            "range": "± 605506.5963815092"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 27085663.3125,
            "unit": "ns",
            "range": "± 646383.8993500198"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 28009353.427083332,
            "unit": "ns",
            "range": "± 301497.1763258413"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 26106439.21875,
            "unit": "ns",
            "range": "± 279428.2726311249"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 459285.0699869792,
            "unit": "ns",
            "range": "± 13937.07844467478"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 475348.9303385417,
            "unit": "ns",
            "range": "± 14626.398033125073"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 896695.2783203125,
            "unit": "ns",
            "range": "± 24042.692306260506"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4577518.739583333,
            "unit": "ns",
            "range": "± 52152.722847648176"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 38136002.166666664,
            "unit": "ns",
            "range": "± 148780.11460065265"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 375244043,
            "unit": "ns",
            "range": "± 1655732.9511862714"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6ec800c5a1191e416be94a527c8f43eed7fdf1fd",
          "message": "revert: keep the five `= null` constructor defaults for 0.13.0 (#497)\n\n* revert: keep the five `= null` constructor defaults for 0.13.0\n\nRestores the defaults #479 dropped on FixedWidthExtractor / FixedWidthLoader /\nFixedWidthTransformer (the RS0026 justifications stay) so the release ships\nwith no public-signature change: the ten `*REMOVED*`/replacement lines leave\nPublicAPI.Unshipped.txt, which keeps only genuine additions. Removal is\nrescheduled to the 2026-12-15 wave (#495); S3427 is silenced for the three\nfiles by the companion .editorconfig PR.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* changelog: the fragment also covers the dated S3427 suppression\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* changelog: fragment for keeping the constructor defaults\n\nThe fragment check counts ADDED files; the reworded #479-era fragment is a\nmodification, so the revert needs a fragment of its own.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-22T10:23:01-04:00",
          "tree_id": "3a2c04b131504022d47e425dba965517f8e0bf94",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/6ec800c5a1191e416be94a527c8f43eed7fdf1fd"
        },
        "date": 1790088266275,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3127839.5286458335,
            "unit": "ns",
            "range": "± 33651.809369847"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2367632.2942708335,
            "unit": "ns",
            "range": "± 58581.09120587832"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 276320.4049479167,
            "unit": "ns",
            "range": "± 1095.1307421455604"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 345844.1643880208,
            "unit": "ns",
            "range": "± 6307.9736647832"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 299939.73258463544,
            "unit": "ns",
            "range": "± 2351.5846256802597"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 350741.19873046875,
            "unit": "ns",
            "range": "± 8948.077397671957"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2863378.0677083335,
            "unit": "ns",
            "range": "± 18216.438418641592"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2798917.3763020835,
            "unit": "ns",
            "range": "± 24815.764123461635"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3011480.2447916665,
            "unit": "ns",
            "range": "± 59367.179961178925"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2889035.5260416665,
            "unit": "ns",
            "range": "± 22532.221284327363"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 27805215.53125,
            "unit": "ns",
            "range": "± 89830.57035461454"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 27668670.270833332,
            "unit": "ns",
            "range": "± 237090.00479762082"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 30131830.572916668,
            "unit": "ns",
            "range": "± 96421.45967382059"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 28257740.541666668,
            "unit": "ns",
            "range": "± 36849.508987309375"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 180491.24869791666,
            "unit": "ns",
            "range": "± 210.5100322247941"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 277744.16015625,
            "unit": "ns",
            "range": "± 792.5805629020788"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 254344.95540364584,
            "unit": "ns",
            "range": "± 4424.367239550591"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 377412.4876302083,
            "unit": "ns",
            "range": "± 4535.528680656048"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2761924.0872395835,
            "unit": "ns",
            "range": "± 52084.56447676"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2321097.8307291665,
            "unit": "ns",
            "range": "± 5416.884732751967"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2267379.8190104165,
            "unit": "ns",
            "range": "± 14192.169371151374"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2205338.3528645835,
            "unit": "ns",
            "range": "± 21041.954983406777"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 19605952.052083332,
            "unit": "ns",
            "range": "± 362685.5161147737"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 20027908.916666668,
            "unit": "ns",
            "range": "± 124776.28045873748"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 21726904.958333332,
            "unit": "ns",
            "range": "± 203745.40151630508"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 19743394.239583332,
            "unit": "ns",
            "range": "± 125851.60017390852"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 320730.36311848956,
            "unit": "ns",
            "range": "± 12055.04443994503"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 297942.70849609375,
            "unit": "ns",
            "range": "± 3855.9281277176997"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 630834.2799479166,
            "unit": "ns",
            "range": "± 4911.779607213269"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 3066478.2682291665,
            "unit": "ns",
            "range": "± 6498.75042951812"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 28150227.791666668,
            "unit": "ns",
            "range": "± 78829.88015588347"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 282383760.3333333,
            "unit": "ns",
            "range": "± 934142.7688402792"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "913236cf30d9ddf5bc66d7d6258b0a05fe01ad69",
          "message": "build: adopt Wolfgang.Etl.Abstractions / ErrorPolicies / TestKit / TestKit.Xunit 0.26.0 (#500)\n\nDependency bump only: 0.26.0 declares IsTrimmable / IsAotCompatible on net8.0+\nand carries no public API change from 0.25.0, so no source changes are needed.\nRelease build and net10.0 test pass verified locally.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-22T12:20:40-04:00",
          "tree_id": "45c2c3729fa2762499c65cd30e22ab42521b5a69",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/913236cf30d9ddf5bc66d7d6258b0a05fe01ad69"
        },
        "date": 1790094369519,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4542205.8828125,
            "unit": "ns",
            "range": "± 180895.23729473745"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3265805.3958333335,
            "unit": "ns",
            "range": "± 59133.80700920581"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 376577.64762369794,
            "unit": "ns",
            "range": "± 623.1979549406949"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 482219.96305338544,
            "unit": "ns",
            "range": "± 6791.925762337715"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 391995.88688151044,
            "unit": "ns",
            "range": "± 4578.960194032883"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 480454.49039713544,
            "unit": "ns",
            "range": "± 7229.7302199800915"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3520501.8776041665,
            "unit": "ns",
            "range": "± 40444.21359140169"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3677990.1106770835,
            "unit": "ns",
            "range": "± 80898.2754988755"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3783202.2291666665,
            "unit": "ns",
            "range": "± 17800.962025786488"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3723055.5481770835,
            "unit": "ns",
            "range": "± 34493.88032392189"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 37261814.190476194,
            "unit": "ns",
            "range": "± 923731.970145811"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 36840517.38095238,
            "unit": "ns",
            "range": "± 107287.4331561078"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 38821427.76923077,
            "unit": "ns",
            "range": "± 61087.4045314126"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 37793994.59523809,
            "unit": "ns",
            "range": "± 140515.32905819683"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 228536.1023763021,
            "unit": "ns",
            "range": "± 1723.782513609765"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 340844.490234375,
            "unit": "ns",
            "range": "± 274.029799826969"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 362976.0205078125,
            "unit": "ns",
            "range": "± 7711.3526178110515"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 475618.6334635417,
            "unit": "ns",
            "range": "± 10625.730442714297"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3362765.34765625,
            "unit": "ns",
            "range": "± 44004.02779333265"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2838272.16015625,
            "unit": "ns",
            "range": "± 5574.348862234923"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2880357.3997395835,
            "unit": "ns",
            "range": "± 52187.66758339578"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2889618.0638020835,
            "unit": "ns",
            "range": "± 15233.207087796469"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 25105929.020833332,
            "unit": "ns",
            "range": "± 243448.1285420877"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 24562009.614583332,
            "unit": "ns",
            "range": "± 45783.20108050615"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 27602091.010416668,
            "unit": "ns",
            "range": "± 246971.32134717397"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 25166830.979166668,
            "unit": "ns",
            "range": "± 19390.45901954378"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 473620.78792317706,
            "unit": "ns",
            "range": "± 22456.168438495795"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 443570.9361979167,
            "unit": "ns",
            "range": "± 13032.818480905533"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 899071.0651041666,
            "unit": "ns",
            "range": "± 9837.162090498161"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4705820.083333333,
            "unit": "ns",
            "range": "± 31701.082488976943"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 38580234.256410256,
            "unit": "ns",
            "range": "± 143490.40258490425"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 361182827.6666667,
            "unit": "ns",
            "range": "± 2108088.45698285"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bf07e1ba1e114173bf6b2dd414b70a1fd0bbfe30",
          "message": "docs(changelog): take the template's fragment README (repo-template#630) (#512)\n\nTwo additions: a label added after the fragment check ran does not reach a re-run (the re-run replays the original payload - push a commit instead), and the list of src/ files that never need a fragment (nested .editorconfig, globalconfig/ruleset/DotSettings, PublicAPI baselines) - the rule this repository's changelog.ps1 already implements.\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-09-22T19:05:32-04:00",
          "tree_id": "4991ab4341169552c83df8f3da6d5f1363dad8a1",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/bf07e1ba1e114173bf6b2dd414b70a1fd0bbfe30"
        },
        "date": 1790118617828,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 2792322.43359375,
            "unit": "ns",
            "range": "± 60389.51144728614"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 1959869.0950520833,
            "unit": "ns",
            "range": "± 41203.87630589401"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 203319.42447916666,
            "unit": "ns",
            "range": "± 1843.2014632275846"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 251452.5304361979,
            "unit": "ns",
            "range": "± 7313.029037742201"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 222119.87117513022,
            "unit": "ns",
            "range": "± 13343.321560352886"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 275614.2373046875,
            "unit": "ns",
            "range": "± 6426.716719714328"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 1967471.1731770833,
            "unit": "ns",
            "range": "± 2583.290863214022"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2085889.9869791667,
            "unit": "ns",
            "range": "± 86950.7524335493"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2080343.734375,
            "unit": "ns",
            "range": "± 25941.641785750704"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2042972.5885416667,
            "unit": "ns",
            "range": "± 28705.1786619035"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 20189607.958333332,
            "unit": "ns",
            "range": "± 783466.1298508856"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 19412826.260416668,
            "unit": "ns",
            "range": "± 199204.5030752036"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 20191691.416666668,
            "unit": "ns",
            "range": "± 399280.00610333134"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 20733243.4375,
            "unit": "ns",
            "range": "± 957579.5002055103"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 146298.0535481771,
            "unit": "ns",
            "range": "± 471.8474291667003"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 211050.21061197916,
            "unit": "ns",
            "range": "± 5839.481118351014"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 191057.1847330729,
            "unit": "ns",
            "range": "± 1475.4707985597925"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 279375.25862630206,
            "unit": "ns",
            "range": "± 1211.306107064657"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2119673.5455729165,
            "unit": "ns",
            "range": "± 126820.52901433862"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 1826413.3365885417,
            "unit": "ns",
            "range": "± 76988.486964385"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 1601253.9622395833,
            "unit": "ns",
            "range": "± 7524.198049277367"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 1618716.2565104167,
            "unit": "ns",
            "range": "± 22603.97440057775"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 19139604.90625,
            "unit": "ns",
            "range": "± 136987.704324878"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 18549926.4375,
            "unit": "ns",
            "range": "± 368360.36250957905"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 18576496.114583332,
            "unit": "ns",
            "range": "± 404261.1064803189"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 16929755.192708332,
            "unit": "ns",
            "range": "± 207901.73947592248"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 320097.09358723956,
            "unit": "ns",
            "range": "± 10746.17557898287"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 318008.29239908856,
            "unit": "ns",
            "range": "± 8744.611736265906"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 598337.1272786459,
            "unit": "ns",
            "range": "± 27734.063241277432"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 2179111.4283854165,
            "unit": "ns",
            "range": "± 17740.715143336307"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 20437433.520833332,
            "unit": "ns",
            "range": "± 971755.805610578"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 211909880.55555555,
            "unit": "ns",
            "range": "± 12301913.395376652"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d79c08690648aed90b76e1f8dfcf03043bba04a",
          "message": "Release v0.13.0 — options records on the Abstractions base, net5–7 assets, Abstractions 0.26.0 (#516)\n\n* ci: review round 2 — workflow concurrency groups and analyzer-config coverage\n\n- concurrency: cancel superseded runs on stryker.yaml workflow-security.yaml\n- .editorconfig: analyzer sections / files for project categories that were running at default severity\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* chore: review polish — MaybeNullWhen out-param, invariant text encoding, spacing, docs\n\n- FixedWidthMultiRecordExtractor.TryParseLine declares its out-parameter with\n  [MaybeNullWhen(false)] instead of assigning `null!`; a small internal\n  polyfill of the attribute covers net462 / net481 / netstandard2.0\n- BinaryFieldDescriptor encodes Text fields via\n  Convert.ToString(value, InvariantCulture) so a non-string property declared\n  as Text never formats with the current culture\n- three blank lines between members (house convention) in DataReader,\n  SchemaBuilder, Binary/* and the pipeline builders — 23 boundaries\n- FixedWidthStreamCtorTests: the double-Dispose test asserts explicitly via\n  Record.Exception + Assert.Null\n- README: \"Abstractions 0.16.0\" reads as the minimum (\"0.16.0 and later\"),\n  not a requirement of that exact version\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* docs: say what the Text-field culture change means; README distinguishes API introduction from requirement\n\nCopilot review on #511: the fragment claimed 'no behaviour change' although non-string Text values now format with the invariant culture instead of the current one; and the README's 'Abstractions 0.16.0' now reads as the version that introduced pipeline composition, not the version this package requires.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* docs(changelog): take the template's fragment README (repo-template#630)\n\nTwo additions: a label added after the fragment check ran does not reach a re-run (the re-run replays the original payload - push a commit instead), and the list of src/ files that never need a fragment (nested .editorconfig, globalconfig/ruleset/DotSettings, PublicAPI baselines) - the rule this repository's changelog.ps1 already implements.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* Release v0.13.0 — options records on the Abstractions base, FixedWidthTransformerOptions, net5–7 assets, Abstractions 0.26.0 (#514)\n\n* chore: apply the pre-release review fixes\n\n- FixedWidthConverter.ParseValue is annotated as returning `object?` instead of\n  handing back `null!` for empty nullable fields. The public\n  FixedWidthValueParser delegate keeps its non-null `object` return for 0.13.0;\n  DefaultParser carries the one remaining forgiveness with a note pointing at\n  #508, which re-annotates the delegate in 0.14.0.\n- Five FixedWidthLineParserTests sites that consume ParseValue directly now\n  acknowledge the nullable return (`result!`), no assertion changes.\n- README: the analyzer list omitted Microsoft.CodeAnalysis.PublicApiAnalyzers\n  (8 analyzers, not 7).\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* release: v0.13.0\n\nMINOR release built against Wolfgang.Etl.Abstractions 0.26.0. CHANGELOG\nassembled from the changelog/unreleased fragments (now removed); <Version>\n0.12.0 -> 0.13.0. AssemblyVersion stays pinned at 1.0.0.0 (never retrofit a pin). `PublicAPI.Unshipped.txt` (35 + 1 + 1 per-TFM entries) folded into `Shipped.txt`.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* release: fold the review-nits fragment into v0.13.0\n\nThe review-polish PR is stacked under this release, so its change ships in v0.13.0; the fragment now lives in this release's notes instead of the next one's.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n* docs(changelog): reconcile the 0.13.0 notes (Copilot review on #514)\n\nThe notes are assembled from fragments written at different points in the cycle, and two of\nthem described decisions that were later reversed, so the section contradicted itself:\n\n- Abstractions was listed as 0.25.0 under Added and 0.26.0 under Internal, while also stating\n  the package requires 0.26.0+. The Internal bullet is the authoritative one; the Added bullet\n  now states the capability change without pinning a version.\n- The options records were described as deriving from the Abstractions base records (#443) and,\n  under Fixed, as explicitly NOT deriving (#485, which reverted #443 for the net462 / net481 /\n  netstandard2.0 `with`-expression break). The shipped behaviour is the Fixed bullet; the Added\n  bullet now keeps only what #443 actually left in place and points at it.\n- The constructor-defaults bullet was assembled twice, from #479 and #497.\n- \"(#441) (#441)\".\n\nAlso drops \"in 0.14.0\" from the FixedWidthConverter forgiveness comment: the re-annotation is\ntied to #508 and the dated removal wave, not to a particular version number.\n\nNo behaviour change; documentation and one comment.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>\n\n* docs(changelog): 0.13.0 compare links, and drop the consumed review-nits fragment\n\nTwo Copilot findings on #516, both real:\n\n- `[Unreleased]` still compared v0.12.0...HEAD and there was no `[0.13.0]` definition, so the new\n  heading was unlinked and the Unreleased range included everything the release already shipped.\n- `changelog/unreleased/review-nits.md` survived the assemble even though its text is already the\n  last Internal bullet of 0.13.0. Left in place, the next `assemble` would emit it a second time.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* docs(changelog): add the 0.13.0 compare link and move Unreleased to v0.13.0\n\n`[Unreleased]` still compared v0.12.0...HEAD and there was no `[0.13.0]` reference definition,\nso the new heading was unlinked and the Unreleased range covered everything the release shipped.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-09-22T22:06:30-04:00",
          "tree_id": "8e2c48fb26b7fb27568ce1569fdba2fa7ad6d7b4",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/0d79c08690648aed90b76e1f8dfcf03043bba04a"
        },
        "date": 1790129512996,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3205626.6940104165,
            "unit": "ns",
            "range": "± 102916.04155119382"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2615925.00390625,
            "unit": "ns",
            "range": "± 15527.306927851878"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 273534.96370442706,
            "unit": "ns",
            "range": "± 1678.9138693710784"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 316367.544921875,
            "unit": "ns",
            "range": "± 12993.614651391299"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 291900.28889973956,
            "unit": "ns",
            "range": "± 6322.494529530233"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 325975.322265625,
            "unit": "ns",
            "range": "± 11776.724560525561"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2643601.6822916665,
            "unit": "ns",
            "range": "± 5688.465719782227"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2679688.6002604165,
            "unit": "ns",
            "range": "± 28943.186709360263"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2763575.6796875,
            "unit": "ns",
            "range": "± 10756.92161854707"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2762996.4830729165,
            "unit": "ns",
            "range": "± 13982.957089484853"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 26314658.083333332,
            "unit": "ns",
            "range": "± 22058.35558949999"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 26832153.020833332,
            "unit": "ns",
            "range": "± 321399.19614198356"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 27938198.21875,
            "unit": "ns",
            "range": "± 80816.20012978814"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 26975015.041666668,
            "unit": "ns",
            "range": "± 30895.87925283871"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 190795.39135742188,
            "unit": "ns",
            "range": "± 188.4873948372748"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 277727.37516276044,
            "unit": "ns",
            "range": "± 1203.4647607740778"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 295953.37711588544,
            "unit": "ns",
            "range": "± 3532.6182931013623"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 372946.94091796875,
            "unit": "ns",
            "range": "± 4046.7365156589053"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2736137.49609375,
            "unit": "ns",
            "range": "± 10389.81841834835"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2550009.6549479165,
            "unit": "ns",
            "range": "± 108045.61413741844"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2226265.0546875,
            "unit": "ns",
            "range": "± 1918.5737326110795"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2275983.97265625,
            "unit": "ns",
            "range": "± 6923.7700107277715"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 22602243.114583332,
            "unit": "ns",
            "range": "± 32985.022800133476"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 23662179.96875,
            "unit": "ns",
            "range": "± 491877.73423039983"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 24698522.520833332,
            "unit": "ns",
            "range": "± 94605.51047136314"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 20390791.947916668,
            "unit": "ns",
            "range": "± 29675.772214546036"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 395986.62418619794,
            "unit": "ns",
            "range": "± 4866.237976026644"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 396154.89794921875,
            "unit": "ns",
            "range": "± 7029.271569385747"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 812219.1529947916,
            "unit": "ns",
            "range": "± 10156.700619310717"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 3042098.1536458335,
            "unit": "ns",
            "range": "± 3681.6583275982166"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 28731776.645833332,
            "unit": "ns",
            "range": "± 211829.1979113732"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 289315822.1666667,
            "unit": "ns",
            "range": "± 352997.4231536023"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0887622dea2d649998f1f33acf023813b474702c",
          "message": "chore(pack): advance PackageValidation baseline to 0.13.0 (#519)\n\nv0.13.0 is published and indexed on the NuGet CDN, so the baseline can move off\n0.12.0 and the next release will validate its API surface against what actually\nshipped. Verified with a local `dotnet pack -c Release`: the 0.13.0 baseline\nresolves and PackageValidation passes, which is the NU1102 failure mode this\nbump has to be timed around.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-23T08:20:06-04:00",
          "tree_id": "ea6455681806452ef6bb7606e83fd4c8c9e6bac2",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/0887622dea2d649998f1f33acf023813b474702c"
        },
        "date": 1790166397568,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3163913.1770833335,
            "unit": "ns",
            "range": "± 51193.32194892658"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2812930.85546875,
            "unit": "ns",
            "range": "± 21861.221369925715"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 276538.20068359375,
            "unit": "ns",
            "range": "± 4764.270795559945"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 380607.90999348956,
            "unit": "ns",
            "range": "± 18578.38700772731"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 289398.1188151042,
            "unit": "ns",
            "range": "± 1801.837684412228"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 430406.3675130208,
            "unit": "ns",
            "range": "± 5695.86071090904"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2653939.8658854165,
            "unit": "ns",
            "range": "± 40562.09293329709"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2808083.2604166665,
            "unit": "ns",
            "range": "± 38868.419460094745"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2817263.5989583335,
            "unit": "ns",
            "range": "± 3184.0554112887526"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2848233.84375,
            "unit": "ns",
            "range": "± 9214.63686409259"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 26847915.020833332,
            "unit": "ns",
            "range": "± 137224.37248629757"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 26914345.666666668,
            "unit": "ns",
            "range": "± 163157.041192421"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 28631736.645833332,
            "unit": "ns",
            "range": "± 78082.26138893953"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 27410763.520833332,
            "unit": "ns",
            "range": "± 99393.72637043601"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 193471.57788085938,
            "unit": "ns",
            "range": "± 1298.9685182842163"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 290543.8525390625,
            "unit": "ns",
            "range": "± 2230.574448530233"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 262758.07600911456,
            "unit": "ns",
            "range": "± 4292.251178036115"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 407724.1315104167,
            "unit": "ns",
            "range": "± 5982.8636727170015"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3008625,
            "unit": "ns",
            "range": "± 36955.75806144748"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2640457.0286458335,
            "unit": "ns",
            "range": "± 182175.07503553503"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2203097.3177083335,
            "unit": "ns",
            "range": "± 39214.800727016984"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2397723.7825520835,
            "unit": "ns",
            "range": "± 1706.6882060484857"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 23929555.447916668,
            "unit": "ns",
            "range": "± 207463.65512431416"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 22634007.416666668,
            "unit": "ns",
            "range": "± 218436.5418506488"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 24654937.072916668,
            "unit": "ns",
            "range": "± 43888.798343689705"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 20511537.770833332,
            "unit": "ns",
            "range": "± 54210.725959607924"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 402788.80192057294,
            "unit": "ns",
            "range": "± 7066.609965896986"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 404010.09765625,
            "unit": "ns",
            "range": "± 3988.147358802708"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 763481.5299479166,
            "unit": "ns",
            "range": "± 3932.85673668255"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 3228482.4583333335,
            "unit": "ns",
            "range": "± 64264.506096480225"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 32484579.4375,
            "unit": "ns",
            "range": "± 142406.7226604065"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 290070444,
            "unit": "ns",
            "range": "± 564442.5422974867"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0cfca51caa0b5edd51ff3843f0aba74cba59aa3f",
          "message": "build(deps): analyzer and SourceLink bumps from #623 (Directory.Build.props) (#626)\n\n- Microsoft.VisualStudio.Threading.Analyzers 18.7.23 -> 18.12.1\n- Meziantou.Analyzer 3.0.296 -> 3.0.318\n- Microsoft.SourceLink.GitHub 10.0.401 -> 10.0.403\n\nProtected file, so its own PR (completes the supersede of #623).\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T13:24:21-05:00",
          "tree_id": "8b3437b5aef729e25e4d6ec28be8d71e6e52e42c",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/0cfca51caa0b5edd51ff3843f0aba74cba59aa3f"
        },
        "date": 1793644206753,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4196806.372395833,
            "unit": "ns",
            "range": "± 17446.226009925478"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2969698.3463541665,
            "unit": "ns",
            "range": "± 13620.901243862058"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 362984.64794921875,
            "unit": "ns",
            "range": "± 2748.256095235635"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 459682.453125,
            "unit": "ns",
            "range": "± 6020.519586990364"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 410686.95133463544,
            "unit": "ns",
            "range": "± 1010.8106054951342"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 477359.740234375,
            "unit": "ns",
            "range": "± 13543.241013501147"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3491572.7239583335,
            "unit": "ns",
            "range": "± 10970.586793313983"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3754925.21484375,
            "unit": "ns",
            "range": "± 18061.039457830702"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3759449.3190104165,
            "unit": "ns",
            "range": "± 21512.805239577094"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3606078.0208333335,
            "unit": "ns",
            "range": "± 31560.837334003903"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 35643225.688888885,
            "unit": "ns",
            "range": "± 204380.62130465507"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 36088914.73333334,
            "unit": "ns",
            "range": "± 89821.96495181353"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 38109891.897435896,
            "unit": "ns",
            "range": "± 97910.39296371897"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 38055220.071428575,
            "unit": "ns",
            "range": "± 135996.61694779346"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 225587.16162109375,
            "unit": "ns",
            "range": "± 1245.6284716242183"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 352897.1806640625,
            "unit": "ns",
            "range": "± 1920.63573238454"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 351620.4088541667,
            "unit": "ns",
            "range": "± 12646.32239581268"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 490509.8671875,
            "unit": "ns",
            "range": "± 1782.6910142013662"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3472164.59375,
            "unit": "ns",
            "range": "± 10672.677255143866"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3159177.7877604165,
            "unit": "ns",
            "range": "± 485560.5903771581"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2925311.2994791665,
            "unit": "ns",
            "range": "± 72429.23521780518"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3028743.84765625,
            "unit": "ns",
            "range": "± 8454.361716642341"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 27582613.09375,
            "unit": "ns",
            "range": "± 502565.97841080016"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 27425721.104166668,
            "unit": "ns",
            "range": "± 228503.99741776037"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 27984755.541666668,
            "unit": "ns",
            "range": "± 660183.0725415627"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 26420883.729166668,
            "unit": "ns",
            "range": "± 114969.65498662458"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 511546.09375,
            "unit": "ns",
            "range": "± 11184.454811417727"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 508277.3919270833,
            "unit": "ns",
            "range": "± 14072.931887521396"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 932848.0475260416,
            "unit": "ns",
            "range": "± 21595.828515015473"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4169023.90625,
            "unit": "ns",
            "range": "± 23299.44289431062"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 38903943.76923076,
            "unit": "ns",
            "range": "± 226667.8434614972"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 359751754.6666667,
            "unit": "ns",
            "range": "± 2499092.4809533027"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "00e1dc5fae4e3656d76bb9e9a034a8e376f8f797",
          "message": "build(deps): bump the github-actions group across 1 directory with 4 updates (#648)\n\nBumps the github-actions group with 4 updates in the / directory: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [actions/setup-dotnet](https://github.com/actions/setup-dotnet), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `actions/setup-dotnet` from 6.0.0 to 6.1.0\n- [Release notes](https://github.com/actions/setup-dotnet/releases)\n- [Commits](https://github.com/actions/setup-dotnet/compare/a98b56852c35b8e3190ac28c8c2271da59106c68...0f4a354dd5547a28c70b7853dbd95d5b67886e73)\n\nUpdates `github/codeql-action/init` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `github/codeql-action/analyze` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-dotnet\n  dependency-version: 6.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-07T10:08:47-05:00",
          "tree_id": "81c91e49d6e749093b1da608765a3a827493f1ff",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/00e1dc5fae4e3656d76bb9e9a034a8e376f8f797"
        },
        "date": 1794064560993,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4313968.96875,
            "unit": "ns",
            "range": "± 95037.05476880149"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3003194.6888020835,
            "unit": "ns",
            "range": "± 17651.27586838426"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 361640.31038411456,
            "unit": "ns",
            "range": "± 2852.6654853103537"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 455469.1116536458,
            "unit": "ns",
            "range": "± 4431.836257562698"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 396963.7692057292,
            "unit": "ns",
            "range": "± 129.8919250837437"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 482007.49235026044,
            "unit": "ns",
            "range": "± 7788.831521061397"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3563782.0911458335,
            "unit": "ns",
            "range": "± 10277.922294069333"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3604880.703125,
            "unit": "ns",
            "range": "± 27640.542571532435"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3820720.36328125,
            "unit": "ns",
            "range": "± 42604.89288647057"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3679981.0494791665,
            "unit": "ns",
            "range": "± 24126.535975501956"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 36844719.71428571,
            "unit": "ns",
            "range": "± 176763.3426344405"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 36144564.80952381,
            "unit": "ns",
            "range": "± 180494.06914913302"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 38324351.21428571,
            "unit": "ns",
            "range": "± 162842.9030917597"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 35387667.08888888,
            "unit": "ns",
            "range": "± 40845.492212067016"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 230518.818359375,
            "unit": "ns",
            "range": "± 876.440229237714"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 354474.3098958333,
            "unit": "ns",
            "range": "± 4897.44312294107"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 353391.6041666667,
            "unit": "ns",
            "range": "± 5266.430826306911"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 483693.5908203125,
            "unit": "ns",
            "range": "± 3147.7805582289693"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3240072.5403645835,
            "unit": "ns",
            "range": "± 13879.580717551398"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2957396.1354166665,
            "unit": "ns",
            "range": "± 37537.74650467332"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2994156.33984375,
            "unit": "ns",
            "range": "± 50552.25819505245"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2920414.109375,
            "unit": "ns",
            "range": "± 6092.57266212308"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 26931647.760416668,
            "unit": "ns",
            "range": "± 163959.27895197485"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 26629230.916666668,
            "unit": "ns",
            "range": "± 40215.99837676268"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 27505256,
            "unit": "ns",
            "range": "± 45229.99066253505"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 25829653.15625,
            "unit": "ns",
            "range": "± 522882.44779551914"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 506866.7067057292,
            "unit": "ns",
            "range": "± 12886.71634079938"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 521498.080078125,
            "unit": "ns",
            "range": "± 13473.782520549177"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 927346.1178385416,
            "unit": "ns",
            "range": "± 7269.825736560549"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4287580.122395833,
            "unit": "ns",
            "range": "± 101796.25096465641"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 37645989.85714286,
            "unit": "ns",
            "range": "± 293162.4062357878"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 350532377.3333333,
            "unit": "ns",
            "range": "± 2753235.0320861335"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "03ec115a248701b980a2db6e00ce8613d0970015",
          "message": "feat(aot): trim / Native AOT annotations on the record-type entry points (PUBLIC-SURFACE CHANGE, design for #358) (#617)\n\n* feat(aot): annotate the record-type entry points for trimming and Native AOT\n\nDeclares IsAotCompatible / IsTrimmable on net8.0+ and clears the 17\nIL2xxx diagnostics the trim analyzer reports once its categories are\nraised to warning (the repository .editorconfig still lowers them to\nsuggestion; elevating it is the follow-up protected PR).\n\n- [DynamicallyAccessedMembers(PublicProperties | PublicParameterlessConstructor)]\n  on every public generic parameter / Type parameter that reaches the\n  attribute mapper (extractor, loader, binary extractor/loader, data\n  reader, schema builder, FixedWidthSchema.For, multi-record When /\n  Otherwise, pipeline extensions) and on the internal mapper methods.\n- FixedWidthTransformer: PublicProperties on TSource, the record mask on\n  TDestination.\n- Property-type reflection (TypeDescriptor.GetConverter fallback,\n  value-type boxed defaults) isolated in Parsing/TrimSafeReflection with\n  written suppression justifications; GetFieldType gets the IDataRecord\n  return annotation.\n- Internal polyfills of DynamicallyAccessedMembersAttribute /\n  DynamicallyAccessedMemberTypes for net462 / net481 / netstandard2.0.\n- ADR 0005 (proposed) records the design and the consumer impact.\n\nNo member signature changes; PublicAPI baselines unchanged.\n\nRefs #358\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(release): gate NuGet publish on the AOT smoke (#660)\n\nMakes the Native AOT smoke a release gate: a new aot-smoke job (uses the\ncanonical aot-smoke.yaml via workflow_call) runs after validate-release, and\npublish-nuget now needs it, so a tag whose AOT publish or native run fails\ncannot publish to NuGet. The local ./ reference carries the same inline\nzizmor self-repository ignore as the docfx job (actionlint still rejects $/).\n\nRefs #524\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>\n\n* ci(release): move the AOT release gate back into its own protected-only PR\n\nReverts c747879 (#660), which was merged into this branch rather than\nstacked above it. That made this PR carry a workflow file alongside code,\nso the Protected Files Guard fails it (mixed PR). The release.yaml change\nitself is unchanged and returns as a protected-only PR on top of this one.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-08T20:55:54-05:00",
          "tree_id": "50825ce4e167e636aaefb571eae6108827bd5be6",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/03ec115a248701b980a2db6e00ce8613d0970015"
        },
        "date": 1794189692201,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3350438.1002604165,
            "unit": "ns",
            "range": "± 4663.584545018756"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2805788.3072916665,
            "unit": "ns",
            "range": "± 11393.897699293117"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 272285.31429036456,
            "unit": "ns",
            "range": "± 877.1090379325555"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 400944.48974609375,
            "unit": "ns",
            "range": "± 24204.838829911627"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 296457.9388020833,
            "unit": "ns",
            "range": "± 4899.90891170842"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 410575.94287109375,
            "unit": "ns",
            "range": "± 10871.577489578804"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2792967.1731770835,
            "unit": "ns",
            "range": "± 4456.73463941755"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2825878.15625,
            "unit": "ns",
            "range": "± 22290.51111471399"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2827111.5520833335,
            "unit": "ns",
            "range": "± 17809.700662169806"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2869369.3541666665,
            "unit": "ns",
            "range": "± 20505.03375269504"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 26878411.010416668,
            "unit": "ns",
            "range": "± 59890.45082372871"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 27265649.489583332,
            "unit": "ns",
            "range": "± 124355.6208651313"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 28649270.875,
            "unit": "ns",
            "range": "± 70965.89271738082"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 27811988.916666668,
            "unit": "ns",
            "range": "± 12687.527897765409"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 190775.78059895834,
            "unit": "ns",
            "range": "± 576.8596061510552"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 300227.92366536456,
            "unit": "ns",
            "range": "± 1602.3266215856468"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 272703.3037109375,
            "unit": "ns",
            "range": "± 2364.932648960831"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 401200.5458984375,
            "unit": "ns",
            "range": "± 1820.2329602530442"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2953924.8802083335,
            "unit": "ns",
            "range": "± 46178.08462238011"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2694198.8684895835,
            "unit": "ns",
            "range": "± 52898.687813169796"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2278297.5182291665,
            "unit": "ns",
            "range": "± 31187.28572205085"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2527809.29296875,
            "unit": "ns",
            "range": "± 31804.314520800723"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 25517831.5625,
            "unit": "ns",
            "range": "± 401781.08901956433"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 25208254.020833332,
            "unit": "ns",
            "range": "± 531232.8316244109"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 22568162.75,
            "unit": "ns",
            "range": "± 327817.38190384745"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 21675925.40625,
            "unit": "ns",
            "range": "± 67348.63837197151"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 401641.9117838542,
            "unit": "ns",
            "range": "± 8437.83395680126"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 391542.5061848958,
            "unit": "ns",
            "range": "± 5420.3187126118855"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 830647.728515625,
            "unit": "ns",
            "range": "± 14351.293652001452"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 3095229.53125,
            "unit": "ns",
            "range": "± 42069.367446659395"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 29878359.770833332,
            "unit": "ns",
            "range": "± 110229.95938242697"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 288321443.1666667,
            "unit": "ns",
            "range": "± 720965.7611534568"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6abc72f207039822f58ba0197c2a4b24697e595b",
          "message": "build(deps): Bump actions/setup-dotnet (#666)\n\nBumps the github-actions group with 1 update in the / directory: [actions/setup-dotnet](https://github.com/actions/setup-dotnet).\n\n\nUpdates `actions/setup-dotnet` from 6.0.0 to 6.1.0\n- [Release notes](https://github.com/actions/setup-dotnet/releases)\n- [Commits](https://github.com/actions/setup-dotnet/compare/v6...0f4a354dd5547a28c70b7853dbd95d5b67886e73)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-dotnet\n  dependency-version: 6.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-09T16:35:32-05:00",
          "tree_id": "74a756e78aa588524745afbf9f3ae0a2dd7aa278",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/6abc72f207039822f58ba0197c2a4b24697e595b"
        },
        "date": 1794260446317,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4324063.3125,
            "unit": "ns",
            "range": "± 19559.696849071453"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2933982.5325520835,
            "unit": "ns",
            "range": "± 40219.31820725024"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 362329.0120442708,
            "unit": "ns",
            "range": "± 2393.709587545337"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 453903.7281901042,
            "unit": "ns",
            "range": "± 7711.521171099609"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 391090.89469401044,
            "unit": "ns",
            "range": "± 1531.3183036113894"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 478498.6529947917,
            "unit": "ns",
            "range": "± 16971.683997191936"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3652069.2356770835,
            "unit": "ns",
            "range": "± 14662.993759594307"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3847335.9466145835,
            "unit": "ns",
            "range": "± 13680.683091985844"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 4091643.9557291665,
            "unit": "ns",
            "range": "± 57616.70599054856"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3692190.5611979165,
            "unit": "ns",
            "range": "± 57569.72153162932"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 36419811.30952381,
            "unit": "ns",
            "range": "± 194926.44658634238"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 35943937.928571425,
            "unit": "ns",
            "range": "± 289530.64500956377"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 39554232.948717944,
            "unit": "ns",
            "range": "± 189965.61086612896"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 40885086.743589744,
            "unit": "ns",
            "range": "± 346160.8329066017"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 229252.2919921875,
            "unit": "ns",
            "range": "± 950.483232102912"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 351549.7213541667,
            "unit": "ns",
            "range": "± 890.9947604599475"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 340847.8785807292,
            "unit": "ns",
            "range": "± 12118.20453822045"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 480978.3639322917,
            "unit": "ns",
            "range": "± 3204.3414850694458"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3281889.6549479165,
            "unit": "ns",
            "range": "± 8698.99895212714"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2801908.9440104165,
            "unit": "ns",
            "range": "± 4586.684866007657"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3130383.1276041665,
            "unit": "ns",
            "range": "± 32434.267467903595"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2979494.69921875,
            "unit": "ns",
            "range": "± 5675.273563773501"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 26907310.875,
            "unit": "ns",
            "range": "± 145473.50323261795"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 27891431.114583332,
            "unit": "ns",
            "range": "± 187644.38343502654"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 27965109.635416668,
            "unit": "ns",
            "range": "± 179211.4811170161"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 26356658.083333332,
            "unit": "ns",
            "range": "± 123227.13139155887"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 506889.1712239583,
            "unit": "ns",
            "range": "± 15409.181062655602"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 508671.4765625,
            "unit": "ns",
            "range": "± 9986.666827224703"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 953012.9690755209,
            "unit": "ns",
            "range": "± 16620.83948425935"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4757470.611979167,
            "unit": "ns",
            "range": "± 38443.909172397995"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 39750706.230769224,
            "unit": "ns",
            "range": "± 846888.9076622593"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 363352833,
            "unit": "ns",
            "range": "± 2167724.7376703527"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1b602cd0e6547f58163495958ffd6fe9039ca7a9",
          "message": "Bump the dotnet-dependencies group with 9 updates (#673)\n\nBumps dotnet-reportgenerator-globaltool from 5.5.12 to 5.6.0\nBumps dotnet-stryker from 5.0.0 to 5.1.0\nBumps jetbrains.resharper.globaltools from 2026.2.4.1 to 2026.3.0\nBumps Meziantou.Analyzer from 3.0.322 to 3.0.339\nBumps Microsoft.Bcl.AsyncInterfaces from 10.0.14 to 11.0.0\nBumps Microsoft.Extensions.Logging.Abstractions from 10.0.14 to 11.0.0\nBumps Microsoft.SourceLink.GitHub from 10.0.403 to 11.0.100\nBumps SonarAnalyzer.CSharp from 10.35.0.4138 to 10.36.0.15337\nBumps System.Diagnostics.DiagnosticSource from 10.0.14 to 11.0.0\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-stryker\n  dependency-version: 5.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.339\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Bcl.AsyncInterfaces\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Diagnostics.DiagnosticSource\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 11.0.100\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.36.0.15337\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-14T10:20:31-05:00",
          "tree_id": "0acd2f511e04ecc7928d48e8229420c9857bd7bb",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/1b602cd0e6547f58163495958ffd6fe9039ca7a9"
        },
        "date": 1794669961654,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4226513.34375,
            "unit": "ns",
            "range": "± 67716.5734134367"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3221070.9388020835,
            "unit": "ns",
            "range": "± 19768.3756537112"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 383701.9840494792,
            "unit": "ns",
            "range": "± 1342.4153185916548"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 489501.6940104167,
            "unit": "ns",
            "range": "± 7903.724856764931"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 376813.0826822917,
            "unit": "ns",
            "range": "± 144.34453877081216"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 502943.052734375,
            "unit": "ns",
            "range": "± 15457.118800140439"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3714445.2708333335,
            "unit": "ns",
            "range": "± 16815.308898370877"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3788376.4596354165,
            "unit": "ns",
            "range": "± 64428.12434080211"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3800634.921875,
            "unit": "ns",
            "range": "± 10414.279235998803"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3895889.7734375,
            "unit": "ns",
            "range": "± 94955.66614536966"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 37806825.64285714,
            "unit": "ns",
            "range": "± 2241362.9192234846"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 37073092.452380955,
            "unit": "ns",
            "range": "± 172520.9639969902"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 37691504.38095238,
            "unit": "ns",
            "range": "± 121385.84578983599"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 36749691.59523809,
            "unit": "ns",
            "range": "± 85619.53541178037"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 233959.19506835938,
            "unit": "ns",
            "range": "± 503.4741208556151"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 344464.4912109375,
            "unit": "ns",
            "range": "± 17487.505325573075"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 320475.51904296875,
            "unit": "ns",
            "range": "± 4668.558617700438"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 471862.0947265625,
            "unit": "ns",
            "range": "± 586.8556203118499"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3481679.1041666665,
            "unit": "ns",
            "range": "± 200892.42522894053"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3155609.6705729165,
            "unit": "ns",
            "range": "± 85614.47390030471"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2706533.71484375,
            "unit": "ns",
            "range": "± 86061.083891929"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2788239.59765625,
            "unit": "ns",
            "range": "± 7883.445149069075"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 28043045.947916668,
            "unit": "ns",
            "range": "± 391362.2960645074"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 27419492.697916668,
            "unit": "ns",
            "range": "± 77316.81149297208"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 26150186.96875,
            "unit": "ns",
            "range": "± 508260.72436235583"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 24167065.208333332,
            "unit": "ns",
            "range": "± 252418.0722182318"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 401910.5797526042,
            "unit": "ns",
            "range": "± 12986.446544995819"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 405834.35107421875,
            "unit": "ns",
            "range": "± 4440.137550942148"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 865021.3203125,
            "unit": "ns",
            "range": "± 8640.110006002025"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4922048.817708333,
            "unit": "ns",
            "range": "± 38789.11651846718"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 38544113.461538464,
            "unit": "ns",
            "range": "± 235983.0102045767"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 368216743,
            "unit": "ns",
            "range": "± 2132395.560655433"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ab815fe071cc75656132faa4389d870c258c0129",
          "message": "feat(binary): add Format to FixedWidthBinaryField for text date/time fields (#700)\n\n* feat(binary): add Format to FixedWidthBinaryField for text date/time fields\n\nRefs #685 (Format added; TrimValue opt-out not included). Stacked on #699.\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* test(binary): exclude date-format test POCO from coverage\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-17T15:59:55-05:00",
          "tree_id": "64a45721598beca7a7ead3c14820287e0d82f05a",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/ab815fe071cc75656132faa4389d870c258c0129"
        },
        "date": 1794949797157,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3054037.3203125,
            "unit": "ns",
            "range": "± 5874.728995562371"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2418148.95703125,
            "unit": "ns",
            "range": "± 38082.70385201626"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 283766.2698567708,
            "unit": "ns",
            "range": "± 7501.11097436407"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 369583.16422526044,
            "unit": "ns",
            "range": "± 3398.1050048167344"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 301374.5680338542,
            "unit": "ns",
            "range": "± 3405.1565120078612"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 381875.7018229167,
            "unit": "ns",
            "range": "± 1049.090058650277"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2843563.9609375,
            "unit": "ns",
            "range": "± 22372.963021502343"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2815134.3997395835,
            "unit": "ns",
            "range": "± 17833.77069787336"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2954534.6380208335,
            "unit": "ns",
            "range": "± 37122.96585642998"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2845303.6184895835,
            "unit": "ns",
            "range": "± 16109.585500019615"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 28082399.302083332,
            "unit": "ns",
            "range": "± 196206.32541471854"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 27573610.177083332,
            "unit": "ns",
            "range": "± 37205.66658097528"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 29688126.489583332,
            "unit": "ns",
            "range": "± 156700.20743839702"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 28996264.354166668,
            "unit": "ns",
            "range": "± 237768.40598035476"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 182984.47029622397,
            "unit": "ns",
            "range": "± 881.0825408216562"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 293630.86604817706,
            "unit": "ns",
            "range": "± 4145.488290074915"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 403149.4788411458,
            "unit": "ns",
            "range": "± 4276.053669490582"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 396084.66748046875,
            "unit": "ns",
            "range": "± 2507.3043412408792"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2807080.9192708335,
            "unit": "ns",
            "range": "± 17800.777849889495"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2386280.6783854165,
            "unit": "ns",
            "range": "± 43628.812684782446"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3474524.1927083335,
            "unit": "ns",
            "range": "± 27044.443896942306"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2540885.2486979165,
            "unit": "ns",
            "range": "± 78209.18532620635"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 23351542.84375,
            "unit": "ns",
            "range": "± 378023.23411459517"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 23463780.739583332,
            "unit": "ns",
            "range": "± 275122.1842161418"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 32970212.833333332,
            "unit": "ns",
            "range": "± 245748.5479134469"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 22003782.802083332,
            "unit": "ns",
            "range": "± 1175319.7701446526"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 373569.28727213544,
            "unit": "ns",
            "range": "± 20907.618339489156"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 376008.7737630208,
            "unit": "ns",
            "range": "± 4295.898419319442"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 694799.1744791666,
            "unit": "ns",
            "range": "± 12118.972865499054"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 3150781.1028645835,
            "unit": "ns",
            "range": "± 7953.303327097837"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 28228064.958333332,
            "unit": "ns",
            "range": "± 76051.30665964259"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 280491022.3333333,
            "unit": "ns",
            "range": "± 2709588.0168048763"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cccdb8fe43347fcbf42fb856447c92ab22d66a9e",
          "message": "test: use TestKit TestLoader and SynchronousProgress instead of local doubles (#707)\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-17T21:33:41-05:00",
          "tree_id": "e0d4c1c0404513ffb79e0633db4b2bcbe01e6e70",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/cccdb8fe43347fcbf42fb856447c92ab22d66a9e"
        },
        "date": 1794969542486,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3040527.69921875,
            "unit": "ns",
            "range": "± 8120.789670072413"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2438733.1236979165,
            "unit": "ns",
            "range": "± 25019.76853961268"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 278336.42952473956,
            "unit": "ns",
            "range": "± 4316.297953165285"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 377071.24169921875,
            "unit": "ns",
            "range": "± 2461.2231709508837"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 304635.44840494794,
            "unit": "ns",
            "range": "± 3726.5354561501986"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 387265.08642578125,
            "unit": "ns",
            "range": "± 2793.7220191856645"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2839392.0859375,
            "unit": "ns",
            "range": "± 1560.5696649569861"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2824131.7630208335,
            "unit": "ns",
            "range": "± 95690.6487369552"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2992040.6796875,
            "unit": "ns",
            "range": "± 35422.996815690276"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2843311.6419270835,
            "unit": "ns",
            "range": "± 21312.658324766297"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 28030753.15625,
            "unit": "ns",
            "range": "± 86521.08223796618"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 27990522.635416668,
            "unit": "ns",
            "range": "± 60700.23297297926"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 30144863.3125,
            "unit": "ns",
            "range": "± 263635.9667756941"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 28859766.822916668,
            "unit": "ns",
            "range": "± 557301.1456126081"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 185949.68326822916,
            "unit": "ns",
            "range": "± 79.57682456421972"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 295118.52132161456,
            "unit": "ns",
            "range": "± 920.1991182104802"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 387524.8772786458,
            "unit": "ns",
            "range": "± 3342.234154110231"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 390110.2141927083,
            "unit": "ns",
            "range": "± 469.40621582094445"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2774581.9544270835,
            "unit": "ns",
            "range": "± 9592.121712490944"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2381979.9934895835,
            "unit": "ns",
            "range": "± 48760.483454287874"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3307545.5677083335,
            "unit": "ns",
            "range": "± 76932.22165276125"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2478403.2643229165,
            "unit": "ns",
            "range": "± 62535.74819195121"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 22958530.364583332,
            "unit": "ns",
            "range": "± 497938.4979246742"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 22225739.635416668,
            "unit": "ns",
            "range": "± 22899.111311357367"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 32394462.5625,
            "unit": "ns",
            "range": "± 434237.28457461856"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 22411611.114583332,
            "unit": "ns",
            "range": "± 561692.8103962601"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 357371.07242838544,
            "unit": "ns",
            "range": "± 12053.357260301596"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 368482.5758463542,
            "unit": "ns",
            "range": "± 6375.088281429469"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 714264.6494140625,
            "unit": "ns",
            "range": "± 20642.44295878086"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 3217652.875,
            "unit": "ns",
            "range": "± 37206.11388169357"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 28492365.125,
            "unit": "ns",
            "range": "± 134363.13884089177"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 281233905.6666667,
            "unit": "ns",
            "range": "± 4004733.544660535"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "10ec05f15eb556f4b18ba0a50d6c1f800912a94b",
          "message": "fix: clear four open InspectCode alerts (S8969 x2, S9415, RedundantEnumerableCastCall) (#710)\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-18T08:00:28-05:00",
          "tree_id": "17ea072691e4abb1dc04a03e310bfeaf5a797bcf",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/10ec05f15eb556f4b18ba0a50d6c1f800912a94b"
        },
        "date": 1795007154823,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4151418.3072916665,
            "unit": "ns",
            "range": "± 13908.134680179177"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3183810.92578125,
            "unit": "ns",
            "range": "± 28424.442459890473"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 354417.53515625,
            "unit": "ns",
            "range": "± 1952.1584437624113"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 448377.61474609375,
            "unit": "ns",
            "range": "± 4289.632736901918"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 370828.15022786456,
            "unit": "ns",
            "range": "± 3435.343951327159"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 452241.01708984375,
            "unit": "ns",
            "range": "± 14851.160232408776"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3604260.0234375,
            "unit": "ns",
            "range": "± 13564.219430695352"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3750558.0416666665,
            "unit": "ns",
            "range": "± 64482.813891394646"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3709863.9596354165,
            "unit": "ns",
            "range": "± 16268.245364201965"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3597604.61328125,
            "unit": "ns",
            "range": "± 37488.126799123755"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 36553051.78571429,
            "unit": "ns",
            "range": "± 372190.9166304975"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 35284377.51111112,
            "unit": "ns",
            "range": "± 814057.9243044397"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 36749418.761904754,
            "unit": "ns",
            "range": "± 57464.27223818192"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 35190373.800000004,
            "unit": "ns",
            "range": "± 282174.8607051147"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 242895.1466471354,
            "unit": "ns",
            "range": "± 856.2341638916218"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 375973.43961588544,
            "unit": "ns",
            "range": "± 2255.0490503210776"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 564046.9378255209,
            "unit": "ns",
            "range": "± 4121.833536324384"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 509214.400390625,
            "unit": "ns",
            "range": "± 3656.408668872442"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3506419.51953125,
            "unit": "ns",
            "range": "± 18590.774191295073"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2911172.8880208335,
            "unit": "ns",
            "range": "± 14551.549898485906"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 4618496.5078125,
            "unit": "ns",
            "range": "± 144580.28594195234"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3428538.2317708335,
            "unit": "ns",
            "range": "± 160087.95726607955"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 30110663.895833332,
            "unit": "ns",
            "range": "± 363341.7877099227"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 29980102.333333332,
            "unit": "ns",
            "range": "± 344613.7166900004"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 45397548.303030305,
            "unit": "ns",
            "range": "± 1073320.0337899306"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 31724664.916666668,
            "unit": "ns",
            "range": "± 2827311.8267313438"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 529775.4658203125,
            "unit": "ns",
            "range": "± 14072.612932847092"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 535904.7783203125,
            "unit": "ns",
            "range": "± 7686.754371174772"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 983198.2236328125,
            "unit": "ns",
            "range": "± 9677.413179011233"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4566698.90625,
            "unit": "ns",
            "range": "± 14492.537921816289"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 36274560.11904762,
            "unit": "ns",
            "range": "± 197500.07339459273"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 370377790.6666667,
            "unit": "ns",
            "range": "± 1194186.9165295411"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d44102d73ee4ece1784e612427e5b8b3017c1a4c",
          "message": "docs(readme): state the five-leg test matrix (#723)\n\nTemplate text from repo-template#844.\n\nRefs #657\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-20T08:06:00-05:00",
          "tree_id": "576bf3f0654927dcaaf901652945942f2fc90de5",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/d44102d73ee4ece1784e612427e5b8b3017c1a4c"
        },
        "date": 1795180280291,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4128799.5104166665,
            "unit": "ns",
            "range": "± 42539.87999259857"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3256434.2578125,
            "unit": "ns",
            "range": "± 7686.161947404909"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 354519.4612630208,
            "unit": "ns",
            "range": "± 3754.277536566662"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 448532.234375,
            "unit": "ns",
            "range": "± 5453.154948543146"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 386540.7158203125,
            "unit": "ns",
            "range": "± 3598.2957999943596"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 454474.8395182292,
            "unit": "ns",
            "range": "± 9148.178022733802"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3585688.84375,
            "unit": "ns",
            "range": "± 38268.11107104911"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3685547.3046875,
            "unit": "ns",
            "range": "± 65665.70824178049"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3725202.2174479165,
            "unit": "ns",
            "range": "± 43942.098306265834"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3909070.09375,
            "unit": "ns",
            "range": "± 39245.464637981575"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 37410657.88095238,
            "unit": "ns",
            "range": "± 140014.34081839022"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 34802573.177777775,
            "unit": "ns",
            "range": "± 315615.4745891159"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 38736696.589743584,
            "unit": "ns",
            "range": "± 213621.1494393212"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 35473524.95555556,
            "unit": "ns",
            "range": "± 409827.5712766153"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 241328.3732096354,
            "unit": "ns",
            "range": "± 1243.6418014590522"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 367864.6555989583,
            "unit": "ns",
            "range": "± 1611.648276517059"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 536814.2900390625,
            "unit": "ns",
            "range": "± 18099.67391351788"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 487401.1728515625,
            "unit": "ns",
            "range": "± 4176.749233878023"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3413167.1510416665,
            "unit": "ns",
            "range": "± 23726.939633703903"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2976137.8098958335,
            "unit": "ns",
            "range": "± 22003.370161009843"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 4473151.018229167,
            "unit": "ns",
            "range": "± 52488.307814181906"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3319780.60546875,
            "unit": "ns",
            "range": "± 13313.222067904739"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 28862053.5625,
            "unit": "ns",
            "range": "± 50242.577840887665"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 28123315.302083332,
            "unit": "ns",
            "range": "± 520401.61157455016"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 69937205.16666667,
            "unit": "ns",
            "range": "± 3947906.0446966165"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 28869251.03125,
            "unit": "ns",
            "range": "± 594650.21991815"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 517454.2294921875,
            "unit": "ns",
            "range": "± 9775.822609184219"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 534979.0686848959,
            "unit": "ns",
            "range": "± 19089.062210888456"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 986038.2805989584,
            "unit": "ns",
            "range": "± 14913.661353393169"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4348246,
            "unit": "ns",
            "range": "± 5669.039870303121"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 37498192.571428575,
            "unit": "ns",
            "range": "± 306867.49671411514"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 353699568.3333333,
            "unit": "ns",
            "range": "± 2389474.759024739"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b19873760e46e9d5ca4a04e4a68a1dc6e585e524",
          "message": "build: target net11.0 in the library, unit tests and benchmarks (#669, 2/2) (#725)\n\n* build: target net11.0 in the library, unit tests and benchmarks (#669, 2/2)\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* fix: forward the cancellation token to WriteLineAsync on net11.0 (CA2016, MA0040)\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-20T09:25:03-05:00",
          "tree_id": "bfc3bf81e315de8aa00584dab846d52c221db6cc",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/b19873760e46e9d5ca4a04e4a68a1dc6e585e524"
        },
        "date": 1795185077846,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 2423827.7916666665,
            "unit": "ns",
            "range": "± 74534.40757789354"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2063007.53515625,
            "unit": "ns",
            "range": "± 54879.70975138577"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 212556.90958658853,
            "unit": "ns",
            "range": "± 12227.813000850327"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 239588.70043945312,
            "unit": "ns",
            "range": "± 2262.222341127103"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 187549.58235677084,
            "unit": "ns",
            "range": "± 518.9703230036841"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 271482.69482421875,
            "unit": "ns",
            "range": "± 15469.36353697926"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 1795678.5338541667,
            "unit": "ns",
            "range": "± 3740.8287979809475"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 1859965.2916666667,
            "unit": "ns",
            "range": "± 14814.225057770656"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2067637.4407552083,
            "unit": "ns",
            "range": "± 53067.05290257149"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 1905138.9453125,
            "unit": "ns",
            "range": "± 44128.347629066004"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 19209740.166666668,
            "unit": "ns",
            "range": "± 224604.58827870156"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 18176226.875,
            "unit": "ns",
            "range": "± 158246.79462288943"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 22396606.822916668,
            "unit": "ns",
            "range": "± 563176.9195136699"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 18834875.395833332,
            "unit": "ns",
            "range": "± 263463.20282339107"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 148300.88370768228,
            "unit": "ns",
            "range": "± 433.5341488522835"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 227321.77872721353,
            "unit": "ns",
            "range": "± 15478.90653178996"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 309222.0126953125,
            "unit": "ns",
            "range": "± 3093.7163289113955"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 287644.43603515625,
            "unit": "ns",
            "range": "± 3148.8260106499743"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2138524.9544270835,
            "unit": "ns",
            "range": "± 6884.607985363195"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 1961212.7923177083,
            "unit": "ns",
            "range": "± 69592.11307391827"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2991914.5651041665,
            "unit": "ns",
            "range": "± 54554.381415411954"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 1932553.7734375,
            "unit": "ns",
            "range": "± 38582.22256347099"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 21436957.197916668,
            "unit": "ns",
            "range": "± 489100.24955874047"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 20592758.010416668,
            "unit": "ns",
            "range": "± 138706.9389929406"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 33748017.270833336,
            "unit": "ns",
            "range": "± 1581197.682236068"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 16937205.010416668,
            "unit": "ns",
            "range": "± 98284.02276615452"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 300745.45003255206,
            "unit": "ns",
            "range": "± 23210.160522665803"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 306421.1868489583,
            "unit": "ns",
            "range": "± 11103.707911279298"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 586721.6142578125,
            "unit": "ns",
            "range": "± 1941.9105294649862"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 2260854.9127604165,
            "unit": "ns",
            "range": "± 28556.67571464034"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 20441223.5625,
            "unit": "ns",
            "range": "± 143145.73346711005"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 206846864.55555555,
            "unit": "ns",
            "range": "± 14380454.369018823"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7cf515a4a0e3cb41e109590a25ea333bba1e3ec6",
          "message": "Bump the dotnet-dependencies group with 10 updates (#729)\n\nBumps coverlet.collector from 10.1.0 to 10.1.1\nBumps cyclonedx from 6.3.1 to 6.3.2\nBumps dotnet-reportgenerator-globaltool from 5.6.0 to 5.6.1\nBumps jetbrains.resharper.globaltools from 2026.3.0 to 2026.3.0.1\nBumps Meziantou.Analyzer from 3.0.339 to 3.0.341\nBumps Microsoft.CodeAnalysis.Analyzers from 5.9.0 to 5.12.0\nBumps Microsoft.CodeAnalysis.CSharp from 5.9.0 to 5.12.0\nBumps microsoft.cst.devskim.cli from 1.0.100 to 1.0.103\nBumps nuget-license from 4.0.18 to 4.0.19\nBumps SonarAnalyzer.CSharp from 10.36.0.15337 to 10.37.0.15768\n\n---\nupdated-dependencies:\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: cyclonedx\n  dependency-version: 6.3.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.341\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.CodeAnalysis.Analyzers\n  dependency-version: 5.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.CodeAnalysis.CSharp\n  dependency-version: 5.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.CodeAnalysis.CSharp\n  dependency-version: 5.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: microsoft.cst.devskim.cli\n  dependency-version: 1.0.103\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: nuget-license\n  dependency-version: 4.0.19\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.37.0.15768\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-20T20:15:28-05:00",
          "tree_id": "814305b93bab6e07b94474133fb0b053f3c23eec",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/7cf515a4a0e3cb41e109590a25ea333bba1e3ec6"
        },
        "date": 1795224084043,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 2607019.06640625,
            "unit": "ns",
            "range": "± 10533.899173713226"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2211484.7955729165,
            "unit": "ns",
            "range": "± 37926.98475424311"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 202829.36319986978,
            "unit": "ns",
            "range": "± 318.4507151313914"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 266482.67561848956,
            "unit": "ns",
            "range": "± 5853.724256871776"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 218649.15299479166,
            "unit": "ns",
            "range": "± 1746.6488326409403"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 262011.29329427084,
            "unit": "ns",
            "range": "± 867.2156077796503"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2058539.6341145833,
            "unit": "ns",
            "range": "± 3679.5024314637685"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2142162.5963541665,
            "unit": "ns",
            "range": "± 23384.08837008029"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2220055.0299479165,
            "unit": "ns",
            "range": "± 2772.4819072063096"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2163590.6276041665,
            "unit": "ns",
            "range": "± 5532.478266832104"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 20791055.177083332,
            "unit": "ns",
            "range": "± 159517.25166709762"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 20709275.729166668,
            "unit": "ns",
            "range": "± 51981.7647437009"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 22295467.5,
            "unit": "ns",
            "range": "± 56567.39040410016"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 21450462.666666668,
            "unit": "ns",
            "range": "± 47646.44494452747"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 168557.02709960938,
            "unit": "ns",
            "range": "± 601.0636309705995"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 226595.91202799478,
            "unit": "ns",
            "range": "± 1164.4617466687782"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 266021.5227864583,
            "unit": "ns",
            "range": "± 3275.6072488056816"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 285016.92073567706,
            "unit": "ns",
            "range": "± 2137.0577094115174"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2258896.78125,
            "unit": "ns",
            "range": "± 1689.8168889044557"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2059897.7734375,
            "unit": "ns",
            "range": "± 38866.14241440294"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2794573.0442708335,
            "unit": "ns",
            "range": "± 23600.4248452615"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2054437.8919270833,
            "unit": "ns",
            "range": "± 44104.7375731237"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 22153726.927083332,
            "unit": "ns",
            "range": "± 179609.48291426818"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 22177586.947916668,
            "unit": "ns",
            "range": "± 490404.83233527123"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 26270161.354166668,
            "unit": "ns",
            "range": "± 148098.14922275167"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 17712454.885416668,
            "unit": "ns",
            "range": "± 146625.37975521386"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 290359.29801432294,
            "unit": "ns",
            "range": "± 17815.89072027378"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 316204.6767578125,
            "unit": "ns",
            "range": "± 16205.244549701887"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 656202.9156901041,
            "unit": "ns",
            "range": "± 26648.545686354817"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 2492888.45703125,
            "unit": "ns",
            "range": "± 94311.1938902493"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 24206024.6875,
            "unit": "ns",
            "range": "± 348355.6323741444"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 222094244.88888893,
            "unit": "ns",
            "range": "± 862478.1982923342"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ff9e303b5192510362a96dede5dfb48758acdd78",
          "message": "fix(binary): wrap decode/encode failures in FieldConversionException (#732)\n\nFixedWidthBinaryExtractor and FixedWidthBinaryLoader now rethrow the\nFormatException / OverflowException / ArgumentException raised by the\nfield codecs as FieldConversionException carrying the record number,\nthe field's byte offset within the record, the property name and the\noriginal exception as InnerException.\n\nFieldConversionException gains a constructor taking a byte offset and a\nnullable ByteOffset property (null for the text stages); the existing\nconstructor is unchanged.\n\nRouting these errors through HandleItemError / ErrorPolicy (#681) is\ndeliberately not included.\n\nRefs #686\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-22T18:27:54-05:00",
          "tree_id": "f0c520396e9945a0f7f4feb593aae7106c5c0f07",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/ff9e303b5192510362a96dede5dfb48758acdd78"
        },
        "date": 1795390422915,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 2022077.0625,
            "unit": "ns",
            "range": "± 63794.07856235737"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2376753.0208333335,
            "unit": "ns",
            "range": "± 559132.3408864676"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 170428.35546875,
            "unit": "ns",
            "range": "± 6694.440451671098"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 238553.07291666666,
            "unit": "ns",
            "range": "± 24828.352551930126"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 186312.9022216797,
            "unit": "ns",
            "range": "± 6852.298542168354"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 252548.0206705729,
            "unit": "ns",
            "range": "± 17601.173896086788"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 1694901.00390625,
            "unit": "ns",
            "range": "± 22082.777224522793"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2209304.31640625,
            "unit": "ns",
            "range": "± 421679.1517817326"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 1737616.5,
            "unit": "ns",
            "range": "± 114674.55840784813"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 1742921.3092447917,
            "unit": "ns",
            "range": "± 63247.77160400581"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 18388163.572916668,
            "unit": "ns",
            "range": "± 1540044.1022055328"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 18647814.916666668,
            "unit": "ns",
            "range": "± 1702635.2440732212"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 20447658.53125,
            "unit": "ns",
            "range": "± 296011.3541162226"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 19066308.270833332,
            "unit": "ns",
            "range": "± 1382252.9963924065"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 146129.30639648438,
            "unit": "ns",
            "range": "± 9560.381283887551"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 241726.37923177084,
            "unit": "ns",
            "range": "± 10612.264937551328"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 422948.8141276042,
            "unit": "ns",
            "range": "± 18063.246420621184"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 572001.8483072916,
            "unit": "ns",
            "range": "± 41462.68519849897"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2234357.3932291665,
            "unit": "ns",
            "range": "± 73101.56841401146"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2164950.4635416665,
            "unit": "ns",
            "range": "± 179695.26658933898"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3563816.56640625,
            "unit": "ns",
            "range": "± 66994.56812692127"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3146451.8776041665,
            "unit": "ns",
            "range": "± 168493.99496338685"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 21383996.135416668,
            "unit": "ns",
            "range": "± 1419208.022894562"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 20233572.739583332,
            "unit": "ns",
            "range": "± 1018613.889296272"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 35883944.28205129,
            "unit": "ns",
            "range": "± 1895983.2763082362"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 27610595.375,
            "unit": "ns",
            "range": "± 918659.1051061715"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 541168.7377929688,
            "unit": "ns",
            "range": "± 122350.06007443205"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 525274.7646484375,
            "unit": "ns",
            "range": "± 183194.06271361493"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 911773.8821614584,
            "unit": "ns",
            "range": "± 27895.896202916963"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4482215.3984375,
            "unit": "ns",
            "range": "± 249378.81276196183"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 25618300.395833332,
            "unit": "ns",
            "range": "± 2207824.1159162107"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 198630466.7777778,
            "unit": "ns",
            "range": "± 19031800.77206342"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e8695cf3edc66f60647022963eec20475555398a",
          "message": "Release v0.14.0 — binary Format, struct records, ErrorPolicy honoured, net11.0, Abstractions 0.28.0 (#734)\n\n* release: v0.14.0\n\nMINOR bump from v0.13.0 (0.x: new public API and consumer-visible behaviour changes). Version 0.14.0, changelog fragments assembled into CHANGELOG.md, PublicAPI.Unshipped folded into Shipped. PackageValidationBaselineVersion intentionally unchanged (post-deploy follow-up).\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* ci: re-trigger checks with no-changelog label\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-23T18:22:26-05:00",
          "tree_id": "595c0ae2693b87edd0d822bd0a73c2313c7a0118",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/e8695cf3edc66f60647022963eec20475555398a"
        },
        "date": 1795476562286,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4209714.674479167,
            "unit": "ns",
            "range": "± 61925.71778126002"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3097782.41796875,
            "unit": "ns",
            "range": "± 65595.54984468504"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 353747.0813802083,
            "unit": "ns",
            "range": "± 5665.7617496068815"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 440107.4677734375,
            "unit": "ns",
            "range": "± 15829.066197885566"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 403788.88460286456,
            "unit": "ns",
            "range": "± 1776.505451293968"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 461163.1266276042,
            "unit": "ns",
            "range": "± 4547.914657546978"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3635065.83203125,
            "unit": "ns",
            "range": "± 11944.234946252467"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3539284.9830729165,
            "unit": "ns",
            "range": "± 37063.392016769896"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3642427.9466145835,
            "unit": "ns",
            "range": "± 5492.6771468841835"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3770673.6432291665,
            "unit": "ns",
            "range": "± 25962.15079677258"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 36929357.54761905,
            "unit": "ns",
            "range": "± 130926.91612285172"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 34519407.46666667,
            "unit": "ns",
            "range": "± 192764.73940913333"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 38051541.94871795,
            "unit": "ns",
            "range": "± 63463.36581915843"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 36754333.928571425,
            "unit": "ns",
            "range": "± 286301.644500754"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 273508.26171875,
            "unit": "ns",
            "range": "± 5864.712517589518"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 387788.1077473958,
            "unit": "ns",
            "range": "± 851.9046533968277"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 550179.4873046875,
            "unit": "ns",
            "range": "± 10595.334771711363"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 506914.185546875,
            "unit": "ns",
            "range": "± 3247.075369346832"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3567367.3763020835,
            "unit": "ns",
            "range": "± 33246.85830667332"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2838467.1888020835,
            "unit": "ns",
            "range": "± 41863.78465837648"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 4751621.9765625,
            "unit": "ns",
            "range": "± 15229.751648366924"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3420605.0234375,
            "unit": "ns",
            "range": "± 81057.28857002447"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 29465158.697916668,
            "unit": "ns",
            "range": "± 610172.778669911"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 29988506.083333332,
            "unit": "ns",
            "range": "± 340834.9566219315"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 45863431.03030303,
            "unit": "ns",
            "range": "± 558315.3696880351"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 30119083.125,
            "unit": "ns",
            "range": "± 629656.9244475635"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 524923.3375651041,
            "unit": "ns",
            "range": "± 11561.09711622021"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 534526.1819661459,
            "unit": "ns",
            "range": "± 8333.570082890801"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 981100.5029296875,
            "unit": "ns",
            "range": "± 22824.71189815163"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4752005.044270833,
            "unit": "ns",
            "range": "± 25359.15315489014"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 36874312.45238095,
            "unit": "ns",
            "range": "± 107503.58455808792"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 359631510.6666667,
            "unit": "ns",
            "range": "± 3401201.774463011"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "55d9e96ed97f361a4864e8d8cb0014b9ed7c0fee",
          "message": "chore(pack): advance PackageValidation baseline to 0.14.0 (#736)\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-24T12:24:39-05:00",
          "tree_id": "4ff866ad6fafa12cd516c248c0619f7754cc8f9f",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/55d9e96ed97f361a4864e8d8cb0014b9ed7c0fee"
        },
        "date": 1795541407199,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3070046.95703125,
            "unit": "ns",
            "range": "± 13788.468663850752"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2451832.8841145835,
            "unit": "ns",
            "range": "± 7594.36769184783"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 283223.74235026044,
            "unit": "ns",
            "range": "± 1704.7255268150916"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 375435.6507161458,
            "unit": "ns",
            "range": "± 3705.205133671984"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 316556.32421875,
            "unit": "ns",
            "range": "± 2760.5315027512224"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 394870.5432942708,
            "unit": "ns",
            "range": "± 5615.445575423633"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2910764.7135416665,
            "unit": "ns",
            "range": "± 28855.23381284928"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3033079.0494791665,
            "unit": "ns",
            "range": "± 57941.71168127715"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3065675.70703125,
            "unit": "ns",
            "range": "± 17528.71317341025"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2956105.10546875,
            "unit": "ns",
            "range": "± 21947.550222909962"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 30266270.864583332,
            "unit": "ns",
            "range": "± 125231.70459564928"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 29076975.739583332,
            "unit": "ns",
            "range": "± 94197.75662593935"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 31413130.135416668,
            "unit": "ns",
            "range": "± 159226.7317237041"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 28698935.96875,
            "unit": "ns",
            "range": "± 72260.02509855061"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 191529.62451171875,
            "unit": "ns",
            "range": "± 2869.415301208424"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 296059.6647135417,
            "unit": "ns",
            "range": "± 1239.991778793051"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 390312.6002604167,
            "unit": "ns",
            "range": "± 7432.393143187604"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 387920.87190755206,
            "unit": "ns",
            "range": "± 5123.857484725503"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2824363.30859375,
            "unit": "ns",
            "range": "± 16157.023849024887"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2419507.37890625,
            "unit": "ns",
            "range": "± 418.8622223838431"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3554160.5416666665,
            "unit": "ns",
            "range": "± 33056.07862155717"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2653531.2018229165,
            "unit": "ns",
            "range": "± 35977.386080139266"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 22939130.416666668,
            "unit": "ns",
            "range": "± 353222.42536225147"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 22085687.447916668,
            "unit": "ns",
            "range": "± 361918.8896836527"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 34315381.55555555,
            "unit": "ns",
            "range": "± 256319.23662286115"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 22505929.458333332,
            "unit": "ns",
            "range": "± 187383.9923510394"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 349922.05387369794,
            "unit": "ns",
            "range": "± 4611.485221687767"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 351896.39404296875,
            "unit": "ns",
            "range": "± 4533.178650041573"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 680345.7278645834,
            "unit": "ns",
            "range": "± 17115.441682045228"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 3138258.4596354165,
            "unit": "ns",
            "range": "± 22703.161581140594"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 29201969.677083332,
            "unit": "ns",
            "range": "± 84770.87778243322"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 289886464.1666667,
            "unit": "ns",
            "range": "± 1521648.3296918785"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "58dd3c4389d945e35e7a7cdd99fd1a7b91271f1b",
          "message": "feat: default DateOnly/TimeOnly to yyyyMMdd/HHmmss; FW005 checks the default (#684) (#742)\n\n* feat(analyzer): extend FW004/FW005 to DateOnly and TimeOnly fields\n\nFW004 now reports a DateOnly / TimeOnly [FixedWidthField] with no\nFormat (the invariant default pattern rarely fits the field and may not\nparse back), with a message that says why for each type family. FW005\nchecks their Format width like the other temporal types. Owner decision\non #684: ship this in the next minor release, which is the one after\nv0.14.0.\n\nCloses #684\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* feat: default DateOnly/TimeOnly fields to yyyyMMdd and HHmmss\n\nA DateOnly or TimeOnly field with no Format is now written and read as\nyyyyMMdd / HHmmss (text and binary Text fields) instead of the invariant\nculture's default pattern and the TypeConverter. FW004 goes back to\ncovering DateTime, DateTimeOffset and TimeSpan only; FW005 checks the\nDateOnly/TimeOnly default width against the field length (review\nr4724793453).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-27T21:38:37-05:00",
          "tree_id": "ff2e438fee80aa80abd3670805d7a8c8a2d86a80",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/58dd3c4389d945e35e7a7cdd99fd1a7b91271f1b"
        },
        "date": 1795833886860,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 2950067.1484375,
            "unit": "ns",
            "range": "± 17090.436264216103"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2819044.9557291665,
            "unit": "ns",
            "range": "± 64381.880845771426"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 247221.12158203125,
            "unit": "ns",
            "range": "± 1024.3519177580918"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 313734.80419921875,
            "unit": "ns",
            "range": "± 13351.47580208618"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 267410.1370442708,
            "unit": "ns",
            "range": "± 2286.553986001952"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 346370.0986328125,
            "unit": "ns",
            "range": "± 12122.322364497764"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2500989.5052083335,
            "unit": "ns",
            "range": "± 56415.959515213755"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2601286.7434895835,
            "unit": "ns",
            "range": "± 37412.35878853607"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2626592.1692708335,
            "unit": "ns",
            "range": "± 10939.317852287893"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2637445.0703125,
            "unit": "ns",
            "range": "± 55575.17026926182"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 24490758.239583332,
            "unit": "ns",
            "range": "± 102396.70617848726"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 24929964.041666668,
            "unit": "ns",
            "range": "± 151347.77392797507"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 26267402.145833332,
            "unit": "ns",
            "range": "± 85696.62471085053"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 24762732.916666668,
            "unit": "ns",
            "range": "± 18539.81511226069"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 206072.77579752603,
            "unit": "ns",
            "range": "± 1461.198718701928"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 297589.6266276042,
            "unit": "ns",
            "range": "± 2609.2389792483577"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 429885.322265625,
            "unit": "ns",
            "range": "± 4980.261618702948"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 404706.11995442706,
            "unit": "ns",
            "range": "± 4698.518249381015"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2989133.828125,
            "unit": "ns",
            "range": "± 12012.944670827701"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2628497.8450520835,
            "unit": "ns",
            "range": "± 35085.26750491818"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 4049454.5911458335,
            "unit": "ns",
            "range": "± 37420.73201733113"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2757045.8841145835,
            "unit": "ns",
            "range": "± 76064.84729272834"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 25228301.34375,
            "unit": "ns",
            "range": "± 217868.17064526756"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 26033329.135416668,
            "unit": "ns",
            "range": "± 196994.64183604004"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 37261296.11111111,
            "unit": "ns",
            "range": "± 709897.6874807241"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 24079669.635416668,
            "unit": "ns",
            "range": "± 433649.96939866967"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 414670.1608072917,
            "unit": "ns",
            "range": "± 1521.7088387327894"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 409867.6722005208,
            "unit": "ns",
            "range": "± 6718.950928784434"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 755777.994140625,
            "unit": "ns",
            "range": "± 6494.944704558311"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 3008608.6119791665,
            "unit": "ns",
            "range": "± 27918.06369603547"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 26142142.864583332,
            "unit": "ns",
            "range": "± 309567.2049309646"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 260125918,
            "unit": "ns",
            "range": "± 735540.3320982814"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a4d01cc7dba44915af9071731e643f198ad464f1",
          "message": "docs: drop TFM-varying DateOnly/TimeOnly crefs in FixedWidthConverter (#753)\n\nT:System.DateOnly / T:System.TimeOnly do not resolve on net462,\nnetstandard2.0 and netstandard2.1, which InspectCode reports as\nCS1574 (alerts #1542-#1545). Name the types in <c> text instead.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T16:41:26-05:00",
          "tree_id": "f3a9cc0303c2be85ae05ef444b41a473f5bde9f4",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/a4d01cc7dba44915af9071731e643f198ad464f1"
        },
        "date": 1795902462758,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 2690521.6888020835,
            "unit": "ns",
            "range": "± 13748.751558278853"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2269800.6197916665,
            "unit": "ns",
            "range": "± 25288.728138299157"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 207484.30379231772,
            "unit": "ns",
            "range": "± 184.50526026240237"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 292016.4637858073,
            "unit": "ns",
            "range": "± 930.5594336494007"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 221914.72310384116,
            "unit": "ns",
            "range": "± 726.1364395349533"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 269313.3291015625,
            "unit": "ns",
            "range": "± 7570.50443320993"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2105174.5559895835,
            "unit": "ns",
            "range": "± 1828.2246744592735"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2187429.8346354165,
            "unit": "ns",
            "range": "± 14947.008797529643"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2323330.5755208335,
            "unit": "ns",
            "range": "± 6408.808385982764"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2226040.3424479165,
            "unit": "ns",
            "range": "± 15581.941343879555"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 21443751.072916668,
            "unit": "ns",
            "range": "± 50793.85367314707"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 21549686.71875,
            "unit": "ns",
            "range": "± 34515.63443618307"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 24370915.90625,
            "unit": "ns",
            "range": "± 6207.301801686991"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 23318434.322916668,
            "unit": "ns",
            "range": "± 79183.67719790712"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 170781.2449544271,
            "unit": "ns",
            "range": "± 509.19278591657263"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 241077.18815104166,
            "unit": "ns",
            "range": "± 749.1818305107718"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 261314.5955403646,
            "unit": "ns",
            "range": "± 48.86393160830278"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 332361.8395182292,
            "unit": "ns",
            "range": "± 1215.0262439256376"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2282750.7877604165,
            "unit": "ns",
            "range": "± 2753.948202257842"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2088967.8059895833,
            "unit": "ns",
            "range": "± 36249.84108797257"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2567077.1236979165,
            "unit": "ns",
            "range": "± 28078.377352646905"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2245517.3268229165,
            "unit": "ns",
            "range": "± 24403.75445954091"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 23223171.1875,
            "unit": "ns",
            "range": "± 355456.43985151686"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 22663793.59375,
            "unit": "ns",
            "range": "± 634120.2107853418"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 27053272.510416668,
            "unit": "ns",
            "range": "± 677794.6810131783"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 18108564.447916668,
            "unit": "ns",
            "range": "± 109896.73443459999"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 279554.97184244794,
            "unit": "ns",
            "range": "± 25341.08459850276"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 314162.3717447917,
            "unit": "ns",
            "range": "± 4744.2365041554385"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 607859.6754557291,
            "unit": "ns",
            "range": "± 10821.004267219265"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 2428678.6888020835,
            "unit": "ns",
            "range": "± 77929.48351909319"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 24877670.21875,
            "unit": "ns",
            "range": "± 138123.9365749045"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 222628446.88888887,
            "unit": "ns",
            "range": "± 648079.6291573365"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5e4c53c5882eac24076ce965f7571b4de7a231cb",
          "message": "fix: reject fractional values in binary integer fields (#756) (#762)\n\n* fix: reject fractional values in binary integer fields (#756)\n\nConvert.ToInt64/ToUInt64 silently rounded a fractional decimal, double or\nfloat written to a BinaryFieldType.Binary field. Throw OverflowException\ninstead (wrapped in FieldConversionException, so ErrorPolicy can skip it),\nmatching PackedDecimal beyond Scale (#689) and the decode side.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix: avoid float equality in the binary fraction check (#756)\n\nInspectCode flagged 6 alerts on #762 (S1244 x2, CompareOfFloatsByEqualityOperator\nx2, RedundantCast x2) for dbl != Math.Truncate(dbl) and the float casts. Use\nordered comparisons and drop the casts; NaN/infinity still fall to Convert,\nwhich throws OverflowException.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-29T09:23:24-05:00",
          "tree_id": "2c0935e809990ac4f40d0bc70fc92bd27bbf7d66",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/5e4c53c5882eac24076ce965f7571b4de7a231cb"
        },
        "date": 1795962504091,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3000257.828125,
            "unit": "ns",
            "range": "± 45302.27144896843"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2520338.3828125,
            "unit": "ns",
            "range": "± 9200.5928424898"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 230319.68774414062,
            "unit": "ns",
            "range": "± 12911.984233883739"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 275538.8723958333,
            "unit": "ns",
            "range": "± 10803.148863080536"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 243235.8761393229,
            "unit": "ns",
            "range": "± 254.79782346308494"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 283559.4739583333,
            "unit": "ns",
            "range": "± 9416.384396189806"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2170425.94140625,
            "unit": "ns",
            "range": "± 20259.732210060007"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2239539.2408854165,
            "unit": "ns",
            "range": "± 4756.814050732235"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2472418.4869791665,
            "unit": "ns",
            "range": "± 17438.641490431655"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2352404.5104166665,
            "unit": "ns",
            "range": "± 38252.86843912518"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 22143328.197916668,
            "unit": "ns",
            "range": "± 458093.3793545408"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 22180256.520833332,
            "unit": "ns",
            "range": "± 841395.8975445466"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 23083941.28125,
            "unit": "ns",
            "range": "± 178964.08421084593"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 21760235.46875,
            "unit": "ns",
            "range": "± 184143.56239054058"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 186190.17407226562,
            "unit": "ns",
            "range": "± 2171.343672980713"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 268644.5732421875,
            "unit": "ns",
            "range": "± 1491.5511176816506"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 408813.4111328125,
            "unit": "ns",
            "range": "± 9507.095827401696"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 359159.4186197917,
            "unit": "ns",
            "range": "± 2619.3297127211963"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2647364.55859375,
            "unit": "ns",
            "range": "± 10014.461768812002"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2288124.6848958335,
            "unit": "ns",
            "range": "± 20417.347662274093"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3707319.9518229165,
            "unit": "ns",
            "range": "± 163217.04698375956"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2455712.59375,
            "unit": "ns",
            "range": "± 21904.556594868867"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 22758933.03125,
            "unit": "ns",
            "range": "± 297717.7886434814"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 22641075.010416668,
            "unit": "ns",
            "range": "± 84288.15790023631"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 35986100.777777776,
            "unit": "ns",
            "range": "± 3817988.207073316"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 22013925.979166668,
            "unit": "ns",
            "range": "± 155778.3066814296"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 345927.8407389323,
            "unit": "ns",
            "range": "± 2750.3802478226144"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 351217.06429036456,
            "unit": "ns",
            "range": "± 4341.548744406156"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 658049.9274088541,
            "unit": "ns",
            "range": "± 15965.033354137246"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 2655937.8736979165,
            "unit": "ns",
            "range": "± 12551.17754618983"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 22548799.447916668,
            "unit": "ns",
            "range": "± 127704.96414467876"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 225108323.55555555,
            "unit": "ns",
            "range": "± 980037.3585414657"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "891fdfef649e6198d32c2e37b0751314b39d568e",
          "message": "fix: clear S1244 in the binary integer fraction check (#764, #765) (#769)\n\n* fix: clear S1244 in the binary integer fraction check (#764, #765)\n\nReplace the a < b || a > b comparisons for double/float with one ordered\ncomparison of the fractional part's magnitude. NaN and infinities still\ncompare false and are left to Convert, which throws OverflowException.\nMove the IsCodecFailure comment back above IsCodecFailure. Add theory\ncases for negative fractions, NaN and both infinities.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: pass infinity as a flag so test names match across platforms\n\nThe Cross-Platform Differential job diffs test display names across OSes.\ndouble.PositiveInfinity in InlineData renders as \"Infinity\" on Linux and as\nthe infinity sign on Windows and macOS, so the outcome lists diverged. Move\nthe two infinity cases into their own theory with a bool parameter.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-05T12:25:32-05:00",
          "tree_id": "0a6ab013653ede0fff48b9ca3b5cd6c7d9e7c729",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/891fdfef649e6198d32c2e37b0751314b39d568e"
        },
        "date": 1796491884139,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 2502205.0403645835,
            "unit": "ns",
            "range": "± 32280.854922026978"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2307370.3763020835,
            "unit": "ns",
            "range": "± 81487.15507739315"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 206818.00577799478,
            "unit": "ns",
            "range": "± 710.6457100131164"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 262207.62288411456,
            "unit": "ns",
            "range": "± 1107.1611696532889"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 224597.56176757812,
            "unit": "ns",
            "range": "± 447.2703359054945"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 266411.8369140625,
            "unit": "ns",
            "range": "± 2190.6052823449713"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2111499.0338541665,
            "unit": "ns",
            "range": "± 8796.473404552517"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2153501.4309895835,
            "unit": "ns",
            "range": "± 17866.931734242724"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2194469.9791666665,
            "unit": "ns",
            "range": "± 7193.229299824036"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2258454.34375,
            "unit": "ns",
            "range": "± 23461.36036170287"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 20894424.40625,
            "unit": "ns",
            "range": "± 87266.27003973219"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 20992300.302083332,
            "unit": "ns",
            "range": "± 111794.3611046951"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 22380164.59375,
            "unit": "ns",
            "range": "± 65772.48314829815"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 21508537.010416668,
            "unit": "ns",
            "range": "± 40849.066581220264"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 185211.37263997397,
            "unit": "ns",
            "range": "± 820.8492752333322"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 238326.51440429688,
            "unit": "ns",
            "range": "± 528.5407095514647"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 296299.3951822917,
            "unit": "ns",
            "range": "± 3536.0736576455397"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 299046.0563151042,
            "unit": "ns",
            "range": "± 3910.2569365525646"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2335732.6940104165,
            "unit": "ns",
            "range": "± 5886.4121923036455"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2183027.0611979165,
            "unit": "ns",
            "range": "± 26141.196371544702"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2470167.10546875,
            "unit": "ns",
            "range": "± 22200.04428892615"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2080906.0950520833,
            "unit": "ns",
            "range": "± 38891.174868229034"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 23790888.625,
            "unit": "ns",
            "range": "± 501551.44723956054"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 23096840.822916668,
            "unit": "ns",
            "range": "± 380338.4301397998"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 32302764.333333332,
            "unit": "ns",
            "range": "± 8790360.880006976"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 17471984.239583332,
            "unit": "ns",
            "range": "± 35841.65949932236"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 300820.7740885417,
            "unit": "ns",
            "range": "± 31418.20348265601"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 330792.6090494792,
            "unit": "ns",
            "range": "± 18618.543862846058"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 574030.6998697916,
            "unit": "ns",
            "range": "± 11326.896886992965"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 2424731.4296875,
            "unit": "ns",
            "range": "± 68756.83631087551"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 26109987.822916668,
            "unit": "ns",
            "range": "± 63280.452426180105"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 226872858.11111107,
            "unit": "ns",
            "range": "± 505905.57733526855"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "269a9459c1fa8d8acb4711a6e959442e38b09ec1",
          "message": "Release v0.15.0 — DateOnly/TimeOnly default formats, ErrorPolicy in every stage (#770)\n\n* release: v0.15.0\n\nMINOR bump from v0.14.0 under the 0.x release policy (owner decision 2026-12-07); the delta also carries the DateOnly/TimeOnly default-format change (#684, #742) and the packed-decimal over-scale throw (#737). Assembles the 12 changelog fragments into CHANGELOG.md and adds the missing 0.14.0 and new 0.15.0 compare links. PublicAPI Unshipped files were already empty; AssemblyVersion and PackageValidationBaselineVersion unchanged.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: re-run checks with the no-changelog label\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T12:53:10-05:00",
          "tree_id": "c5420513fe3f5b5fa5aa97d8bd0302e5c95f1b3b",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/269a9459c1fa8d8acb4711a6e959442e38b09ec1"
        },
        "date": 1796666307636,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 2272675.734375,
            "unit": "ns",
            "range": "± 24854.165281812155"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2079746.9140625,
            "unit": "ns",
            "range": "± 11217.165380864093"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 198504.84244791666,
            "unit": "ns",
            "range": "± 1449.11803454637"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 291862.02164713544,
            "unit": "ns",
            "range": "± 4537.055216486677"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 215480.65226236978,
            "unit": "ns",
            "range": "± 1249.3498125475305"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 296297.9283854167,
            "unit": "ns",
            "range": "± 2273.2120259361654"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2006331.892578125,
            "unit": "ns",
            "range": "± 15927.090249861232"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2072260.9166666667,
            "unit": "ns",
            "range": "± 31216.810537385692"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2206016.1263020835,
            "unit": "ns",
            "range": "± 29247.522872668917"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2154746.5234375,
            "unit": "ns",
            "range": "± 29474.942892775794"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 21143321.552083332,
            "unit": "ns",
            "range": "± 62694.782731191146"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 21126459.729166668,
            "unit": "ns",
            "range": "± 99968.42128976677"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 22885942.15625,
            "unit": "ns",
            "range": "± 215415.841312026"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 19541775.239583332,
            "unit": "ns",
            "range": "± 213926.30360570145"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 153576.53361002603,
            "unit": "ns",
            "range": "± 1315.5213091116575"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 261171.2469075521,
            "unit": "ns",
            "range": "± 1780.967794165856"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 280839.92106119794,
            "unit": "ns",
            "range": "± 3056.65189548771"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 375246.30875651044,
            "unit": "ns",
            "range": "± 2033.7443330443346"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2510377.0924479165,
            "unit": "ns",
            "range": "± 12209.090571122522"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 1912752.0032552083,
            "unit": "ns",
            "range": "± 81895.85225118748"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2652509.6458333335,
            "unit": "ns",
            "range": "± 94754.20053208373"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2142900.8580729165,
            "unit": "ns",
            "range": "± 33934.12630596507"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 18386679.354166668,
            "unit": "ns",
            "range": "± 271136.5953963272"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 19048821.927083332,
            "unit": "ns",
            "range": "± 184645.70915445266"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 27867460.444444444,
            "unit": "ns",
            "range": "± 2911100.1378494226"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 19653131.395833332,
            "unit": "ns",
            "range": "± 814794.2499212256"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 321831.0289713542,
            "unit": "ns",
            "range": "± 2412.603135988373"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 318503.9466145833,
            "unit": "ns",
            "range": "± 3886.4923003265753"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 558552.3001302084,
            "unit": "ns",
            "range": "± 11382.574815997914"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 2483484.3802083335,
            "unit": "ns",
            "range": "± 30415.561921533856"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 21206658.145833332,
            "unit": "ns",
            "range": "± 189726.58625128618"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 202531925.11111107,
            "unit": "ns",
            "range": "± 2535184.9506236427"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fb5294c42461968451c796ad867cb265e48b34a3",
          "message": "chore: update Etl.Abstractions/TestKit to 0.29.0 (#771)\n\nMoves every Wolfgang.Etl.Abstractions / ErrorPolicies / TestKit / TestKit.Xunit\nreference from 0.28.0 to 0.29.0 (published 2026-12-07), ahead of the next\nrelease, so Dependabot has nothing to bump. No source or test changes needed.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T17:42:30-05:00",
          "tree_id": "9165add42ccc5cfed569dda0b2c22f8dd597562b",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/fb5294c42461968451c796ad867cb265e48b34a3"
        },
        "date": 1796683643239,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 2737217.59375,
            "unit": "ns",
            "range": "± 15510.680177330418"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2281624.7200520835,
            "unit": "ns",
            "range": "± 18183.229960890563"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 208857.76733398438,
            "unit": "ns",
            "range": "± 341.8921627169442"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 257682.65201822916,
            "unit": "ns",
            "range": "± 6650.0865870543585"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 220257.81758626303,
            "unit": "ns",
            "range": "± 1030.3284195699637"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 265536.33056640625,
            "unit": "ns",
            "range": "± 7998.135979521965"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2075846.9466145833,
            "unit": "ns",
            "range": "± 15177.144064861173"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2115902.82421875,
            "unit": "ns",
            "range": "± 26612.517321729563"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2254780.3671875,
            "unit": "ns",
            "range": "± 2802.471256652493"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2167136.2890625,
            "unit": "ns",
            "range": "± 14753.04403021166"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 20827801.614583332,
            "unit": "ns",
            "range": "± 32619.294034017188"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 20611180.229166668,
            "unit": "ns",
            "range": "± 124928.75697048209"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 21648108.239583332,
            "unit": "ns",
            "range": "± 128803.07715859804"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 21288753.770833332,
            "unit": "ns",
            "range": "± 304525.8282006974"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 174745.75244140625,
            "unit": "ns",
            "range": "± 400.1409858133856"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 235215.51607259116,
            "unit": "ns",
            "range": "± 940.1840227373267"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 290121.6259765625,
            "unit": "ns",
            "range": "± 3819.2398233363947"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 295372.0146484375,
            "unit": "ns",
            "range": "± 6634.114393130914"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2322114.1184895835,
            "unit": "ns",
            "range": "± 3288.7628480755743"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2139474.4895833335,
            "unit": "ns",
            "range": "± 6351.115075920578"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2625101.1627604165,
            "unit": "ns",
            "range": "± 48835.42306864557"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2104582.6770833335,
            "unit": "ns",
            "range": "± 51709.83575348587"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 21363736.46875,
            "unit": "ns",
            "range": "± 349783.81580798497"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 21809815.78125,
            "unit": "ns",
            "range": "± 142467.35646375455"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 25506439.177083332,
            "unit": "ns",
            "range": "± 166120.12741971316"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 18243649.854166668,
            "unit": "ns",
            "range": "± 126751.18954725773"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 311482.75797526044,
            "unit": "ns",
            "range": "± 23441.135148889323"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 299394.5973307292,
            "unit": "ns",
            "range": "± 8199.823053971139"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 609575.5774739584,
            "unit": "ns",
            "range": "± 10120.734004513397"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 2417249.1223958335,
            "unit": "ns",
            "range": "± 95204.43922694837"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 23402290.770833332,
            "unit": "ns",
            "range": "± 219211.76993989618"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 222146732.44444442,
            "unit": "ns",
            "range": "± 967877.0581252348"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "03261573fc374d2a70ae2c65c692e7db7ad21c5e",
          "message": "chore(pack): advance PackageValidation baseline to 0.15.0 (#773)\n\nThe release is on nuget.org, so the next release validates its API surface\nagainst what actually shipped.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T22:22:13-05:00",
          "tree_id": "406ceb4ac404d329cebd22f1746b7c6cd14a6ea8",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/03261573fc374d2a70ae2c65c692e7db7ad21c5e"
        },
        "date": 1796700762505,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3276285.1028645835,
            "unit": "ns",
            "range": "± 15665.851818489567"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3060303.921875,
            "unit": "ns",
            "range": "± 80410.90070676367"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 273773.79150390625,
            "unit": "ns",
            "range": "± 2476.3586395903694"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 387616.5852864583,
            "unit": "ns",
            "range": "± 1171.4346163489188"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 293081.1305338542,
            "unit": "ns",
            "range": "± 3360.886554105328"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 362235.02587890625,
            "unit": "ns",
            "range": "± 22892.326748874504"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2702678.6328125,
            "unit": "ns",
            "range": "± 802.4847690836294"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2836207,
            "unit": "ns",
            "range": "± 32783.98425351724"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3052323.7317708335,
            "unit": "ns",
            "range": "± 18571.122243147805"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2902971.5651041665,
            "unit": "ns",
            "range": "± 17037.262987570524"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 27787082.895833332,
            "unit": "ns",
            "range": "± 86824.64173613241"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 28421249.541666668,
            "unit": "ns",
            "range": "± 206162.96014504143"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 29844252,
            "unit": "ns",
            "range": "± 82039.78713180475"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 28270827.166666668,
            "unit": "ns",
            "range": "± 98510.35248794491"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 226118.89070638022,
            "unit": "ns",
            "range": "± 725.042561628265"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 316842.1396484375,
            "unit": "ns",
            "range": "± 6547.412901953255"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 500286.0511067708,
            "unit": "ns",
            "range": "± 5715.018526574085"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 453437.5042317708,
            "unit": "ns",
            "range": "± 16401.39311286573"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3183577.0234375,
            "unit": "ns",
            "range": "± 8875.620625765161"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2815943.2265625,
            "unit": "ns",
            "range": "± 109610.02466957163"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 4297605.916666667,
            "unit": "ns",
            "range": "± 121004.74220978738"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3058374.5833333335,
            "unit": "ns",
            "range": "± 28448.563777412433"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 28165863.552083332,
            "unit": "ns",
            "range": "± 216524.29583590772"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 27773954.010416668,
            "unit": "ns",
            "range": "± 425711.9889805681"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 56322677,
            "unit": "ns",
            "range": "± 3678145.2818804956"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 24256512.052083332,
            "unit": "ns",
            "range": "± 324595.4885784441"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 420561.0458984375,
            "unit": "ns",
            "range": "± 2722.123128565362"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 421245.1422526042,
            "unit": "ns",
            "range": "± 2677.2994582652627"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 836402.9407552084,
            "unit": "ns",
            "range": "± 4661.071617000447"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 3100415.5598958335,
            "unit": "ns",
            "range": "± 17496.373505723444"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 30290419.770833332,
            "unit": "ns",
            "range": "± 373296.0233796653"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 295464229.5,
            "unit": "ns",
            "range": "± 2288266.478326825"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "77d5181c346151b689eb432b4185ba051819d277",
          "message": "Bump the dotnet-dependencies group with 9 updates (#776)\n\nBumps dotnet-reportgenerator-globaltool from 5.6.2 to 5.6.3\nBumps jetbrains.resharper.globaltools from 2026.3.0.2 to 2026.3.1\nBumps Meziantou.Analyzer from 3.0.344 to 3.0.353\nBumps Microsoft.Bcl.AsyncInterfaces from 11.0.0 to 11.0.1\nBumps Microsoft.Extensions.Logging.Abstractions from 11.0.0 to 11.0.1\nBumps Microsoft.NET.Test.Sdk from 18.12.0 to 18.13.0\nBumps Microsoft.VisualStudio.Threading.Analyzers from 18.12.1 to 18.13.4\nBumps nuget-license from 4.0.19 to 4.0.20\nBumps System.Diagnostics.DiagnosticSource from 11.0.0 to 11.0.1\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.353\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Bcl.AsyncInterfaces\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Diagnostics.DiagnosticSource\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.VisualStudio.Threading.Analyzers\n  dependency-version: 18.13.4\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: nuget-license\n  dependency-version: 4.0.20\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-11T22:02:04-05:00",
          "tree_id": "2f6e46b4dc884d8b915795168d442141e17b879f",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/77d5181c346151b689eb432b4185ba051819d277"
        },
        "date": 1797044852776,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3166111.14453125,
            "unit": "ns",
            "range": "± 68116.73839599008"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2645630.7981770835,
            "unit": "ns",
            "range": "± 37032.51627297329"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 293253.9866536458,
            "unit": "ns",
            "range": "± 3442.12510244431"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 391067.58447265625,
            "unit": "ns",
            "range": "± 5176.690505770902"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 321284.75146484375,
            "unit": "ns",
            "range": "± 1936.2952994017319"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 392037.7171223958,
            "unit": "ns",
            "range": "± 5014.012790205286"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2979531.9869791665,
            "unit": "ns",
            "range": "± 13958.61892265857"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2953220.44921875,
            "unit": "ns",
            "range": "± 25260.17340250942"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3158386.15625,
            "unit": "ns",
            "range": "± 39588.32924227631"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2987181.6744791665,
            "unit": "ns",
            "range": "± 23696.168650246665"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 30484845.677083332,
            "unit": "ns",
            "range": "± 819586.5791165096"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 29298231.729166668,
            "unit": "ns",
            "range": "± 34873.42565779423"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 32060750.083333332,
            "unit": "ns",
            "range": "± 328244.11827856116"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 30745205.375,
            "unit": "ns",
            "range": "± 758147.7487030042"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 200088.2247721354,
            "unit": "ns",
            "range": "± 184.6787534156758"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 312099.4908854167,
            "unit": "ns",
            "range": "± 6048.870241235642"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 408208.4801432292,
            "unit": "ns",
            "range": "± 3728.571288469145"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 403379.8483072917,
            "unit": "ns",
            "range": "± 3432.5251338099097"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2938051.5286458335,
            "unit": "ns",
            "range": "± 34610.52242787221"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2432015.4765625,
            "unit": "ns",
            "range": "± 34828.13732849171"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3444996.3177083335,
            "unit": "ns",
            "range": "± 47068.666980428425"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2759541.4375,
            "unit": "ns",
            "range": "± 67743.66448401634"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 23807743.729166668,
            "unit": "ns",
            "range": "± 825388.3564880736"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 23252848.65625,
            "unit": "ns",
            "range": "± 138858.39692587632"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 32708417.444444444,
            "unit": "ns",
            "range": "± 617784.9496178823"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 23075693.197916668,
            "unit": "ns",
            "range": "± 594984.6387257109"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 348008.25406901044,
            "unit": "ns",
            "range": "± 8997.73901866853"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 357976.2373046875,
            "unit": "ns",
            "range": "± 5416.6426584428755"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 695317.0550130209,
            "unit": "ns",
            "range": "± 8160.455368616827"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 3411307.0078125,
            "unit": "ns",
            "range": "± 62369.80126500812"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 31307658.916666668,
            "unit": "ns",
            "range": "± 79158.98406315899"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 298189367.6666667,
            "unit": "ns",
            "range": "± 906872.3888494915"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b833c0fba41003612c4e49d02591910e55b2a04e",
          "message": "ci: close the fail-open gates and stale workflow comments from the thorough review (#842)\n\nFail closed where a gate used to pass on missing input:\n- release.yaml: no .nupkg with src projects, SBOM failure and a missing\n  package artifact now fail; release tests get the zero-tests guard.\n- protected-files.yaml: the changed-files API call is captured so its\n  failure (or an empty list) fails the guard.\n- DevSkim (pr.yaml, build-pr.ps1): any finding fails, matched by the\n  \"[Severity] DS<id>\" line shape. Four pre-existing false positives are\n  suppressed narrowly (two checksums, an XML namespace, the licence URL map).\n- Stages 1-3 and build-pr.ps1: a tests/ project with no Test.Sdk and no\n  explicit IsTestProject=false opt-out fails; a TFM no stage covers fails;\n  Stage 1 fails when src/ has projects and no test assembly ran.\n- build-pr.ps1: tests that ran with no coverage file, a ran assembly with\n  no Summary.txt row, or a failed tool restore fail the coverage step.\n- concurrency.yaml / fuzz.yaml: fail when zero tests ran.\n- cross-platform-differential: count outcome lines, not bytes.\n- BUILD-MANIFEST.txt: properties of the packed project, evaluated before\n  the heredoc, must be true.\n\nHygiene: changelog check reads labels at run time; build-all-versions\nrestores tools for the latest build; benchmarks get their own concurrency\ngroup and the docs deploy rebases and retries its push; fuzz files one\nissue only for a fuzz-step failure; Stryker's PR job is read-only and\npublishing moves to a non-PR job; Stage 4/5 unread ledgers and the unused\nbuild-output artifact removed; stale comments and vNext filters fixed;\nchangelog.ps1 cites the trailing PR number.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-18T11:47:18-05:00",
          "tree_id": "1db375b8e2c959334c993e7e57dbeea4a04b06e7",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/b833c0fba41003612c4e49d02591910e55b2a04e"
        },
        "date": 1797612963881,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3123825.2799479165,
            "unit": "ns",
            "range": "± 27126.958754876345"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2559323.4348958335,
            "unit": "ns",
            "range": "± 24891.77974821907"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 279998.0068359375,
            "unit": "ns",
            "range": "± 3252.99266592266"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 363115.70947265625,
            "unit": "ns",
            "range": "± 8428.620085583678"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 314728.29703776044,
            "unit": "ns",
            "range": "± 1846.6358249031957"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 389869.5553385417,
            "unit": "ns",
            "range": "± 2017.377039957515"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2952139.2513020835,
            "unit": "ns",
            "range": "± 38976.227582819934"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2914450.8776041665,
            "unit": "ns",
            "range": "± 26471.77359496809"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3082417.0924479165,
            "unit": "ns",
            "range": "± 19077.894188460956"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2909319.484375,
            "unit": "ns",
            "range": "± 37620.06379509769"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 28900302.302083332,
            "unit": "ns",
            "range": "± 435441.70571721793"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 29647820.572916668,
            "unit": "ns",
            "range": "± 212702.210181041"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 30683446.541666668,
            "unit": "ns",
            "range": "± 316835.1573246256"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 29410490.770833332,
            "unit": "ns",
            "range": "± 32344.669293552994"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 201354.31412760416,
            "unit": "ns",
            "range": "± 2102.670692326914"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 314262.10758463544,
            "unit": "ns",
            "range": "± 1919.1465561316704"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 418098.0048828125,
            "unit": "ns",
            "range": "± 4078.5348789155423"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 394152.3483072917,
            "unit": "ns",
            "range": "± 2855.8723344248747"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2863129.5859375,
            "unit": "ns",
            "range": "± 57068.80778456222"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2444755.02734375,
            "unit": "ns",
            "range": "± 23247.935163097387"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3358590.4791666665,
            "unit": "ns",
            "range": "± 42737.95621052556"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2719831.1302083335,
            "unit": "ns",
            "range": "± 12073.389146261754"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 22741377.083333332,
            "unit": "ns",
            "range": "± 676586.7269060485"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 23506388.645833332,
            "unit": "ns",
            "range": "± 346098.5850625951"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 42149423.333333336,
            "unit": "ns",
            "range": "± 7579218.334862161"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 22511389.96875,
            "unit": "ns",
            "range": "± 146904.58166034103"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 351411.68375651044,
            "unit": "ns",
            "range": "± 10326.39511555467"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 365166.92692057294,
            "unit": "ns",
            "range": "± 3471.162018272767"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 845568.8206380209,
            "unit": "ns",
            "range": "± 244167.7872575348"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 3210702.2083333335,
            "unit": "ns",
            "range": "± 41277.05519638833"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 28961832.78125,
            "unit": "ns",
            "range": "± 205113.45845860196"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 284012742.5,
            "unit": "ns",
            "range": "± 1998514.5906553322"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3b1ecc7009b3b74d747e25ddaf5a42869a5c9bce",
          "message": "fix: stop pulling past MaximumItemCount, absolute BOM-aware byte offsets, inherited accessors, binary type checks, struct mapping (#846)\n\n* fix: stop pulling past MaximumItemCount, absolute BOM-aware byte offsets, inherited accessors, binary type checks, struct mapping\n\n- #781: FixedWidthLoader, FixedWidthBinaryLoader and FixedWidthTransformer\n  check the cap before requesting the next upstream item (new internal\n  AsyncEnumerableGate.WhileAsync), so a capped stage no longer pulls, and\n  so advances an extractor's checkpoint past, an item it never handles.\n- #780: DetectPreambleBytesAsync accounts for every BOM StreamReader skips\n  (the configured preamble or a detected UTF-8/16/32 BOM, e.g. a UTF-8 BOM\n  read with new UTF8Encoding(false)) and returns an absolute offset that\n  includes the stream's starting position, matching StartByteOffset's seek.\n- #785: field descriptors fall back to the generated accessors registered\n  under the property's DeclaringType, so inherited properties no longer\n  drop to compiled-expression accessors.\n- #786: Binary/PackedDecimal fields on non-numeric property types\n  (DateTime, Guid, other structs/classes) are rejected when the map is\n  built; InvalidCastException (number to enum) is a codec failure routed\n  through ErrorPolicy.\n- #787: ByMatchingProperties creates value-type destinations with\n  Expression.New(Type) instead of failing on the missing parameterless\n  constructor.\n\nRegression tests in StageCorrectnessRegressionTests; 11 of them fail\nwithout the src changes.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: run the generated-accessor regression test only where the generator registers accessors\n\nThe generator emits its module-initializer registrations under\nNET5_0_OR_GREATER, so on net462-net48 the registry is empty and the\ntest failed on its first assertion.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: keep the stage-correctness regression tests at 100% line and branch coverage\n\nShared ToListAsync instead of per-test loops whose bodies never run, an\nunbounded counting source (a capped stage must stop it), and an exact\nexception type for the binary map rejection.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-18T17:53:16-05:00",
          "tree_id": "c2a4f23b5a56603acaffa39d5f17f6a0b6ce3719",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/3b1ecc7009b3b74d747e25ddaf5a42869a5c9bce"
        },
        "date": 1797634772566,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3274591.9895833335,
            "unit": "ns",
            "range": "± 182377.72203221158"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2643724.0911458335,
            "unit": "ns",
            "range": "± 49547.999170711584"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 286206.7936197917,
            "unit": "ns",
            "range": "± 3114.944811999575"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 351354.15250651044,
            "unit": "ns",
            "range": "± 8321.25668621076"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 303744.1207682292,
            "unit": "ns",
            "range": "± 1819.5706292083291"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 381173.5149739583,
            "unit": "ns",
            "range": "± 5543.804907880717"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2885833.28515625,
            "unit": "ns",
            "range": "± 59492.42280406686"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2935910.2356770835,
            "unit": "ns",
            "range": "± 13635.116671969046"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3107946.3151041665,
            "unit": "ns",
            "range": "± 62979.77248564763"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2939944.6119791665,
            "unit": "ns",
            "range": "± 31085.273172085388"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 28927838.979166668,
            "unit": "ns",
            "range": "± 320374.7143925679"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 29262883.625,
            "unit": "ns",
            "range": "± 149193.41119206313"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 30883781.166666668,
            "unit": "ns",
            "range": "± 414492.5085438458"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 29087529.427083332,
            "unit": "ns",
            "range": "± 393716.0799163052"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 200718.98600260416,
            "unit": "ns",
            "range": "± 957.9551982082969"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 308970.7333984375,
            "unit": "ns",
            "range": "± 1180.5896414142524"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 439817.5579427083,
            "unit": "ns",
            "range": "± 11956.476939422842"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 413845.12483723956,
            "unit": "ns",
            "range": "± 6146.875283106642"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2957716.4830729165,
            "unit": "ns",
            "range": "± 47189.96808011646"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2567285.8645833335,
            "unit": "ns",
            "range": "± 67412.05209577532"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3775684.6106770835,
            "unit": "ns",
            "range": "± 36997.677777008896"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2720644.4309895835,
            "unit": "ns",
            "range": "± 5693.057570426298"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 24862214.020833332,
            "unit": "ns",
            "range": "± 361115.9803336977"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 24472042.59375,
            "unit": "ns",
            "range": "± 64352.68897492716"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 34118376.777777776,
            "unit": "ns",
            "range": "± 498014.27797942876"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 24051159.958333332,
            "unit": "ns",
            "range": "± 348361.3907696674"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 349800.4889322917,
            "unit": "ns",
            "range": "± 4229.139413761146"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 348547.1201171875,
            "unit": "ns",
            "range": "± 2719.839863375108"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 684561.6868489584,
            "unit": "ns",
            "range": "± 5631.429879460728"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 3245413.5546875,
            "unit": "ns",
            "range": "± 20911.60995168821"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 29241349.302083332,
            "unit": "ns",
            "range": "± 153082.13816562883"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 314260758.8333333,
            "unit": "ns",
            "range": "± 7175772.849974094"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c32ada094a6aa62e64924c02009ff0982af87384",
          "message": "docs: correct docs, examples and comments that drifted from the code (#843)\n\n- Examples: CustomParsersConverters and ErrorHandling sample rows padded to\n  their layout widths, so they run to the end and show what they describe;\n  ErrorHandling prints CurrentRejectedItemCount for malformed skips.\n- README / getting-started / BinaryRecords: the EBCDIC binary extractor\n  snippet uses the options record (the (Stream, Encoding) ctor does not exist).\n- Multi-record and DataReader snippets own the FileStream they open.\n- README: net11.0 in Supported Frameworks, PR badge reads push runs on main.\n- WORKFLOW_SECURITY.md rewritten for pull_request + protected-files guard.\n- RELEASE-WORKFLOW-SETUP.md: current required checks and release job graph;\n  DOCFX-VERSION-PICKER.md: the latest-alias rule as the script implements it.\n- Guide pages and example comments corrected (span parsing TFMs, generated\n  accessors, over-long lines, ReportingInterval type, default parser,\n  HeaderLineCount, RoundTrip description).\n- XML docs: loader CurrentLineNumber timing, transformer null-check comment,\n  ADR-0009 qualified as ETL-Abstractions'; copilot-instructions TFMs and\n  test-name convention; dependabot.yml runner comment.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-18T18:27:42-05:00",
          "tree_id": "74b604d873aab427e49c826ddd7196cfc0fb8337",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/c32ada094a6aa62e64924c02009ff0982af87384"
        },
        "date": 1797636794028,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3191747.79296875,
            "unit": "ns",
            "range": "± 36963.04006851333"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2630950.8333333335,
            "unit": "ns",
            "range": "± 20939.66084486588"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 287840.2932942708,
            "unit": "ns",
            "range": "± 7765.841874666898"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 388233.0110677083,
            "unit": "ns",
            "range": "± 8687.977332712953"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 319244.50699869794,
            "unit": "ns",
            "range": "± 2171.2108281264827"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 408699.19417317706,
            "unit": "ns",
            "range": "± 14077.001485869661"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2917783.0026041665,
            "unit": "ns",
            "range": "± 39425.748757587084"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2980779.7565104165,
            "unit": "ns",
            "range": "± 36907.853007125756"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 3053746.3567708335,
            "unit": "ns",
            "range": "± 29025.504801811887"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2985006.9765625,
            "unit": "ns",
            "range": "± 33760.306194578116"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 29541052.489583332,
            "unit": "ns",
            "range": "± 241750.07425460243"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 28737841.78125,
            "unit": "ns",
            "range": "± 301111.7226918087"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 31506986.155555557,
            "unit": "ns",
            "range": "± 466596.53027993237"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 29470726.416666668,
            "unit": "ns",
            "range": "± 336701.57732065953"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 208667.99243164062,
            "unit": "ns",
            "range": "± 1117.5013820346292"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 317907.51448567706,
            "unit": "ns",
            "range": "± 2160.1504505670014"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 436955.4322916667,
            "unit": "ns",
            "range": "± 5603.354805120722"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 412622.7975260417,
            "unit": "ns",
            "range": "± 896.1896858013536"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3103449.984375,
            "unit": "ns",
            "range": "± 127625.65989785892"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2506965.4830729165,
            "unit": "ns",
            "range": "± 23920.3306319438"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 3620546.3502604165,
            "unit": "ns",
            "range": "± 85554.54304177225"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2688593.12890625,
            "unit": "ns",
            "range": "± 91715.76902822095"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 24223555.96875,
            "unit": "ns",
            "range": "± 407286.6400610769"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 24187434.208333332,
            "unit": "ns",
            "range": "± 417670.2340506797"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 34126758.854166664,
            "unit": "ns",
            "range": "± 1174835.5804377086"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 24168258.8125,
            "unit": "ns",
            "range": "± 193414.52235929348"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 352585.5716145833,
            "unit": "ns",
            "range": "± 3322.249243934406"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 367684.59749348956,
            "unit": "ns",
            "range": "± 8895.87802404842"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 756343.0849609375,
            "unit": "ns",
            "range": "± 4524.684968023661"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 3323716.8606770835,
            "unit": "ns",
            "range": "± 27652.414544833275"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 29935551.447916668,
            "unit": "ns",
            "range": "± 423457.19942328345"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 286660305.8333333,
            "unit": "ns",
            "range": "± 997951.1245058965"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3f8cb7c2fe12856ee71e7a344fbcf89b032e4048",
          "message": "refactor: retire per-component progress-timer plumbing (TestKit timer harness) (#866)\n\nTestKit's ManualProgressTimerCore + WithManualProgressTimer(...) drive the\nbase classes' internal timer-core seam directly, so the stages no longer\nneed their own timer-injection path. Retired on FixedWidthExtractor,\nFixedWidthLoader, FixedWidthMultiRecordExtractor, FixedWidthBinaryExtractor,\nFixedWidthBinaryLoader and FixedWidthTransformer:\n\n- the internal (..., IProgressTimer timer, ...) constructors\n- the private IProgressTimer? _progressTimer field and _progressTimerWired flag\n- the timer parameter of the private initialization cores\n- the protected override CreateProgressTimer(...)\n\nThe base class's default CreateProgressTimer is inherited, so runtime\nbehaviour is unchanged. The two public-API-tracked overrides (FixedWidthExtractor\nand FixedWidthLoader) move from PublicAPI.Shipped.txt to PublicAPI.Unshipped.txt\nas *REMOVED* entries.\n\nTests: the progress-tick tests now use ManualProgressTimerCore and\nWithManualProgressTimer; tests that only exercised the removed constructors\nare deleted with them; the logging tests construct through the public\nconstructors. docs/review/flows.md no longer describes the injected timer.\n\nRefs Chris-Wolfgang/ETL-Abstractions#352\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-21T10:04:28-05:00",
          "tree_id": "a652ab1d9d41524c929a9efd969b488cd2a45e1c",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/3f8cb7c2fe12856ee71e7a344fbcf89b032e4048"
        },
        "date": 1797866025370,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 2070245.5638020833,
            "unit": "ns",
            "range": "± 33706.9927764389"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2017170.3580729167,
            "unit": "ns",
            "range": "± 43964.79349711792"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 186667.78369140625,
            "unit": "ns",
            "range": "± 3976.397928166206"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 276112.244140625,
            "unit": "ns",
            "range": "± 15484.363485589136"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 203046.35709635416,
            "unit": "ns",
            "range": "± 2545.368362487398"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 279695.2373046875,
            "unit": "ns",
            "range": "± 2295.7667230567977"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 1934627.7141927083,
            "unit": "ns",
            "range": "± 77443.02867257332"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 1962107.5807291667,
            "unit": "ns",
            "range": "± 23967.12657729808"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2112485.3385416665,
            "unit": "ns",
            "range": "± 15279.043727588894"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2025466.4231770833,
            "unit": "ns",
            "range": "± 144723.11364491112"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 18942226.010416668,
            "unit": "ns",
            "range": "± 371222.841803984"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 20422755.916666668,
            "unit": "ns",
            "range": "± 913869.2336802399"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 20830221.78125,
            "unit": "ns",
            "range": "± 89165.1969966761"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 19420631.697916668,
            "unit": "ns",
            "range": "± 1216377.209826093"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 149489.3145751953,
            "unit": "ns",
            "range": "± 1458.8313948034736"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 255679.00146484375,
            "unit": "ns",
            "range": "± 4786.001751103815"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 287638.28011067706,
            "unit": "ns",
            "range": "± 5856.497418077483"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 350270.64501953125,
            "unit": "ns",
            "range": "± 14915.370960328488"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2428782.8346354165,
            "unit": "ns",
            "range": "± 15848.10767833611"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 1940988.078125,
            "unit": "ns",
            "range": "± 97029.95193377095"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2755888.6822916665,
            "unit": "ns",
            "range": "± 149562.47725210272"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2167507.875,
            "unit": "ns",
            "range": "± 107068.62680296977"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 19360918.645833332,
            "unit": "ns",
            "range": "± 679708.9119007713"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 19379131.385416668,
            "unit": "ns",
            "range": "± 1907211.4385969418"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 25921329.666666668,
            "unit": "ns",
            "range": "± 855595.199520279"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 18245683.989583332,
            "unit": "ns",
            "range": "± 604746.7608708002"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 274167.1201171875,
            "unit": "ns",
            "range": "± 2417.6172111380934"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 275412.3313802083,
            "unit": "ns",
            "range": "± 2122.07972621829"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 513795.86328125,
            "unit": "ns",
            "range": "± 2378.3416480600276"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 2242718.7669270835,
            "unit": "ns",
            "range": "± 21456.407381844285"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 20212225.020833332,
            "unit": "ns",
            "range": "± 169587.7632238537"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 201281073,
            "unit": "ns",
            "range": "± 14035904.168679332"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1bf65da04221f693b3ac777aefa29f1b51245895",
          "message": "Bump the dotnet-dependencies group with 6 updates (#913)\n\nBumps dotnet-reportgenerator-globaltool from 5.6.3 to 5.6.4\nBumps dotnet-symbol from 10.0.750501 to 11.0.756701\nBumps Meziantou.Analyzer from 3.0.359 to 3.0.362\nBumps Wolfgang.Etl.Abstractions from 0.29.0 to 0.30.0\nBumps Wolfgang.Etl.TestKit from 0.29.0 to 0.30.0\nBumps Wolfgang.Etl.TestKit.Xunit from 0.29.0 to 0.30.0\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-symbol\n  dependency-version: 11.0.756701\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.362\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.Abstractions\n  dependency-version: 0.30.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.TestKit\n  dependency-version: 0.30.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.TestKit\n  dependency-version: 0.30.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.TestKit\n  dependency-version: 0.30.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.Etl.TestKit.Xunit\n  dependency-version: 0.30.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-26T11:56:32-05:00",
          "tree_id": "6957064a2efb1b7f1db7698ab82e93bf1a5f632f",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/1bf65da04221f693b3ac777aefa29f1b51245895"
        },
        "date": 1798304484421,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 1948185.8912760417,
            "unit": "ns",
            "range": "± 9766.909202506391"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 1813940.23828125,
            "unit": "ns",
            "range": "± 10067.429997147776"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 170812.86971028647,
            "unit": "ns",
            "range": "± 847.6958848149416"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 238925.97859700522,
            "unit": "ns",
            "range": "± 2416.4562884248894"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 190691.97924804688,
            "unit": "ns",
            "range": "± 2306.042784030925"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 264701.0126953125,
            "unit": "ns",
            "range": "± 5623.738971198876"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 1701502.3216145833,
            "unit": "ns",
            "range": "± 41647.726882879535"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 1884342.998046875,
            "unit": "ns",
            "range": "± 17290.810610141954"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 1915166.9192708333,
            "unit": "ns",
            "range": "± 30689.258896609546"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 1810532.9453125,
            "unit": "ns",
            "range": "± 24905.42640815134"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 18698003.177083332,
            "unit": "ns",
            "range": "± 409191.4630362269"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 17667069.666666668,
            "unit": "ns",
            "range": "± 405932.0426900745"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 19863308.479166668,
            "unit": "ns",
            "range": "± 189032.22363550696"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 18438007.104166668,
            "unit": "ns",
            "range": "± 155703.03482536695"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 142924.07108561197,
            "unit": "ns",
            "range": "± 1826.3171477181866"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 227882.2706705729,
            "unit": "ns",
            "range": "± 3028.8649103948437"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 279328.71110026044,
            "unit": "ns",
            "range": "± 8945.5938939349"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 305587.88264973956,
            "unit": "ns",
            "range": "± 6994.832099999713"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2202094.9505208335,
            "unit": "ns",
            "range": "± 72749.90918022903"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 1699408.8326822917,
            "unit": "ns",
            "range": "± 40257.2830069496"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2575149.5520833335,
            "unit": "ns",
            "range": "± 65431.79578563753"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 1931710.6432291667,
            "unit": "ns",
            "range": "± 72191.4341099227"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 17577428.78125,
            "unit": "ns",
            "range": "± 1273429.4939105061"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 16869663.75,
            "unit": "ns",
            "range": "± 495434.10755472607"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 22798476.791666668,
            "unit": "ns",
            "range": "± 582803.4092012887"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 16503893.96875,
            "unit": "ns",
            "range": "± 207168.6659157403"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 256266.26204427084,
            "unit": "ns",
            "range": "± 4125.358857887243"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 265972.02392578125,
            "unit": "ns",
            "range": "± 7820.058413593017"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 452515.88525390625,
            "unit": "ns",
            "range": "± 11253.728020182154"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 1908979.6555989583,
            "unit": "ns",
            "range": "± 25993.859854567763"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 18173548.885416668,
            "unit": "ns",
            "range": "± 618423.2391570109"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 167796409.44444445,
            "unit": "ns",
            "range": "± 2244416.999058986"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "distinct": true,
          "id": "473193d8a013a2121f75be58326d92f2b80766d8",
          "message": "release: v0.16.0\n\nMINOR bump from 0.15.0: the package is 0.x, so its breaking changes\n(skip columns written between delimiters #889, sign-first zero padding\nand pad removal on read #890, new members on the public builder\ninterfaces #895) take a minor version.\n\n- Version 0.16.0; AssemblyVersion stays 1.0.0.0, the baseline stays 0.15.0\n  until 0.16.0 is on the NuGet CDN.\n- CHANGELOG [0.16.0] assembled from the 18 changelog/unreleased fragments\n  by scripts/changelog.ps1.\n- PublicAPI: the 5 new builder members move to PublicAPI.Shipped.txt; the\n  two *REMOVED* CreateProgressTimer entries (#866) are dropped.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-26T20:53:05-05:00",
          "tree_id": "d55d3611a1d205da7cea4a1a737c418409dafdb0",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/473193d8a013a2121f75be58326d92f2b80766d8"
        },
        "date": 1798336938176,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 3461451.5481770835,
            "unit": "ns",
            "range": "± 2805.816280863416"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3140914.15625,
            "unit": "ns",
            "range": "± 15151.688093759592"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 280373.99430338544,
            "unit": "ns",
            "range": "± 2283.3639542665633"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 383318.20703125,
            "unit": "ns",
            "range": "± 4853.626072694737"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 299272.5397135417,
            "unit": "ns",
            "range": "± 772.7064062976609"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 376812.2861328125,
            "unit": "ns",
            "range": "± 14240.694556411085"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 2790782.05859375,
            "unit": "ns",
            "range": "± 20377.66471349111"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2917275.66015625,
            "unit": "ns",
            "range": "± 8854.662846090481"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 2937490.70703125,
            "unit": "ns",
            "range": "± 3378.0354850016447"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3045914.8268229165,
            "unit": "ns",
            "range": "± 24681.64497812571"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 27740279.916666668,
            "unit": "ns",
            "range": "± 32333.1153039138"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 28369801.739583332,
            "unit": "ns",
            "range": "± 97659.41168842574"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 29715644.03125,
            "unit": "ns",
            "range": "± 23902.976284447985"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 29006689.020833332,
            "unit": "ns",
            "range": "± 211390.7639710819"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 236930.2254231771,
            "unit": "ns",
            "range": "± 1011.3937505209367"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 330500.0638020833,
            "unit": "ns",
            "range": "± 2306.7065624111387"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 554176.4446614584,
            "unit": "ns",
            "range": "± 5652.627988719349"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 434489.2223307292,
            "unit": "ns",
            "range": "± 2032.9296532784986"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3376599.4921875,
            "unit": "ns",
            "range": "± 17957.873029294195"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 2949242.8893229165,
            "unit": "ns",
            "range": "± 59601.03801133961"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 4895061.244791667,
            "unit": "ns",
            "range": "± 184337.006087149"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3181284.0768229165,
            "unit": "ns",
            "range": "± 19985.41717562309"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 29547130.875,
            "unit": "ns",
            "range": "± 394935.1956859851"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 29460361.697916668,
            "unit": "ns",
            "range": "± 69169.13357302872"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 68601749.5,
            "unit": "ns",
            "range": "± 6436746.664463112"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 26735744.885416668,
            "unit": "ns",
            "range": "± 452459.5289821558"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 392890.94873046875,
            "unit": "ns",
            "range": "± 8521.620615086522"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 408800.04768880206,
            "unit": "ns",
            "range": "± 4794.359372774338"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 854109.0074869791,
            "unit": "ns",
            "range": "± 886.0303351988955"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 3224241.2421875,
            "unit": "ns",
            "range": "± 14446.367572399662"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 30808256.208333332,
            "unit": "ns",
            "range": "± 298218.2889721518"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 301236647,
            "unit": "ns",
            "range": "± 785442.0082679561"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "distinct": true,
          "id": "05ab88aa192d2252274da57bcbd21868792627fe",
          "message": "ci: v0.16.0 configuration from develop\n\nThe protected half of the v0.16.0 release (the Protected Files Guard fails a\nPR that mixes protected and other files):\n\n- .editorconfig: trim/AOT/single-file analyzers at warning (ADR 0005, #871)\n- src/Wolfgang.Etl.FixedWidth/.editorconfig: removal-wave comments point at\n  their issues instead of the passed 2026-12-15 date (#870)\n- pr.yaml: the changelog check and protected-files skip for Dependabot only\n  when every commit is Dependabot's (#888); InspectCode SARIF upload on the\n  analysed commit (#909)\n- protected-files.yaml: nested Directory.Build files and gate inputs are\n  protected (#887); the Dependabot exemption needs every commit to be\n  Dependabot's (#888)\n- release.yaml: tag-push, draft-then-publish release flow (#898); docs deploy\n  only after the NuGet push succeeds (#877)\n- workflow-security.yaml removed, superseded by actions-audit.yaml (#878)\n\nMerge after the v0.16.0 release PR.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-26T22:04:58-05:00",
          "tree_id": "ba5d0c032fea4d1b0880ae87ae511acbf8c23875",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/05ab88aa192d2252274da57bcbd21868792627fe"
        },
        "date": 1798341766361,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4583839.359375,
            "unit": "ns",
            "range": "± 21981.006211816675"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3664552.2734375,
            "unit": "ns",
            "range": "± 40097.41927259624"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 386308.35563151044,
            "unit": "ns",
            "range": "± 633.9729880936868"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 482139.3704427083,
            "unit": "ns",
            "range": "± 3760.1667741201536"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 417883.48551432294,
            "unit": "ns",
            "range": "± 1656.2003685696147"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 528124.5133463541,
            "unit": "ns",
            "range": "± 1897.7458981794741"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3780819.3515625,
            "unit": "ns",
            "range": "± 14985.012756173193"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 4096115.4479166665,
            "unit": "ns",
            "range": "± 53946.07014534106"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 4007802.7682291665,
            "unit": "ns",
            "range": "± 14569.1187084699"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3932685.5885416665,
            "unit": "ns",
            "range": "± 37409.86244415498"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 38006339.26190476,
            "unit": "ns",
            "range": "± 142040.02165839227"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 38859107.538461536,
            "unit": "ns",
            "range": "± 519374.3035135821"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 41742843.64102564,
            "unit": "ns",
            "range": "± 200766.89826410104"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 41068757.538461536,
            "unit": "ns",
            "range": "± 319072.6342334041"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 289842.64078776044,
            "unit": "ns",
            "range": "± 2202.955250829298"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 422811.24690755206,
            "unit": "ns",
            "range": "± 1338.652252828936"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 612794.9733072916,
            "unit": "ns",
            "range": "± 8379.34099062142"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 555548.9469401041,
            "unit": "ns",
            "range": "± 2677.6278216628784"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 3958373.65625,
            "unit": "ns",
            "range": "± 37257.317808241954"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3441705.8151041665,
            "unit": "ns",
            "range": "± 31757.15458637402"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 4913042.497395833,
            "unit": "ns",
            "range": "± 44311.13010864436"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3836909.59375,
            "unit": "ns",
            "range": "± 123217.23953865806"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 33657795.42222222,
            "unit": "ns",
            "range": "± 530919.6302191316"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 34044332.13333333,
            "unit": "ns",
            "range": "± 346745.90045790153"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 50871520.77777778,
            "unit": "ns",
            "range": "± 1780269.9560853166"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 32529500.333333332,
            "unit": "ns",
            "range": "± 263827.6131333479"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 502693.4892578125,
            "unit": "ns",
            "range": "± 6487.123717331679"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 508781.2932942708,
            "unit": "ns",
            "range": "± 5325.953729799391"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 954166.7154947916,
            "unit": "ns",
            "range": "± 13364.94068305361"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4487990.682291667,
            "unit": "ns",
            "range": "± 44060.518529098816"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 39199660.07692308,
            "unit": "ns",
            "range": "± 443561.40292038966"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 403204040.3333333,
            "unit": "ns",
            "range": "± 1925548.4441333418"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "distinct": true,
          "id": "0972efb266c81a3f54e362a93109560eb5f79f8e",
          "message": "chore(pack): advance PackageValidation baseline to 0.16.0\n\n0.16.0 is published and on the NuGet flatcontainer index. The 45 CP0006 suppressions covered the builder-interface members 0.16.0 added and only applied against the 0.15.0 baseline; against 0.16.0 they are unnecessary, which pack reports as errors, so CompatibilitySuppressions.xml is removed.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-27T18:57:46-05:00",
          "tree_id": "7645bdcff2bd112189f6b077e159d5fd5e644080",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/0972efb266c81a3f54e362a93109560eb5f79f8e"
        },
        "date": 1798416141596,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 1886122.1432291667,
            "unit": "ns",
            "range": "± 21517.907705251902"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 2008029.3938802083,
            "unit": "ns",
            "range": "± 314477.0037772592"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 168056.37524414062,
            "unit": "ns",
            "range": "± 74.56135388770103"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 239495.66731770834,
            "unit": "ns",
            "range": "± 2111.109639024791"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 185440.5665690104,
            "unit": "ns",
            "range": "± 656.3688502746605"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 250709.64168294272,
            "unit": "ns",
            "range": "± 3146.2911908289498"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 1739355.6790364583,
            "unit": "ns",
            "range": "± 18345.748251080066"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 1951024.1243489583,
            "unit": "ns",
            "range": "± 75019.43585570034"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 1985381.7434895833,
            "unit": "ns",
            "range": "± 58754.72692092237"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 1787592.203125,
            "unit": "ns",
            "range": "± 97815.89518750396"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 16678516.9375,
            "unit": "ns",
            "range": "± 102122.36941225007"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 16023459.6875,
            "unit": "ns",
            "range": "± 58690.01900600139"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 17977033.333333332,
            "unit": "ns",
            "range": "± 133398.76573318453"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 16406473.364583334,
            "unit": "ns",
            "range": "± 229421.5392363381"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 136091.1837565104,
            "unit": "ns",
            "range": "± 1162.1186988515599"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 227515.5027669271,
            "unit": "ns",
            "range": "± 1046.2751427281146"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 253299.3956705729,
            "unit": "ns",
            "range": "± 642.5090236097569"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 299332.28336588544,
            "unit": "ns",
            "range": "± 2252.759081765923"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 2095488.75,
            "unit": "ns",
            "range": "± 3811.653473985996"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 1754257.3450520833,
            "unit": "ns",
            "range": "± 80871.17541418312"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 2280015.0390625,
            "unit": "ns",
            "range": "± 31737.676501466376"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 2087547.8372395833,
            "unit": "ns",
            "range": "± 162398.73393107802"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 18137524.364583332,
            "unit": "ns",
            "range": "± 114903.389840837"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 17537952.333333332,
            "unit": "ns",
            "range": "± 264831.79608255293"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 25270906.364583332,
            "unit": "ns",
            "range": "± 68165.84179079854"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 17617994.09375,
            "unit": "ns",
            "range": "± 285201.4935822512"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 257419.62434895834,
            "unit": "ns",
            "range": "± 2338.42532407556"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 259123.1339518229,
            "unit": "ns",
            "range": "± 5956.879773163483"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 512235.3342285156,
            "unit": "ns",
            "range": "± 2037.5427520036362"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 2445217.65625,
            "unit": "ns",
            "range": "± 2502.093074113327"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 17856835.34375,
            "unit": "ns",
            "range": "± 131869.51893714804"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 171956153.44444442,
            "unit": "ns",
            "range": "± 2674624.8700999506"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "distinct": true,
          "id": "ff607b2f572e305f1c7db1eb290f653a2a57f97d",
          "message": "test: hold the binary streaming context tests' first await on a gate\n\nThe synchronization-context tests used Task.Delay(1) to make the test\ndouble's first await pending. If the delay finished before the code\nunder test reached its await, the await completed synchronously and the\ntest saw zero posts even without ConfigureAwait(false). The doubles now\nwait on a gate that CountPostsAsync opens only after action() returns\nand the caller's context is restored, as PostsWhileRunningAsync does.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T20:23:25-05:00",
          "tree_id": "1bda14a79dba0f4dfb24d623d3c08f168547750e",
          "url": "https://github.com/Chris-Wolfgang/ETL-FixedWidth/commit/ff607b2f572e305f1c7db1eb290f653a2a57f97d"
        },
        "date": 1798766917557,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Extract_Memory(RecordCount: 10000)",
            "value": 4711583.984375,
            "unit": "ns",
            "range": "± 11431.772650364705"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.DateTimeBenchmarks.Load_Memory(RecordCount: 10000)",
            "value": 3566210.14453125,
            "unit": "ns",
            "range": "± 12030.198245614924"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 1000)",
            "value": 391159.8564453125,
            "unit": "ns",
            "range": "± 2366.0683393280633"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 485718.4680989583,
            "unit": "ns",
            "range": "± 3628.6149775077233"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 1000)",
            "value": 408988.8805338542,
            "unit": "ns",
            "range": "± 952.9930028891615"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 510633.0582682292,
            "unit": "ns",
            "range": "± 4756.909948816033"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 10000)",
            "value": 3864428.3580729165,
            "unit": "ns",
            "range": "± 17940.176955192335"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3981258.1067708335,
            "unit": "ns",
            "range": "± 33660.094798329665"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 10000)",
            "value": 4131091.1223958335,
            "unit": "ns",
            "range": "± 14302.343593240745"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 4000306.4322916665,
            "unit": "ns",
            "range": "± 23521.795696831636"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_TextReader(RecordCount: 100000)",
            "value": 39432481.333333336,
            "unit": "ns",
            "range": "± 53915.58762345891"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 38217267.47619048,
            "unit": "ns",
            "range": "± 339434.7985246096"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_TextReader_1KB(RecordCount: 100000)",
            "value": 40302726.41025641,
            "unit": "ns",
            "range": "± 216768.89205936925"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.ExtractorBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 39644228.94871795,
            "unit": "ns",
            "range": "± 28251.267952624672"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 1000)",
            "value": 294387.43440755206,
            "unit": "ns",
            "range": "± 918.8553115026451"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 1000)",
            "value": 426801.43570963544,
            "unit": "ns",
            "range": "± 2594.382781746535"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 1000)",
            "value": 602449.7138671875,
            "unit": "ns",
            "range": "± 5648.636422810581"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 1000)",
            "value": 582205.3756510416,
            "unit": "ns",
            "range": "± 1635.6931778972469"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 10000)",
            "value": 4130074.9739583335,
            "unit": "ns",
            "range": "± 4064.5903007420757"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 10000)",
            "value": 3481545.0963541665,
            "unit": "ns",
            "range": "± 8844.786437147535"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 10000)",
            "value": 4946724.356770833,
            "unit": "ns",
            "range": "± 52906.56919215097"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 10000)",
            "value": 3860447.0677083335,
            "unit": "ns",
            "range": "± 130314.6380578018"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_TextWriter(RecordCount: 100000)",
            "value": 33356128.111111116,
            "unit": "ns",
            "range": "± 99206.74222106593"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.Memory_Stream(RecordCount: 100000)",
            "value": 32616662,
            "unit": "ns",
            "range": "± 1140110.0536927837"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_TextWriter_1KB(RecordCount: 100000)",
            "value": 47774904.57575757,
            "unit": "ns",
            "range": "± 253211.3593091452"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.LoaderBenchmarks.File_Stream_64KB(RecordCount: 100000)",
            "value": 33153275.733333334,
            "unit": "ns",
            "range": "± 192469.52008651482"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 0)",
            "value": 503037.326171875,
            "unit": "ns",
            "range": "± 9783.546669423415"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1)",
            "value": 506262.4313151042,
            "unit": "ns",
            "range": "± 7336.41134616933"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000)",
            "value": 956901.7991536459,
            "unit": "ns",
            "range": "± 15731.716635911322"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 10000)",
            "value": 4388240.419270833,
            "unit": "ns",
            "range": "± 6683.827281979636"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 100000)",
            "value": 41472847.333333336,
            "unit": "ns",
            "range": "± 269882.0249960052"
          },
          {
            "name": "Wolfgang.Etl.FixedWidth.Benchmarks.PeakMemoryBenchmarks.Extract_PeakMemory(RecordCount: 1000000)",
            "value": 394128036.6666667,
            "unit": "ns",
            "range": "± 1507883.546340477"
          }
        ]
      }
    ]
  }
}