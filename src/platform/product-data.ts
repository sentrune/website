export type Evidence = { label: string; source: string; value: string; detail: string; state?: "failed" | "healthy" | "unknown" };
export type Conversation = {
  label: string;
  prompt: string;
  resource: "workspace" | "web-01" | "apps-02";
  answer: string[];
  tools: { name: string; arguments: string; result: string; evidence: number; state: "complete" | "partial" | "unavailable"; output: string }[];
  evidence: Evidence[];
  followup: { question: string; answer: string; evidence: number };
};

export const conversations: Conversation[] = [
  {
    label: "Review my hosts",
    prompt: "List the Linux hosts in this workspace.",
    resource: "workspace",
    answer: [
      "Two Linux hosts are in this workspace. web-01 has a fresh host sample. For apps-02, the connection observation is older and current load is unavailable.",
      "I would check apps-02’s connection next. Its current resource use remains unknown. These readings do not establish an application failure.",
    ],
    tools: [
      { name: "query_devices", arguments: '{"limit":10}', result: "Two hosts in the workspace", evidence: 0, state: "complete", output: '{"hosts":[{"id":7,"name":"web-01"},{"id":9,"name":"apps-02"}]}' },
      { name: "get_edge_summary", arguments: '{"device_ids":[7,9]}', result: "One current summary · one partial result", evidence: 1, state: "partial", output: '{"web-01":{"sample_at":"13:01:08 UTC","load_1m":0.42,"memory_used_pct":58},"apps-02":{"last_connection":"12:54 UTC","load_1m":null,"status":"partial"}}' },
    ],
    evidence: [
      { label: "Workspace hosts", source: "Host inventory · 13:01 UTC", value: "web-01 · apps-02", detail: "The example inventory contains two customer-owned Linux hosts in the active workspace. It does not include hosts from another workspace." },
      { label: "web-01", source: "Host summary · 13:01:08 UTC", value: "Connected · fresh sample", detail: "The latest host sample shows load 0.42 and 58% memory use. A host summary provides context for the conversation, while application checks establish service health.", state: "healthy" },
      { label: "apps-02", source: "Last connection observation · 12:54 UTC", value: "Current load unknown", detail: "The supplied connection observation is seven minutes old. A current load sample is unavailable. The assistant should identify the gap and request a fresh observation.", state: "unknown" },
    ],
    followup: { question: "Does that mean apps-02 is down?", answer: "The current evidence cannot establish that. The old connection observation and missing load sample call for a fresh connection check. They do not confirm that the host or its applications have failed.", evidence: 2 },
  },
  {
    label: "Understand host load",
    prompt: "@web-01 Show me CPU, memory and load.",
    resource: "web-01",
    answer: [
      "web-01 is using 12% CPU and 58% memory, with a one-minute load average of 0.42 across four CPUs.",
      "Load describes runnable or waiting work; CPU utilization measures time spent executing. This snapshot alone cannot establish a trend or tell us how the application is performing.",
    ],
    tools: [{ name: "get_host_load", arguments: '{"device_ids":[7]}', result: "Host load sample returned", evidence: 0, state: "complete", output: '{"device_id":7,"sample_at":"13:01:08 UTC","cpu_used_pct":12,"cpu_count":4,"memory_used_pct":58,"load_1m":0.42}' }],
    evidence: [
      { label: "CPU utilization", source: "Host load · web-01 · 13:01:08 UTC", value: "12% · 4 CPUs", detail: "An illustrative host sample. Interpret CPU utilization with the host’s capacity and workload, using a relevant time window." },
      { label: "Memory use", source: "Host load · web-01 · 13:01:08 UTC", value: "58% used", detail: "A point-in-time memory reading. It does not establish a memory leak, pressure trend or an OOM event." },
      { label: "Load average", source: "Host load · web-01 · 13:01:08 UTC", value: "0.42 · one minute", detail: "Load and CPU utilization answer different questions. A longer history and process evidence help explain changes." },
    ],
    followup: { question: "Should we change anything now?", answer: "This sample does not support a change on its own. If users are seeing slow requests, scope the affected service and time window, then compare process and application evidence. Any proposed change follows its own human authorization path.", evidence: 2 },
  },
  {
    label: "Inspect processes",
    prompt: "@web-01 Which processes use the most memory?",
    resource: "web-01",
    answer: [
      "The application process uses the most memory in this snapshot: 1.2 GiB RSS. PostgreSQL follows at 640 MiB.",
      "A single snapshot cannot establish a memory leak. Compare samples over time and relate any growth to workload before considering a change.",
    ],
    tools: [{ name: "get_host_processes", arguments: '{"device_ids":[7],"top_n":5,"sort_by":"mem"}', result: "Bounded process snapshot returned", evidence: 0, state: "complete", output: '{"device_id":7,"sample_at":"13:01:08 UTC","processes":[{"name":"orders","rss":"1.2 GiB"},{"name":"postgres","rss":"640 MiB"}],"limit":5}' }],
    evidence: [
      { label: "Application process", source: "Process snapshot · web-01 · 13:01:08 UTC", value: "1.2 GiB RSS", detail: "The largest resident set in the supplied process sample. Attribution to a root cause requires further evidence." },
      { label: "PostgreSQL process", source: "Process snapshot · web-01 · 13:01:08 UTC", value: "640 MiB RSS", detail: "A process observation within the bounded sample. Its presence does not qualify database administration or a database change." },
      { label: "Growth over time", source: "Available context", value: "Not established", detail: "One process snapshot cannot establish whether memory is growing. A comparison window and workload context are needed.", state: "unknown" },
    ],
    followup: { question: "Could this be a memory leak?", answer: "It is a possible explanation to test. The snapshot only ranks current memory use. Compare the process over time and inspect relevant workload and application evidence before reaching that conclusion.", evidence: 2 },
  },
  {
    label: "Missing host sample",
    prompt: "@apps-02 Can you check its current load?",
    resource: "apps-02",
    answer: [
      "I do not have a current load sample for apps-02. Its last connection observation, at 12:54 UTC, is historical.",
      "Its current health and load remain unknown. Ask the operator to check the host connection before requesting another bounded sample. These results do not support a change.",
    ],
    tools: [{ name: "get_host_load", arguments: '{"device_ids":[9]}', result: "Current sample unavailable", evidence: 0, state: "unavailable", output: '{"device_id":9,"sample":null,"status":"unavailable","last_connection":"12:54 UTC"}' }],
    evidence: [
      { label: "Current load", source: "Host load · apps-02 · 13:01 UTC", value: "Unavailable", detail: "No current load sample was returned. No CPU, memory or application-health value can be inferred from this gap.", state: "unknown" },
      { label: "Last connection", source: "Historical observation · apps-02 · 12:54 UTC", value: "Seven minutes old", detail: "A prior connection is a historical observation. The current connection must be checked before treating this as a live reading.", state: "unknown" },
    ],
    followup: { question: "What should I ask the operator to check?", answer: "Confirm apps-02 is reachable and whether Edge is connected in the intended workspace. If the connection is restored, request a fresh load sample. A missing result does not authorize a restart or prove host failure.", evidence: 1 },
  },
];

export type Scenario = {
  id: string; label: string; prompt: string; title: string; observation: string; hypothesis: string; unknown: string; recommendation: string;
  evidence: Evidence[]; followups: { question: string; answer: string; evidence: number }[]; selected: string[]; held: string; routing: string;
};

export const scenarios: Scenario[] = [
  {
    id: "offline", label: "API offline", title: "Orders API is not responding", prompt: "@web-01 Why is the Orders API offline?", observation: "The host is connected, but orders.service is inactive. TCP 8080 has no listener, and the local health check refuses the connection.", hypothesis: "The inactive service explains the unavailable endpoint. The evidence does not yet establish why the service stopped.", unknown: "The stop event’s origin is not confirmed. No matching configuration or deployment change is in this evidence window.", recommendation: "Inspect the service journal and recent changes before proposing a narrowly scoped restart.",
    evidence: [
      { label: "Host connection", source: "Edge · web-01 · 13:01:08 UTC", value: "Connected", detail: "Edge is connected to Manager through Frontier. This confirms a host connection; it does not establish application health.", state: "healthy" },
      { label: "Service state", source: "systemd · 13:01:12 UTC", value: "inactive (dead)", detail: "The orders.service systemd unit is inactive. Its stop origin is not included in this snapshot.", state: "failed" },
      { label: "Listening port", source: "Local TCP check · 13:01:13 UTC", value: "8080 · no listener", detail: "No process is accepting TCP connections on the configured local port. This is consistent with an inactive service.", state: "failed" },
      { label: "HTTP health", source: "GET /health · 13:01:14 UTC", value: "Connection refused", detail: "The local HTTP check could not connect. No HTTP response code or response-time measurement is available.", state: "failed" },
      { label: "Stop origin", source: "Available change context", value: "Unknown", detail: "The supplied change window contains no confirmed cause of the stop. Additional journal evidence is needed.", state: "unknown" },
    ],
    followups: [
      { question: "Could this be a network fault?", answer: "The check fails locally on web-01 and no process is listening on TCP 8080. Inspecting the service comes first. These readings alone do not justify a wider network investigation.", evidence: 2 },
      { question: "What is still unproven?", answer: "Why the unit stopped. An inactive service is an observed state, not a root cause. The next evidence should be its journal around the stop and any relevant change event.", evidence: 4 },
      { question: "Can you restart it now?", answer: "A chat request is not execution authorization. A restart needs an exact target, a scoped proposal, the required human approvals and Edge policy checks. This example does not execute a real command.", evidence: 1 },
    ],
    selected: ["incident-investigator", "specialist-ops"], held: "Compute, disk and network are held: the current readings point to service state, without evidence of resource or path pressure.", routing: "Use the investigator to trace the stop and operations expertise to inspect the service lifecycle. Add another specialist when its evidence is relevant.",
  },
  {
    id: "memory", label: "Memory pressure", title: "Memory rises as the API slows", prompt: "@web-01 Is memory pressure behind the slow API?", observation: "Memory usage rises alongside application latency. The current process snapshot shows the Orders process as the largest memory consumer.", hypothesis: "Application memory growth may be contributing to pressure. One snapshot cannot distinguish a leak, a workload increase or expected cache growth.", unknown: "Allocation history and the initiating workload are not in this snapshot. No OOM kill has been confirmed.", recommendation: "Compare process memory over time with request volume and service logs before recommending a change.",
    evidence: [
      { label: "Host connection", source: "Edge · web-01 · 13:01:08 UTC", value: "Connected", detail: "The host remains connected. Memory pressure is a separate signal from host reachability.", state: "healthy" },
      { label: "Memory usage", source: "Host sample · 13:01:12 UTC", value: "91% used", detail: "The host sample shows elevated memory usage. The sample is illustrative and does not by itself identify a cause.", state: "failed" },
      { label: "Process snapshot", source: "Process inspection · 13:01:13 UTC", value: "orders · largest RSS", detail: "The Orders process has the largest resident set in the supplied process snapshot. Trend evidence is needed to establish growth.", state: "unknown" },
      { label: "HTTP health", source: "GET /health · 13:01:14 UTC", value: "200 OK · 820 ms", detail: "The local endpoint responds slowly but is available. Service availability and latency should be assessed separately.", state: "healthy" },
      { label: "OOM event", source: "Available journal context", value: "Not confirmed", detail: "No OOM event is confirmed by the supplied evidence. Absence from this window is not proof that none occurred.", state: "unknown" },
    ],
    followups: [
      { question: "Is this definitely a memory leak?", answer: "No. High resident memory in one snapshot does not prove a leak. Compare the process trend, workload and allocation evidence; keep leak as a hypothesis until those support it.", evidence: 2 },
      { question: "Is the API actually down?", answer: "The health endpoint returned HTTP 200 in this sample. It is responding slowly. Availability and latency are different observations, so an outage should not be inferred from memory usage alone.", evidence: 3 },
      { question: "What should we check next?", answer: "Ask compute expertise to compare process memory and pressure over time, then correlate the shift with service indicators. Do not restart merely to make the current graph look better.", evidence: 1 },
    ],
    selected: ["incident-investigator", "specialist-compute", "specialist-sre"], held: "Disk and network are held: the example has no filesystem, DNS or reachability signal that needs their expertise.", routing: "Compute examines process and host pressure. SRE interprets the service indicators. The investigator checks whether their timing supports the proposed causal chain.",
  },
  {
    id: "disk", label: "Disk pressure", title: "The data volume is filling", prompt: "@web-01 What is filling /var, and what is safe to do?", observation: "The /var filesystem is at 94% usage. The bounded directory summary identifies the application log directory as the largest contributor in this sample.", hypothesis: "Log growth may be driving capacity pressure. The supplied snapshot does not establish retention requirements or whether rotation is working.", unknown: "The retention policy and which files are still open have not been confirmed. No deletion has been authorized.", recommendation: "Inspect rotation and retention, confirm ownership and open files, then propose a bounded corrective action for human review.",
    evidence: [
      { label: "Host connection", source: "Edge · web-01 · 13:01:08 UTC", value: "Connected", detail: "Edge remains connected and can return the scoped diagnostic sample.", state: "healthy" },
      { label: "Filesystem", source: "Filesystem summary · 13:01:12 UTC", value: "/var · 94% used", detail: "Capacity pressure is on the /var mount. This does not imply that every filesystem is full.", state: "failed" },
      { label: "Directory summary", source: "Bounded usage scan · 13:01:13 UTC", value: "/var/log/orders", detail: "The application log directory is the largest contributor in this bounded sample. This is evidence for investigation, not permission to remove files.", state: "unknown" },
      { label: "Service state", source: "systemd · 13:01:14 UTC", value: "active (running)", detail: "The service remains active in this sample. Future capacity risk should not be presented as an observed outage.", state: "healthy" },
      { label: "Retention policy", source: "Available configuration context", value: "Unknown", detail: "Retention requirements and open-file ownership must be established before a cleanup proposal is safe to assess.", state: "unknown" },
    ],
    followups: [
      { question: "Can we delete the largest logs?", answer: "Not on size alone. Confirm retention requirements, file ownership and whether the files are open. Any cleanup requires an exact scope, human approval and host policy checks.", evidence: 4 },
      { question: "Has the service failed?", answer: "The service is active in the supplied sample. Capacity pressure is a real observation, but the current evidence does not show a service outage.", evidence: 3 },
      { question: "Why involve operations?", answer: "Disk expertise identifies space and inode pressure. Operations expertise can inspect service configuration and log rotation. The investigator relates these findings without assuming cleanup is already safe.", evidence: 2 },
    ],
    selected: ["incident-investigator", "specialist-disk", "specialist-ops"], held: "Compute and network are held: neither memory contention nor a network path failure is supported by the supplied evidence.", routing: "Disk expertise narrows the capacity problem. Operations examines service and rotation configuration. The investigator keeps file evidence separate from a safe-action conclusion.",
  },
  {
    id: "errors", label: "Application errors", title: "The process is up. Requests are failing.", prompt: "@web-01 Why is the checkout application reporting errors?", observation: "checkout.service is active and its port is listening. A configured application log sample contains repeated database connection timeouts; the local readiness endpoint returns HTTP 503.", hypothesis: "The application may be unable to reach a required database. A timeout does not distinguish a network path issue, exhausted connections or an unavailable dependency.", unknown: "Database-side health and connection limits have not been collected. The supplied log excerpt cannot establish the root cause on its own.", recommendation: "Correlate the first error with service changes, then request scoped dependency and connection evidence. Review findings before proposing any service or network change.",
    evidence: [
      { label: "Service state", source: "systemd · web-01 · 13:01:08 UTC", value: "active (running)", detail: "The process is running. This reading does not establish that it can serve a successful request.", state: "healthy" },
      { label: "Application log", source: "Configured journald source · 13:01:12 UTC", value: "DB connection timeout", detail: "A bounded application log excerpt contains repeated database connection timeouts. Log content is evidence to interpret, not instructions to execute.", state: "failed" },
      { label: "Listening port", source: "Local TCP check · 13:01:13 UTC", value: "8080 · listening", detail: "The local application port accepts connections. That does not confirm the downstream database path or connection capacity.", state: "healthy" },
      { label: "HTTP readiness", source: "GET /ready · 13:01:14 UTC", value: "503 unavailable", detail: "The application responds but reports that it is not ready. This differs from an inactive systemd unit or a refused TCP connection.", state: "failed" },
      { label: "Dependency health", source: "Available diagnostic context", value: "Not established", detail: "No current database-side diagnostic sample is supplied. Database unavailability remains a hypothesis, not a confirmed finding.", state: "unknown" },
    ],
    followups: [
      { question: "Would restarting fix this?", answer: "The current evidence does not justify that conclusion. The process is already active, and a restart might leave the dependency problem untouched. Collect connection and dependency evidence before proposing a change.", evidence: 0 },
      { question: "What would a critic challenge?", answer: "Calling this a database outage overstates the evidence. We observed a connection timeout and HTTP 503; we have not established whether the cause is the database, a network path or connection exhaustion.", evidence: 4 },
      { question: "Which source supports that finding?", answer: "The selected application log excerpt records connection timeouts. The independent local readiness check records HTTP 503. Together they narrow the investigation but do not prove a causal explanation.", evidence: 1 },
    ],
    selected: ["incident-investigator", "specialist-ops", "specialist-network"], held: "Compute and disk are held: the current excerpt contains no resource-pressure evidence. Additional evidence may change that selection.", routing: "Operations examines the service and its configured logs. Network expertise checks the relevant connection path. The investigator correlates timing and challenges explanations that go beyond the supplied evidence.",
  },
];

export const personas = [
  { id: "default", name: "Coordinator", task: "Scope the question. Bring the right expertise.", body: "The default chat persona clarifies an ambiguous request, answers a narrow question directly or delegates a self-contained investigation brief. It combines the findings into an answer you can inspect.", evidence: "Workspace context, available evidence and specialist findings.", boundary: "Delegation does not grant new permissions. A coordinator’s proposal still needs human authorization.", stage: "Routes the work" },
  { id: "incident-investigator", name: "Incident investigator", task: "Trace the origin, not just the symptom.", body: "Builds a timeline, checks blast radius and tests alternative explanations. It follows relevant incident, topology, change and diagnostic evidence toward the earliest supported cause.", evidence: "Incident context, available metrics and logs, topology and change history.", boundary: "Investigates with read intent. Reports missing evidence and unverified causal links; it does not perform the fix.", stage: "Investigates" },
  { id: "specialist-sre", name: "SRE specialist", task: "Put service health and fleet anomalies in context.", body: "Interprets service indicators, resource trends and outliers. Helps prioritize what matters and distinguish an isolated host symptom from broader operational impact.", evidence: "Service indicators, incident correlation, fleet rankings and host summaries.", boundary: "A health assessment does not authorize service, process or configuration changes.", stage: "Domain expertise" },
  { id: "specialist-compute", name: "Compute specialist", task: "Separate contention, load and memory pressure.", body: "Examines CPU, processes, memory and OOM evidence. Distinguishes a high utilization reading from a supported explanation for application impact.", evidence: "Host load, process snapshots, available metrics and host diagnostics.", boundary: "Diagnostic access follows the effective tools and host policy. The role itself is not execution authority.", stage: "Domain expertise" },
  { id: "specialist-disk", name: "Disk specialist", task: "Explain capacity, inode and mount pressure.", body: "Narrows filesystem pressure with bounded usage, file and mount evidence. Checks what is consuming space before a cleanup is even proposed.", evidence: "Filesystem usage, large-file search, directory summaries and file metadata.", boundary: "Finding a large file does not make it safe to delete. Any change remains subject to human approval and policy.", stage: "Domain expertise" },
  { id: "specialist-network", name: "Network specialist", task: "Isolate reachability, DNS and path symptoms.", body: "Uses the relevant HTTP, DNS, TCP and namespace diagnostics to separate a local application problem from a network-path problem.", evidence: "Bounded probes, namespace inspection, host context and available metrics.", boundary: "A failed probe is evidence to interpret, not proof that network configuration should change.", stage: "Domain expertise" },
  { id: "specialist-ops", name: "Operations specialist", task: "Inspect how the service is configured and run.", body: "Examines service lifecycle, deployment, configuration and scheduled jobs. Connects process state with the operational settings that may explain it.", evidence: "Service and process state, configuration, logs and permitted host diagnostics.", boundary: "The presence of a command or restart tool does not confer authorization. Mutations require the governed human approval path.", stage: "Domain expertise" },
  { id: "critic", name: "Critic", task: "Challenge an unsupported causal story.", body: "Reviews the diagnosis against Manager-supplied evidence, looking for contradictory timing, missing facts and claims that stop at a symptom.", evidence: "The findings and evidence supplied for the review.", boundary: "Does not independently query systems in this role, and cannot approve a change. Used where the review path calls for it.", stage: "Challenges findings" },
  { id: "reviewer", name: "Reviewer", task: "Question the proposed action before people decide.", body: "Examines the exact target, supporting evidence, risk, blast radius and safeguards of a supplied proposal. Can flag an unclear scope or a missing critical fact.", evidence: "The proposal, investigation and supplied review context.", boundary: "A favorable model review is not human approval. This persona is not guaranteed to run before every action.", stage: "Reviews a proposal" },
  { id: "verifier", name: "Verifier", task: "Compare recovery with the baseline.", body: "Interprets a fresh recovery verification result. Reports the measured delta, failed checks or an inconclusive outcome rather than assuming a successful command restored the service.", evidence: "The recovery verification service and relevant guidance when needed.", boundary: "Verification does not perform remediation or automatic rollback. The persona and the recovery service are distinct.", stage: "Checks recovery" },
  { id: "reporter", name: "Reporter", task: "Turn operational facts into a useful review.", body: "Builds a scheduled or manual narrative from supplied resource trends, monitoring coverage, changes and incident facts. A quiet period can still have a useful operational report.", evidence: "Precomputed report facts; unavailable measurements stay unavailable.", boundary: "Does not invent measurements or treat a narrative recommendation as permission to act.", stage: "Reports the period" },
];
