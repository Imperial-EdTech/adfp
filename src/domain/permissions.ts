import { type ApplicationStatus, STATUSES, type StaffRole } from "./status";

export const ROLE_LABELS: Record<StaffRole, string> = {
  iet_admin: "IET administrator",
  lotus_officer: "LOTUS Bank officer",
  t2_desk: "T2 Mobile desk",
  partnerships: "Partnerships",
};

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  with_lotus: "With LOTUS Bank",
  approved: "Approved",
  device_setup: "Device set up",
  sim_active: "SIM active",
  out_for_delivery: "Out for delivery",
  delivered: "Delivered",
  declined: "Declined",
};

/** Roles that see full customer detail. Others (T2, partnerships) see masked names and phones only. */
const FULL_DETAIL_ROLES: readonly StaffRole[] = ["iet_admin", "lotus_officer"];

export function canViewFullDetail(role: StaffRole): boolean {
  return FULL_DETAIL_ROLES.includes(role);
}

/**
 * The stages of an application each partner may see. The database enforces the same rule
 * (supabase/migrations/20261209090000_partner_stage_visibility.sql, can_see_status); this copy
 * only decides what the portal lists, so keep the two in step.
 */
const VISIBLE_STATUSES: Record<StaffRole, readonly ApplicationStatus[]> = {
  iet_admin: STATUSES,
  lotus_officer: ["with_lotus", "approved", "declined", "delivered"],
  t2_desk: ["device_setup", "sim_active", "out_for_delivery", "delivered"],
  partnerships: STATUSES,
};

export function visibleStatuses(role: StaffRole): readonly ApplicationStatus[] {
  return VISIBLE_STATUSES[role];
}

/** Only IET administrators manage the team. */
export function canManageTeam(role: StaffRole): boolean {
  return role === "iet_admin";
}

export function canAddNotes(role: StaffRole): boolean {
  return canViewFullDetail(role);
}

/** Programme tools. Reading is wider than writing; only IET administrators change anything. */
export function canManageProgramme(role: StaffRole): boolean {
  return role === "iet_admin";
}

export function canReadOrganisations(role: StaffRole): boolean {
  return role === "iet_admin" || role === "lotus_officer" || role === "partnerships";
}

/** Champions and the inbox hold contact details of people outside the application flow. */
export function canReadChampionsAndInbox(role: StaffRole): boolean {
  return role === "iet_admin" || role === "partnerships";
}

/** Repayment views need real amounts, so only roles with full application detail get them. */
export function canViewRepayments(role: StaffRole): boolean {
  return canViewFullDetail(role);
}
