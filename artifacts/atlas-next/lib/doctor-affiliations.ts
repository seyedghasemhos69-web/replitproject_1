import { serverEnv } from "@/config/env";
import type { DoctorAffiliation } from "@workspace/api-client-react";

// Capability-008: Doctor Management — affiliation read access.
//
// Server-side, read-only wrapper around GET /doctors/{id}/affiliations, used
// by the public doctor page's "Practices At" section. Kept separate from
// lib/doctors.ts because it reads a different resource (the
// DoctorAffiliation join, enriched with hospital/department names) rather
// than the Doctor entity itself.

async function fetchFromApi(path: string): Promise<Response> {
  return fetch(`${serverEnv.INTERNAL_API_BASE_URL}${path}`, {
    cache: "no-store",
  });
}

/**
 * Lists a doctor's hospital/department affiliations. Never throws —
 * degrades to an empty list so the public doctor page can render its
 * existing empty-state UI instead of crashing.
 */
export async function listAffiliationsForDoctor(doctorId: number): Promise<DoctorAffiliation[]> {
  try {
    const res = await fetchFromApi(`/doctors/${doctorId}/affiliations`);
    if (!res.ok) {
      console.error(
        `[lib/doctor-affiliations] listAffiliationsForDoctor(${doctorId}) failed with status ${res.status}`,
      );
      return [];
    }
    return (await res.json()) as DoctorAffiliation[];
  } catch (err) {
    console.error(
      `[lib/doctor-affiliations] listAffiliationsForDoctor(${doctorId}) request failed`,
      err,
    );
    return [];
  }
}
