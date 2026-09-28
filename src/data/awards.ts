import type { Award } from "@/types";

<<<<<<< HEAD
/**
 * CV section 2(c) — academic awards, achievements and grants.
 *
 * Every entry carries a stable `id`. Titles repeat in the CV (the
 * "Excellent International Student Award" is listed for both 2019 and 2018), so
 * the id — not the title — is the identity of an award.
 */
export const awards: Award[] = [
  {
    id: "bnsf-grant",
=======
/** CV section 2(c) — academic awards, achievements and grants. */
export const awards: Award[] = [
  {
>>>>>>> 0f3d6ee (first commit)
    title: "Principal Investigator",
    issuer: "Beijing Natural Science Foundation",
    year: "2024 – 2026",
    detail: "Grant No. IS24029 · 132K RMB",
  },
  {
<<<<<<< HEAD
    id: "cas-twas-scholarship",
=======
>>>>>>> 0f3d6ee (first commit)
    title: "CAS-TWAS Scholarship (PhD)",
    issuer: "University of Chinese Academy of Sciences (UCAS)",
    year: "2016 – 2020",
  },
  {
<<<<<<< HEAD
    id: "moe-outstanding-scholarship",
=======
>>>>>>> 0f3d6ee (first commit)
    title: "Chinese Government Scholarship for Outstanding International Students",
    issuer: "Ministry of Education of China",
    year: "2020",
  },
  {
<<<<<<< HEAD
    id: "ucas-excellent-graduate-2020",
=======
>>>>>>> 0f3d6ee (first commit)
    title: "Excellent International Graduate Award",
    issuer: "University of Chinese Academy of Sciences (UCAS)",
    year: "2020",
  },
  {
<<<<<<< HEAD
    id: "ucas-excellent-student-2019",
=======
>>>>>>> 0f3d6ee (first commit)
    title: "Excellent International Student Award",
    issuer: "University of Chinese Academy of Sciences (UCAS)",
    year: "2019",
  },
  {
<<<<<<< HEAD
    id: "ucas-excellent-student-2018",
=======
>>>>>>> 0f3d6ee (first commit)
    title: "Excellent International Student Award",
    issuer: "University of Chinese Academy of Sciences (UCAS)",
    year: "2018",
  },
];

/** Subset rendered on the home page. */
export const featuredAwards: Award[] = awards.slice(0, 4);
