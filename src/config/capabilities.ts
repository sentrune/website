/* Customer-facing availability facts. Marketing pages explain these in prose;
   they do not render a capability-status dashboard. */
export const publicAvailability = {
  pilotAccess: "Invitation-only",
  onboarding: "Guided onboarding",
  pilotEvaluation: "Non-production first",
  pilotScope: "One Linux host",
  publicSignup: "Not open",
  billing: "Not yet available",
  managedInvestigations: "Managed with the Sentrune team",
  portableWorkers: "Planned",
} as const;
