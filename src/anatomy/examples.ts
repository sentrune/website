type Finding = [name: string, signal: string, detail: string];
export type Example = {
  host: string;
  time: string;
  intro: string;
  readings: [
    source: string,
    target: string,
    value: string,
    observation: string,
  ][];
  turns: [question: string, answer: string, reading: number][];
  guidance: string;
  label: string;
  checks: [string, string];
  summary: string;
  findings: [Finding, Finding, Finding, Finding, Finding, Finding];
};

export const examples: Example[] = [
  {
    label: "API offline",
    host: "web-01",
    time: "12:42",
    intro: "The Orders API stopped responding. Where did the request fail?",
    readings: [
      [
        "Edge",
        "web-01",
        "Connected",
        "Edge reported from web-01 during the failed HTTP check. The host was still reachable.",
      ],
      [
        "Operations AI",
        "orders.service",
        "Inactive",
        "The systemd unit was inactive at the time of the check. Its state alone gives no exit reason.",
      ],
      [
        "Network AI",
        "TCP 8080",
        "No listener",
        "The local port check found no listener on 8080. The request never reached the application.",
      ],
      [
        "HTTP check",
        "GET /health",
        "Refused",
        "The connection to 127.0.0.1:8080 failed before the API could return an HTTP status.",
      ],
    ],
    turns: [
      [
        "Is the host down?",
        "Edge is still reporting from web-01. The host is reachable. The Orders service is inactive, leaving nothing to accept requests on port 8080.",
        0,
      ],
      [
        "Why did it stop?",
        "The inactive unit explains the refused connection. It doesn’t tell us why the process stopped. I’d check the service journal around 12:42 UTC for an exit reason.",
        1,
      ],
      [
        "What would you change?",
        "I’d propose restarting only orders.service on web-01. Requests may fail during startup. After approval and execution, I’d check the service, port and HTTP response again.",
        2,
      ],
    ],
    guidance: "Proposed restart · Requires two approvals",

    summary:
      "A refused connection could mean a stopped service or a port problem. Operations checks the unit while Network tests the listener.",
    checks: ["systemd", "TCP 8080"],
    findings: [
      [
        "Orders API",
        "web-01 · Linux",
        "The host responds, but GET /health fails with a refused connection. Sentrune asks Operations and Network to investigate together.",
      ],
      [
        "Operations AI",
        "Service inactive",
        "Edge checks orders.service on web-01. The systemd unit is inactive even though the host is reachable.",
      ],
      [
        "Network AI",
        "No listener",
        "Nothing is listening on TCP port 8080. That matches the refused connection on the Orders API health check.",
      ],
      [
        "AI investigator",
        "Findings agree",
        "The request stopped at port 8080. Nothing was listening there because orders.service was inactive. The host itself kept reporting.",
      ],
      [
        "AI critic",
        "Cause unknown",
        "The evidence explains why the API is unreachable. It doesn’t establish why orders.service stopped.",
      ],
      [
        "Human review",
        "Restart proposed",
        "Restart only orders.service on web-01. The AI reviewer flags a brief interruption during startup. Your team decides whether to proceed.",
      ],
    ],
  },
  {
    label: "Slow responses",
    host: "web-01",
    time: "14:17",
    intro: "The catalog is slow, but requests still succeed. What changed?",
    readings: [
      [
        "Compute AI",
        "Host CPU",
        "96%",
        "The CPU sample covers the whole host. A per-process reading would help isolate the load.",
      ],
      [
        "SRE AI",
        "GET /ready",
        "1.8 s",
        "The local readiness check took 1,800 ms, up from 84 ms earlier in the same example.",
      ],
      [
        "HTTP check",
        "Catalog API",
        "200 OK",
        "The Catalog API completed the request successfully even though its response took longer.",
      ],
    ],
    turns: [
      [
        "Is the API down?",
        "It’s responding. The readiness check returned HTTP 200, but it took 1.8 seconds. Earlier it took 84 milliseconds.",
        2,
      ],
      [
        "Is CPU the cause?",
        "CPU use rose at the same time as latency. That’s a clue, but the reading includes every process on web-01. It can’t tell us which one consumed the CPU.",
        0,
      ],
      [
        "Should we restart it?",
        "I’d leave the service running. Compare CPU use by process during the slowdown before disrupting a working API.",
        1,
      ],
    ],
    guidance: "Next check · Compare CPU by process",

    summary:
      "Requests still succeed. Compute checks host capacity while SRE compares response times to see when the slowdown began.",
    checks: ["CPU usage", "HTTP latency"],
    findings: [
      [
        "Catalog API",
        "web-01 · Linux",
        "GET /ready still returns HTTP 200, but responses are slowing down. Sentrune brings in Compute and SRE to compare the timing.",
      ],
      [
        "Compute AI",
        "CPU at 96%",
        "The host has very little CPU capacity left. This reading covers the whole host, including processes outside the Catalog API.",
      ],
      [
        "SRE AI",
        "84 ms → 1.8 s",
        "The HTTP check has slowed from 84 milliseconds to 1.8 seconds over the same period as the rise in CPU use.",
      ],
      [
        "AI investigator",
        "Timing matches",
        "The API slowed as CPU use climbed. Resource contention could explain the delay, even with the service still responding.",
      ],
      [
        "AI critic",
        "Cause unproven",
        "The timing is suggestive. Host CPU readings alone can’t establish which process is responsible for the slowdown.",
      ],
      [
        "Next check",
        "Process CPU",
        "Check which processes were consuming CPU during the slowdown. There’s no evidence yet to justify restarting the API.",
      ],
    ],
  },
  {
    label: "Disk full",
    host: "web-01",
    time: "16:09",
    intro:
      "The mail worker is running, but writes are failing. What’s blocking it?",
    readings: [
      [
        "Disk AI",
        "/var used",
        "100%",
        "The filesystem mounted at /var had no space left for new data.",
      ],
      [
        "Operations AI",
        "mailer.service",
        "Write failed",
        "The service journal reported “No space left on device” during a write under /var.",
      ],
      [
        "Disk AI",
        "Free inodes",
        "Available",
        "Free inodes remained on /var. The filesystem ran out of storage space before it ran out of file entries.",
      ],
    ],
    turns: [
      [
        "Why are writes failing?",
        "The mail worker writes under /var. Its journal reports “No space left on device” and the filesystem has no free space. The process is still running.",
        1,
      ],
      [
        "Could it be an inode limit?",
        "There are free inodes, so the disk can still track new files. The constraint here is space for their contents.",
        2,
      ],
      [
        "What can we remove?",
        "I can’t identify safe deletions from these checks. Review directory sizes and your retention policy first. Restarting the worker would leave /var full.",
        0,
      ],
    ],
    guidance: "Next check · Review directory sizes",

    summary:
      "A running worker can still fail to write. Disk checks capacity and inodes while Operations looks for the failing path in the journal.",
    checks: ["Filesystem", "Service log"],
    findings: [
      [
        "Mail worker",
        "web-01 · Linux",
        "The mail worker reports write failures. Sentrune asks Disk and Operations to compare filesystem capacity with the service log.",
      ],
      [
        "Disk AI",
        "/var at 100%",
        "The filesystem mounted at /var has no space left. The check also shows that free inodes remain available.",
      ],
      [
        "Operations AI",
        "Write failed",
        "The service is active, but its log reports a write failure under /var with the message “No space left on device”.",
      ],
      [
        "AI investigator",
        "Path matches",
        "The failed writes target the full filesystem. Restarting the service would leave the storage problem in place.",
      ],
      [
        "AI critic",
        "Files unknown",
        "The evidence shows where space ran out. It doesn’t identify which files your team can safely remove.",
      ],
      [
        "Next check",
        "Directory sizes",
        "Review which directories filled /var and confirm your retention requirements before considering a cleanup. No deletion is proposed.",
      ],
    ],
  },
];
