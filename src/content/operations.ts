/* Synthetic continuous-operations, multi-stack service discovery and
   interactive AI engineer samples grounded in Sentrune Console schemas
   (/setup, /devices, /apps, /monitor?tab=missions, /home, /chat/:id,
   /alerts/incidents/:id). No live customer telemetry is represented. */

export type WorkloadMonitorRow = {
  id: string;
  service: string;
  profile: string;
  host: string;
  manager: "systemd" | "pm2" | "standalone";
  port: string;
  check: string;
  stateLabel: string;
  tone: "ok" | "info" | "warn" | "crit";
};

export const fleetSummary = {
  workspace: "prod-eu-west",
  edgesOnline: "3 / 3 online",
  transport: "outbound TLS · Frontier",
  profiles: "9 app profiles supported",
  cadence: "30s service monitor interval",
} as const;

export const workloadMonitors: readonly WorkloadMonitorRow[] = [
  {
    id: "pg",
    service: "postgresql@16-main.service",
    profile: "postgresql",
    host: "pg-edge-01",
    manager: "systemd",
    port: ":5432",
    check: "systemd active · TCP :5432",
    stateLabel: "Healthy",
    tone: "ok",
  },
  {
    id: "node",
    service: "checkout-api",
    profile: "nodejs",
    host: "app-edge-02",
    manager: "pm2",
    port: ":3000",
    check: "HTTP /healthz 200 · 19 ms",
    stateLabel: "Healthy",
    tone: "ok",
  },
  {
    id: "redis",
    service: "redis-server.service",
    profile: "redis",
    host: "cache-edge-01",
    manager: "systemd",
    port: ":6379",
    check: "app_log · 18 timeout bursts (deduped)",
    stateLabel: "Error burst",
    tone: "info",
  },
  {
    id: "nginx",
    service: "nginx.service",
    profile: "nginx",
    host: "web-edge-03",
    manager: "systemd",
    port: ":443",
    check: "HTTP /healthz failed · 3/3 probes",
    stateLabel: "Incident #2481",
    tone: "crit",
  },
] as const;

export const enrollmentPipeline = [
  {
    step: "01",
    title: "Issue single-use token",
    detail: "Workspace Admin creates an Edge record in /setup. The token expires shortly and is stored only as a hash.",
    spec: "single-use · hashed · org_admin",
  },
  {
    step: "02",
    title: "Dial outbound via Frontier",
    detail: "Install sentrune-edge on Linux (systemd or OpenRC). Edge dials outbound HTTPS and Frontier TLS with zero inbound ports.",
    spec: "outbound TLS · no inbound ports",
  },
  {
    step: "03",
    title: "Discover running workloads",
    detail: "Read-only host discovery inventories systemd, pm2 and standalone listeners plus journald and file log streams.",
    spec: "systemd · ports · logs",
  },
  {
    step: "04",
    title: "Monitor & fingerprint errors",
    detail: "Scheduled service monitors poll unit and HTTP health while log collectors extract and deduplicate error templates.",
    spec: "30s checks · burst dedup",
  },
] as const;

export const supportedAppProfiles = [
  "nginx",
  "apache",
  "postgresql",
  "redis",
  "nodejs",
  "python",
  "golang",
  "java",
  "generic",
] as const;

export const interactiveEngineerSample = {
  sessionId: "ch-884",
  route: "/home → /chat/ch-884",
  workspace: "prod-eu-west",
  coordinator: "Coordinator (default)",
  prompt:
    "Check pg-edge-01 connection pressure and why cache-edge-01 logged client timeout bursts before we roll out checkout-api.",
  tools: [
    {
      name: "query_devices + get_host_load",
      scope: "read-only · pg-edge-01, cache-edge-01",
      result: "pg-edge-01 online (load 1.42, 64% mem); cache-edge-01 online (load 0.58)",
    },
    {
      name: "analyze_database_status + app_log",
      scope: "read-only · bounded probes",
      result: "postgresql@16-main active (41/200 conns); redis-server logged 18 idle-client resets in 60s",
    },
  ],
  reply:
    "pg-edge-01 is healthy with headroom (41 of 200 connections used). The timeout burst is isolated to redis-server on cache-edge-01 from idle client drops; checkout-api on app-edge-02 remains 200 OK.",
  note: "Interactive Q&A uses read-only coordinator and specialist tools. No host action can run from chat without a governed proposal and two-person approval.",
} as const;

export const incidentGroupThreadSample = {
  incidentId: "INC-2494",
  service: "redis-server.service",
  host: "cache-edge-01",
  title: "Burst client-timeout warnings after idle pool shrink",
  members: ["You (Workspace Admin)", "Coordinator", "Ops specialist"],
  phases: [
    { label: "Detected", status: "done" },
    { label: "Correlated", status: "done" },
    { label: "Investigated", status: "active" },
    { label: "Approved", status: "todo" },
    { label: "Verified", status: "todo" },
  ],
  stream: [
    {
      kind: "event" as const,
      at: "15:08:11Z",
      text: "Log collector grouped 18 matching error templates into INC-2494 (app_error)",
    },
    {
      kind: "message" as const,
      author: "Coordinator",
      role: "default · read-only",
      at: "15:08:29Z",
      text: "Fingerprint matches client-output-buffer disconnect on :6379. Dispatched @specialist-ops for systemd and memory-limit inspection; pg-edge-01 unaffected.",
    },
    {
      kind: "message" as const,
      author: "On-call responder",
      role: "Workspace Admin",
      at: "15:09:04Z",
      text: "Did redis-server hit maxmemory or restart, or is this just app-edge-02 dropping idle sockets?",
    },
    {
      kind: "message" as const,
      author: "Ops specialist",
      role: "specialist-ops · read-only",
      at: "15:09:16Z",
      text: "Observed via systemd_status & journald_logs: Uptime continuous (0 restarts), used memory 1.1G / 4.0G. Connections dropped cleanly from app-edge-02 PID 4412; no host restart warranted.",
    },
  ],
} as const;
