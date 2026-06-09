"use client";

import type { AccessControlProvider } from "@refinedev/core";

/**
 * Access-control stub — allows everything by default (§ providers).
 * CUSTOMIZE: implement `can` to gate actions/resources by the user's role/permissions.
 */
export const accessControlProvider: AccessControlProvider = {
  can: async () => ({ can: true }),
  options: { buttons: { enableAccessControl: true, hideIfUnauthorized: false } },
};
