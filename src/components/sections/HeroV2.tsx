"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  BellRing,
  Bot,
  BotMessageSquare,
  ChevronDown,
  ChevronRight,
  FileCheck2,
  LayoutDashboard,
  MessageSquare,
  Plus,
  Server,
  ShieldCheck,
  Siren,
  type LucideIcon,
} from "lucide-react";
import { LogoMark } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import {
  consoleIncident,
  consoleNavGroups,
  consoleOrg,
  consoleRecentChats,
  governedRemediation,
  heroFootnotes,
  incidentJourney,
  incidentRoom,
  investigationReport,
} from "@/content/hero-incident";
import { cn } from "@/lib/utils";

type ViewTab = "investigation" | "chat";

const viewTabs: ReadonlyArray<{ id: ViewTab; label: string }> = [
  { id: "investigation", label: "Investigation & Remediation" },
  { id: "chat", label: "Interactive Chat" },
];

const navIcons: Record<string, LucideIcon> = {
  overview: LayoutDashboard,
  infrastructure: Server,
  incidents: BellRing,
  approvals: ShieldCheck,
  audit: FileCheck2,
  investigations: BotMessageSquare,
};

const currentStage =
  incidentJourney.find((stage) => "current" in stage && stage.current) ??
  incidentJourney[0];
const currentStageNumber =
  incidentJourney.findIndex((stage) => stage.id === currentStage.id) + 1;

function Fact({
  label,
  value,
  mono,
  className,
}: {
  label: string;
  value: string;
  mono?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <dt className="text-[0.6875rem] text-console-ink-3">{label}</dt>
      <dd
        className={cn(
          "mt-0.5 break-words text-[0.75rem] leading-[1.35] text-console-ink-2",
          mono && "font-mono",
        )}
      >
        {value}
      </dd>
    </div>
  );
}

function EvidenceList() {
  return (
    <ol className="mt-1.5 divide-y divide-console-line">
      {investigationReport.evidence.map((entry) => (
        <li
          key={entry.step}
          className="flex flex-col gap-1 py-2 sm:flex-row sm:items-baseline sm:gap-3"
        >
          <div className="flex shrink-0 items-center gap-2">
            <span className="font-mono text-[0.6875rem] text-console-ink-3">
              {entry.step}.
            </span>
            <span className="rounded border border-console-line px-1 py-0.5 text-[0.6875rem] text-console-ink-3">
              Observed
            </span>
            <time className="font-mono text-[0.6875rem] text-console-ink-3">
              {entry.observedAt}
            </time>
          </div>
          <div className="min-w-0">
            <code className="break-all font-mono text-[0.6875rem] text-console-ink-2">
              {entry.tool}
            </code>
            <p className="mt-0.5 text-[0.75rem] text-console-ink-3">
              {entry.output}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function ApprovalFacts({ className }: { className?: string }) {
  return (
    <dl className={cn("gap-x-3 gap-y-2", className)}>
      <Fact
        label="Proposal ID"
        value={governedRemediation.proposalId}
        mono
      />
      <Fact
        label="Workspace"
        value={governedRemediation.workspace}
        mono
      />
      <Fact
        className="col-span-2"
        label="Target"
        value={`${governedRemediation.targetHost} · ${governedRemediation.targetUnit}`}
        mono
      />
      <Fact
        className="col-span-2"
        label="Risk and blast radius"
        value={`${governedRemediation.riskClass} · ${governedRemediation.blastRadius}`}
      />
      <Fact
        label="Proposed at"
        value={governedRemediation.proposedAt}
        mono
      />
      <Fact
        label="Expires at"
        value={governedRemediation.expiresAt}
        mono
      />
    </dl>
  );
}

export function HeroV2() {
  const [selectedStageId, setSelectedStageId] = useState<string>(
    currentStage.id,
  );
  const [journeyOpen, setJourneyOpen] = useState(false);
  const [view, setView] = useState<ViewTab>("investigation");
  const [navMode, setNavMode] = useState<"focus" | "power">("focus");
  const [approvalHighlighted, setApprovalHighlighted] = useState(false);
  const [isLargeViewport, setIsLargeViewport] = useState(false);
  const [canUseChat, setCanUseChat] = useState(false);
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const journeyToggleRef = useRef<HTMLButtonElement | null>(null);
  const sidePanelRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsLargeViewport(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 640px)");
    const sync = () => setCanUseChat(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const activeView: ViewTab = canUseChat ? view : "investigation";

  const activeStage =
    incidentJourney.find((stage) => stage.id === selectedStageId) ??
    currentStage;
  const isCurrentStage = activeStage.id === currentStage.id;

  const selectStage = (id: string) => {
    const wasExpanded = journeyOpen;
    setSelectedStageId(id);
    setJourneyOpen(false);
    if (wasExpanded) {
      // The selected button is about to be hidden with the disclosure.
      window.requestAnimationFrame(() => journeyToggleRef.current?.focus());
    }
  };

  const reviewApproval = () => {
    setApprovalHighlighted(true);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      sidePanelRef.current?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "nearest",
      });
    }
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % viewTabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + viewTabs.length) % viewTabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = viewTabs.length - 1;
    }
    if (nextIndex !== null) {
      if (viewTabs[nextIndex].id === "chat" && !canUseChat) nextIndex = 0;
      event.preventDefault();
      setView(viewTabs[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-line bg-base">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] bg-[radial-gradient(48%_42%_at_50%_0%,var(--accent-soft),transparent_74%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-full max-w-[1200px] -translate-x-1/2 border-x border-line-subtle xl:block"
      />

      <div className="container-x relative pb-8 pt-7 sm:pb-11 sm:pt-10 lg:pb-12 lg:pt-12">
        <div className="mx-auto flex max-w-[54rem] flex-col items-center text-center animate-rise">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-line-strong bg-panel px-3.5 py-1 shadow-[0_1px_0_var(--line-subtle)_inset]">
            <span
              aria-hidden="true"
              className="live-dot inline-block size-1.5 rounded-full bg-accent"
            />
            <span className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.09em] text-accent">
              Autonomous AI Infrastructure Engineer
            </span>
            <span
              aria-hidden="true"
              className="hidden h-3 w-px bg-line-strong sm:inline-block"
            />
            <span className="hidden font-mono text-[0.6875rem] text-ink-3 sm:inline">
              Linux applications and services
            </span>
          </div>

          <h1 className="mt-4 max-w-[16ch] font-display text-[clamp(2.25rem,4.6vw,4.125rem)] font-[560] leading-[1.04] tracking-[-0.044em] text-ink text-balance sm:mt-5 sm:max-w-[22ch]">
            <span className="sm:whitespace-nowrap">
              Your infrastructure deserves
            </span>{" "}
            <span className="sm:whitespace-nowrap">more than alerts.</span>
          </h1>

          <p className="mt-4 max-w-[38rem] text-[clamp(1.03125rem,1.25vw,1.15rem)] leading-[1.6] tracking-[-0.012em] text-ink-2 text-pretty sm:mt-5">
            Sentrune pairs infrastructure monitoring with AI incident
            investigation and root cause analysis, then holds each production
            change for human approval and verifies recovery across Linux
            applications, services and infrastructure.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-6">
            <Button href={siteConfig.links.earlyAccess} size="lg">
              Request early access
              <ArrowRight
                className="size-4 transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Button>
            <Button
              href="#incident-experience"
              size="lg"
              variant="secondary"
            >
              Explore an investigation
              <ArrowDownRight
                className="size-4 text-ink-3"
                aria-hidden="true"
              />
            </Button>
          </div>
        </div>

        <figure
          aria-labelledby={`${baseId}-incident-heading`}
          aria-describedby={`${baseId}-demo-note`}
          data-nosnippet="true"
          className="relative mx-auto mt-7 w-full min-w-0 select-none animate-fade delay-3 sm:mt-10 lg:mt-11"
        >
          <p id={`${baseId}-demo-note`} className="sr-only">
            Illustrative product demonstration using synthetic incident data.
            Not real customer data or live telemetry.
          </p>
          <div className="max-lg:mx-0 max-lg:w-[calc(100%+var(--gutter))]">
            <div className="relative overflow-hidden rounded-[12px] border border-console-line-strong bg-console-bg shadow-[0_1px_0_var(--line-subtle)_inset,0_30px_90px_-58px_rgb(0_0_0/0.8)] max-lg:rounded-r-none max-lg:rounded-bl-none max-lg:border-r-0 max-lg:border-b-0 max-lg:shadow-[inset_-80px_0_80px_-56px_var(--edge-shadow)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[18%] top-0 h-px bg-[linear-gradient(to_right,transparent,var(--line-accent),transparent)]"
              />
              <div className="grid min-w-[60rem] grid-cols-[9.5rem_minmax(0,1fr)] sm:grid-cols-[10rem_minmax(0,1fr)] lg:min-w-0 lg:grid-cols-[10.5rem_minmax(0,1fr)]">
                <aside className="flex flex-col border-r border-console-line bg-console-bar/60">
                <div className="flex items-center gap-2 border-b border-console-line px-3 py-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-[7px] bg-accent-soft">
                    <LogoMark className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[0.6875rem] font-semibold tracking-[-0.01em] text-console-ink sm:text-[0.75rem]">
                      {consoleOrg.name}
                    </p>
                    <p className="truncate text-[0.625rem] text-console-ink-3">
                      {consoleOrg.subtitle}
                    </p>
                  </div>
                </div>

                <div
                  role="group"
                  aria-label="Interface view mode"
                  className="mx-3 mb-2 mt-2 grid grid-cols-2 gap-0.5 rounded-[6px] border border-console-line bg-console-bg p-0.5"
                >
                  {(["focus", "power"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      aria-pressed={navMode === mode}
                      onClick={() => setNavMode(mode)}
                      className={cn(
                        "min-h-7 rounded-[4px] text-[0.6875rem] font-medium capitalize transition-colors",
                        navMode === mode
                          ? "bg-console-surface-2 text-console-ink"
                          : "text-console-ink-3 hover:text-console-ink",
                      )}
                    >
                      {mode}
                    </button>
                  ))}
                </div>

                <div className="flex-1 px-2 py-2">
                  {consoleNavGroups.map((group) => {
                    const items = group.items.filter(
                      (item) => navMode === "power" || item.focus,
                    );
                    if (items.length === 0) return null;
                    return (
                      <div key={group.id} className="pb-2">
                        <p className="px-1.5 py-1 text-[0.625rem] uppercase tracking-[0.08em] text-console-ink-3">
                          {group.label}
                        </p>
                        <ul className="space-y-0.5">
                          {items.map((item) => {
                            const Icon = navIcons[item.icon];
                            const active =
                              "active" in item && item.active;
                            const count =
                              "count" in item ? item.count : undefined;
                            const countTone =
                              "countTone" in item
                                ? item.countTone
                                : undefined;
                            return (
                              <li key={item.id}>
                                <div
                                  className={cn(
                                    "relative flex min-h-8 items-center gap-2 rounded-[6px] px-2 text-[0.6875rem] sm:text-[0.75rem]",
                                    active
                                      ? "bg-console-surface-2 font-medium text-console-ink"
                                      : "text-console-ink-3",
                                  )}
                                >
                                  <Icon
                                    className={cn(
                                      "size-3.5 shrink-0",
                                      active
                                        ? "text-accent"
                                        : "text-console-ink-3",
                                    )}
                                    aria-hidden="true"
                                  />
                                  <span className="min-w-0 flex-1 truncate">
                                    {item.label}
                                  </span>
                                  {count ? (
                                    <span
                                      className={cn(
                                        "rounded-full px-1.5 py-0.5 font-mono text-[0.625rem] font-medium",
                                        countTone === "crit"
                                          ? "bg-crit-soft text-crit"
                                          : "bg-warn-soft text-warn",
                                      )}
                                    >
                                      {count}
                                    </span>
                                  ) : null}
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    );
                  })}

                  <div className="mt-1 border-t border-console-line pt-2">
                    <div className="flex items-center justify-between px-1.5 py-1">
                      <span className="text-[0.625rem] uppercase tracking-[0.08em] text-console-ink-3">
                        Recent Chats
                      </span>
                      <Plus
                        className="size-3 text-console-ink-3"
                        aria-hidden="true"
                      />
                    </div>
                    <ul className="space-y-0.5">
                      {consoleRecentChats.map((chat) => (
                        <li key={chat}>
                          <div className="flex min-h-7 items-center gap-2 rounded-[6px] px-2 text-[0.625rem] text-console-ink-3 sm:text-[0.6875rem]">
                            <MessageSquare
                              className="size-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span className="min-w-0 truncate">{chat}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-center gap-2 border-t border-console-line px-3 py-2.5">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-console-surface-2 font-mono text-[0.625rem] font-semibold text-console-ink-2">
                    OR
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[0.6875rem] font-medium text-console-ink-2">
                      {consoleOrg.operator}
                    </p>
                    <p className="truncate text-[0.625rem] text-console-ink-3">
                      {consoleOrg.operatorRole}
                    </p>
                  </div>
                </div>
              </aside>

              <div className="min-w-0">
                <div className="flex items-center justify-between gap-3 border-b border-console-line bg-console-bar px-4 py-2.5 sm:px-5">
                  <div className="flex min-w-0 items-center gap-1.5 text-[0.75rem] text-console-ink-3">
                    <span className="hidden md:inline">Sentrune</span>
                    <ChevronRight
                      className="hidden size-3 text-console-ink-3 md:inline"
                      aria-hidden="true"
                    />
                    <span className="hidden sm:inline">Operations</span>
                    <ChevronRight
                      className="hidden size-3 text-console-ink-3 sm:inline"
                      aria-hidden="true"
                    />
                    <span className="text-console-ink-2">Incidents</span>
                    <ChevronRight
                      className="size-3 text-console-ink-3"
                      aria-hidden="true"
                    />
                    <span className="truncate font-mono font-medium text-console-ink">
                      #{consoleIncident.id}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="hidden items-center gap-1 rounded-full border border-crit/40 bg-crit-soft px-1.5 py-0.5 font-mono text-[0.625rem] text-crit md:inline-flex">
                      <BellRing className="size-3" aria-hidden="true" />1
                    </span>
                    <span className="hidden items-center gap-1 rounded-full border border-warn/40 bg-warn-soft px-1.5 py-0.5 font-mono text-[0.625rem] text-warn md:inline-flex">
                      <ShieldCheck className="size-3" aria-hidden="true" />1
                    </span>
                    <span className="hidden items-center gap-1.5 text-[0.75rem] text-console-ink-3 lg:inline-flex">
                      <Bot className="size-3.5" aria-hidden="true" />
                      Assistant
                    </span>
                  </div>
                </div>

                <div className="px-4 py-4 sm:px-5">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                    <span className="inline-flex items-center gap-1.5 text-[0.75rem] font-medium text-crit">
                      <Siren className="size-3.5" aria-hidden="true" />
                      {consoleIncident.severity}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-console-line-strong px-1.5 py-0.5 text-[0.6875rem] font-medium text-console-ink-2">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-console-ink-3"
                      />
                      {consoleIncident.status}
                    </span>
                    <span className="font-mono text-[0.75rem] text-console-ink-3">
                      #{consoleIncident.id} · {consoleIncident.rule}
                    </span>
                  </div>

                  <h2
                    id={`${baseId}-incident-heading`}
                    className="mt-1.5 text-[1rem] font-[560] leading-[1.3] tracking-[-0.02em] text-console-ink sm:text-[1.25rem]"
                  >
                    {consoleIncident.title}
                  </h2>

                  <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[0.75rem] text-console-ink-3">
                    <span>
                      Server:{" "}
                      <span className="text-console-ink-2">
                        {consoleIncident.server}
                      </span>
                    </span>
                    <span>
                      Fired:{" "}
                      <time className="font-mono">
                        {consoleIncident.firedAt}
                      </time>
                    </span>
                    <span>
                      Occurrences:{" "}
                      <span className="font-mono text-console-ink-2">
                        {consoleIncident.occurrences}
                      </span>
                    </span>
                  </p>

                  <div className="mt-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[0.75rem] font-medium text-console-ink-2">
                        Incident journey
                      </p>
                      <p className="hidden text-[0.6875rem] text-console-ink-3 sm:block">
                        {currentStageNumber} / {incidentJourney.length} ·{" "}
                        {currentStage.label}
                      </p>
                    </div>

                    <button
                      ref={journeyToggleRef}
                      type="button"
                      aria-expanded={journeyOpen}
                      aria-controls={`${baseId}-journey`}
                      onClick={() => setJourneyOpen(!journeyOpen)}
                      className="mt-2 flex w-[9.5rem] max-w-full items-center gap-3 border-y border-console-line py-2.5 text-left sm:hidden"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block text-[0.6875rem] text-console-ink-3">
                          Incident journey · {currentStageNumber} /{" "}
                          {incidentJourney.length}
                        </span>
                        <span className="block text-[0.8125rem] font-medium text-console-ink">
                          {activeStage.label}
                        </span>
                        <span className="block text-[0.6875rem] text-console-ink-3">
                          {activeStage.status}
                        </span>
                      </span>
                      <ChevronDown
                        className={cn(
                          "size-4 shrink-0 text-console-ink-3 transition-transform",
                          journeyOpen && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    <ol
                      id={`${baseId}-journey`}
                      aria-label="Incident journey"
                      className={cn(
                        "mt-2 overflow-hidden rounded-[8px] border border-console-line",
                        journeyOpen ? "flex flex-col" : "hidden",
                        "sm:grid sm:grid-cols-4 xl:flex xl:flex-row",
                      )}
                    >
                      {incidentJourney.map((stage, index) => {
                        const selected = stage.id === selectedStageId;
                        const isCurrent = stage.id === currentStage.id;
                        return (
                          <li
                            key={stage.id}
                            className={cn(
                              "min-w-0 border-b border-console-line last:border-b-0",
                              index >= 4 ? "sm:border-b-0" : "sm:border-b",
                              index === 3 || index === 6
                                ? "sm:border-r-0"
                                : "sm:border-r",
                              index === 6 && "sm:col-span-2",
                              "xl:col-span-1 xl:flex-1 xl:border-b-0 xl:border-r xl:last:border-r-0",
                            )}
                          >
                            <button
                              type="button"
                              onClick={() => selectStage(stage.id)}
                              tabIndex={isLargeViewport ? 0 : -1}
                              aria-current={isCurrent ? "step" : undefined}
                              aria-pressed={selected}
                              className={cn(
                                "flex h-full w-full flex-col gap-1.5 px-3 py-2.5 text-left transition-colors duration-[var(--dur-fast)]",
                                selected
                                  ? "bg-console-surface-2"
                                  : "hover:bg-console-surface/50",
                              )}
                            >
                              <span className="flex items-center gap-1.5 font-mono text-[0.625rem] text-console-ink-3">
                                <span
                                  aria-hidden="true"
                                  className={cn(
                                    "size-1.5 rounded-full",
                                    selected
                                      ? "bg-accent"
                                      : "bg-console-ink-3/40",
                                  )}
                                />
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <span
                                className={cn(
                                  "text-[0.8125rem] font-medium leading-[1.25]",
                                  selected
                                    ? "text-console-ink"
                                    : "text-console-ink-2",
                                )}
                              >
                                {stage.label}
                              </span>
                              <span className="text-[0.75rem] leading-[1.3] text-console-ink-3">
                                {stage.status}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  </div>

                  <div
                    aria-live="polite"
                    aria-atomic="true"
                    className="mt-3 border-t border-console-line pt-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <p className="text-[0.8125rem] font-medium text-console-ink">
                        {isCurrentStage ? "Current stage" : "Inspecting"}:{" "}
                        {activeStage.label} ·{" "}
                        <span
                          className={cn(
                            isCurrentStage && activeStage.id === "approval"
                              ? "text-warn"
                              : "text-console-ink-2",
                          )}
                        >
                          {activeStage.status}
                        </span>
                      </p>
                      {!isCurrentStage ? (
                        <button
                          type="button"
                          onClick={() => setSelectedStageId(currentStage.id)}
                          className="text-[0.75rem] font-medium text-accent hover:underline"
                        >
                          Back to current stage
                        </button>
                      ) : null}
                    </div>
                    <p className="mt-1 text-[0.8125rem] leading-[1.5] text-console-ink-3">
                      {activeStage.guidance}
                    </p>
                    {isCurrentStage && activeStage.id === "approval" ? (
                      <button
                        type="button"
                        onClick={reviewApproval}
                        className="mt-2 hidden items-center gap-1 text-[0.75rem] font-medium text-accent hover:underline lg:inline-flex"
                      >
                        Review linked approval
                        <ArrowDownRight
                          className="size-3.5"
                          aria-hidden="true"
                        />
                      </button>
                    ) : null}
                  </div>
                </div>

                <div className="grid grid-cols-[minmax(0,1fr)_17rem] border-t border-console-line">
                  <div className="min-w-0 p-4 pb-10 sm:p-5 sm:pb-12 lg:pb-5">
                    <div
                      role="tablist"
                      aria-label="Incident view"
                      className="flex w-full gap-5 border-b border-console-line"
                    >
                      {viewTabs.map((tab, index) => {
                        const active = activeView === tab.id;
                        return (
                          <button
                            key={tab.id}
                            ref={(el) => {
                              tabRefs.current[index] = el;
                            }}
                            id={`${baseId}-tab-${tab.id}`}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            aria-controls={`${baseId}-panel-${tab.id}`}
                            tabIndex={active ? 0 : -1}
                            onClick={() => setView(tab.id)}
                            onKeyDown={(e) => handleTabKeyDown(e, index)}
                            className={cn(
                              "-mb-px border-b-2 px-0.5 pb-2 pt-0.5 text-[0.75rem] font-medium transition-colors duration-[var(--dur-fast)]",
                              tab.id === "chat" && "hidden sm:inline-flex",
                              active
                                ? "border-accent text-console-ink"
                                : "border-transparent text-console-ink-3 hover:text-console-ink",
                            )}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>

                    <div
                      id={`${baseId}-panel-investigation`}
                      role="tabpanel"
                      aria-labelledby={`${baseId}-tab-investigation`}
                      tabIndex={isLargeViewport ? 0 : undefined}
                      hidden={activeView !== "investigation"}
                      className="mt-3.5 animate-fade"
                    >
                      <p className="text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-warn">
                        {investigationReport.label}
                      </p>
                      <p className="mt-1 text-[0.875rem] leading-[1.55] text-console-ink-2">
                        {investigationReport.summary}
                      </p>

                      <div className="mt-3.5 border-t border-console-line pt-3">
                        <p className="hidden text-[0.75rem] font-medium text-console-ink-2 sm:block">
                          Evidence
                        </p>
                        <div className="hidden sm:block">
                          <EvidenceList />
                        </div>
                        <details className="group sm:hidden">
                          <summary className="flex w-[11.5rem] max-w-full cursor-pointer list-none items-center justify-between gap-2 text-[0.6875rem] font-medium text-console-ink-2">
                            Evidence · {investigationReport.evidence.length}{" "}
                            observed probes
                            <ChevronDown
                              className="size-3.5 text-console-ink-3 transition-transform group-open:rotate-180"
                              aria-hidden="true"
                            />
                          </summary>
                          <EvidenceList />
                        </details>
                      </div>

                      <p className="mt-2.5 text-[0.75rem] leading-[1.5] text-console-ink-3">
                        {investigationReport.note}
                      </p>
                    </div>

                    <div
                      id={`${baseId}-panel-chat`}
                      role="tabpanel"
                      aria-labelledby={`${baseId}-tab-chat`}
                      tabIndex={isLargeViewport ? 0 : undefined}
                      hidden={activeView !== "chat"}
                      className="mt-3.5 animate-fade"
                    >
                      <div className="space-y-3">
                        {incidentRoom.map((message) => (
                          <div key={message.id} className="flex gap-2.5">
                            <span
                              className={cn(
                                "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full font-mono text-[0.625rem] font-semibold",
                                message.tone === "accent"
                                  ? "bg-accent-soft text-accent"
                                  : message.tone === "warn"
                                    ? "bg-warn-soft text-warn"
                                    : "bg-console-surface-2 text-console-ink-3",
                              )}
                            >
                              {message.author.slice(0, 1)}
                            </span>
                            <div className="min-w-0">
                              <p className="flex flex-wrap items-baseline gap-x-2 text-[0.6875rem] text-console-ink-3">
                                <span className="font-medium text-console-ink-2">
                                  {message.author}
                                </span>
                                <time className="font-mono">
                                  {message.at}
                                </time>
                              </p>
                              <p className="mt-0.5 text-[0.8125rem] leading-[1.5] text-console-ink-2">
                                {message.text}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <p className="mt-3 border-t border-console-line pt-2 text-[0.75rem] text-console-ink-3">
                        Illustrative incident-room conversation. No messages
                        are sent.
                      </p>
                    </div>
                  </div>

                  <aside
                    ref={sidePanelRef}
                    aria-labelledby={`${baseId}-remediation-heading`}
                    className={cn(
                      "border-l border-console-line p-4 pb-10 transition-shadow duration-[var(--dur-fast)] sm:p-5 sm:pb-10 lg:pb-5",
                      approvalHighlighted &&
                        "ring-1 ring-inset ring-line-accent",
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <ShieldCheck
                        className="size-4 shrink-0 text-console-ink-2"
                        aria-hidden="true"
                      />
                      <h3
                        id={`${baseId}-remediation-heading`}
                        className="text-[0.875rem] font-semibold text-console-ink"
                      >
                        Governed remediation
                      </h3>
                    </div>

                    <p className="mt-3 font-mono text-[0.875rem] font-medium leading-[1.4] text-console-ink">
                      {governedRemediation.action}
                    </p>
                    <dl className="mt-3 space-y-1.5 border-t border-console-line pt-3 text-[0.75rem]">
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-console-ink-3">Proposal</dt>
                        <dd className="font-medium text-warn">
                          {governedRemediation.proposalStatus}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <dt className="text-console-ink-3">Approval</dt>
                        <dd className="font-medium text-console-ink-2">
                          {governedRemediation.approvalStatus}
                        </dd>
                      </div>
                    </dl>
                    <p className="mt-2 text-[0.75rem] text-warn">
                      {governedRemediation.decision}
                    </p>

                    <ApprovalFacts className="mt-3 hidden grid-cols-2 border-t border-console-line pt-3 lg:grid" />

                    <details className="group mt-3 hidden border-t border-console-line pt-3 lg:block">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-[0.75rem] font-medium text-console-ink-2">
                        Structured evidence
                        <ChevronDown
                          className="size-3.5 text-console-ink-3 transition-transform group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-2">
                        <Fact
                          label="Approval ID"
                          value={governedRemediation.approvalId}
                          mono
                        />
                        <Fact
                          label="Recorded signers"
                          value={governedRemediation.signers}
                        />
                        <Fact
                          className="col-span-2"
                          label="Independent verification"
                          value={governedRemediation.verification}
                        />
                        <Fact
                          className="col-span-2"
                          label="Maintenance window (UTC)"
                          value={governedRemediation.maintenanceWindow}
                        />
                        <Fact
                          className="col-span-2"
                          label="Action hash"
                          value={governedRemediation.actionHash}
                          mono
                        />
                        <Fact
                          className="col-span-2"
                          label="Authorization hash"
                          value={governedRemediation.authorizationHash}
                          mono
                        />
                      </dl>
                    </details>

                    <p className="mt-3 text-[0.75rem] leading-[1.5] text-console-ink-3">
                      {governedRemediation.note}
                    </p>
                  </aside>
                </div>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-base via-base/70 to-transparent sm:h-10 lg:h-14"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-base via-base/60 to-transparent sm:w-12 lg:w-10 lg:via-base/50"
            />
            </div>
          </div>

          <figcaption className="mt-2.5 flex items-center justify-end px-0.5 text-[0.75rem] text-ink-3">
            <span>Not live customer telemetry</span>
          </figcaption>
        </figure>

        <p className="mt-3 text-center text-[0.75rem] leading-[1.5] text-ink-3">
          {heroFootnotes.map((item) => item.title).join(" · ")}
        </p>
      </div>
    </section>
  );
}
