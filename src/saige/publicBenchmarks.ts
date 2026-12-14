/**
 * Published comparison figures only. Every entry has a source and a year.
 * A null percent means the source does not report that grade. Do not fill those in.
 */
export type PublicFigure = {
  id: string;
  place: "nation" | "florida" | "district";
  grade: number;
  district: string | null;
  label: string;
  percent: number | null;
  year: string;
  sourceName: string;
  sourceUrl: string;
  note: string;
};

const NAEP_URL = "https://nces.ed.gov/nationsreportcard/subject/publications/stt2024/pdf/2024219NP4.pdf";
const NAEP_PAGE = "https://www.nationsreportcard.gov/reports/mathematics/2024/g4_8/national-trends/?grade=4";
const FAST_STATE_URL = "https://cdn.fldoe.org/file/5668/84ELAandMathResults26.pdf";
const FAST_STATE_PAGE = "https://www.fldoe.org/accountability/assessments/k-12-student-assessment/results/2026.stml";
const DISTRICT_URL =
  "https://resources.finalsite.net/images/v1783425162/palmbeachschoolsorg/fnhryixs9nxjfrz21jo1/ExecutiveSummary-FY26StatewideAssessmentResultsRelease-Revised.pdf";
const BROWARD_URL =
  "https://resources.finalsite.net/images/v1783348960/jeljfg80uib1byzwkmnb/2026_Statewide_Assessment_Results_Memo_Appendix.pdf";

const naepMissing = (grade: number): PublicFigure => ({
  id: `naep-g${grade}`,
  place: "nation",
  grade,
  district: null,
  label: "NAEP Mathematics, at or above Proficient",
  percent: null,
  year: "2024",
  sourceName: "NCES, The Nation's Report Card, 2024 Mathematics",
  sourceUrl: NAEP_PAGE,
  note: "NAEP tests grades 4 and 8 only. This grade is not reported.",
});

export const PUBLIC_FIGURES: PublicFigure[] = [
  {
    id: "naep-g4-proficient",
    place: "nation",
    grade: 4,
    district: null,
    label: "At or above NAEP Proficient",
    percent: 39,
    year: "2024",
    sourceName: "NCES snapshot, nation, grade 4, public schools",
    sourceUrl: NAEP_URL,
    note: "The snapshot text states 39 percent at or above NAEP Proficient. The same figure is on nationsreportcard.gov.",
  },
  {
    id: "naep-g4-basic",
    place: "nation",
    grade: 4,
    district: null,
    label: "At or above NAEP Basic",
    percent: 76,
    year: "2024",
    sourceName: "NCES snapshot, nation, grade 4, public schools",
    sourceUrl: NAEP_URL,
    note: "The snapshot text states 76 percent at or above NAEP Basic. See also the national trends page.",
  },
  naepMissing(2),
  naepMissing(3),
  naepMissing(5),
  {
    id: "fast-state-g2",
    place: "florida",
    grade: 2,
    district: null,
    label: "FAST Mathematics, Level 3 or above",
    percent: null,
    year: "2025-26",
    sourceName: "FLDOE 2026 FAST and B.E.S.T. results packet",
    sourceUrl: FAST_STATE_URL,
    note: "FAST Mathematics PM3 in this packet is grades 3–8. Grade 2 is not reported.",
  },
  {
    id: "fast-state-g3",
    place: "florida",
    grade: 3,
    district: null,
    label: "FAST Mathematics PM3, Level 3 or above",
    percent: 66,
    year: "2025-26",
    sourceName: "FLDOE 2026 results packet, FAST Mathematics by grade",
    sourceUrl: FAST_STATE_URL,
    note: "End-of-year PM3. Listed with the 2026 results page.",
  },
  {
    id: "fast-state-g4",
    place: "florida",
    grade: 4,
    district: null,
    label: "FAST Mathematics PM3, Level 3 or above",
    percent: 65,
    year: "2025-26",
    sourceName: "FLDOE 2026 results packet, FAST Mathematics by grade",
    sourceUrl: FAST_STATE_URL,
    note: "End-of-year PM3. The packet's grade table lists 65 percent for grade 4.",
  },
  {
    id: "fast-state-g5",
    place: "florida",
    grade: 5,
    district: null,
    label: "FAST Mathematics PM3, Level 3 or above",
    percent: 62,
    year: "2025-26",
    sourceName: "FLDOE 2026 results packet, FAST Mathematics by grade",
    sourceUrl: FAST_STATE_URL,
    note: "End-of-year PM3.",
  },
];

type DistrictRow = { district: string; grade: number; percent: number; sourceUrl: string };

const DISTRICT_ROWS: DistrictRow[] = [
  { district: "Miami-Dade", grade: 3, percent: 72, sourceUrl: DISTRICT_URL },
  { district: "Miami-Dade", grade: 4, percent: 71, sourceUrl: DISTRICT_URL },
  { district: "Miami-Dade", grade: 5, percent: 67, sourceUrl: DISTRICT_URL },
  { district: "Broward", grade: 3, percent: 73, sourceUrl: BROWARD_URL },
  { district: "Broward", grade: 4, percent: 72, sourceUrl: BROWARD_URL },
  { district: "Broward", grade: 5, percent: 69, sourceUrl: BROWARD_URL },
  { district: "Palm Beach", grade: 3, percent: 67, sourceUrl: DISTRICT_URL },
  { district: "Palm Beach", grade: 4, percent: 60, sourceUrl: DISTRICT_URL },
  { district: "Palm Beach", grade: 5, percent: 66, sourceUrl: DISTRICT_URL },
];

for (const row of DISTRICT_ROWS) {
  PUBLIC_FIGURES.push({
    id: `fast-${row.district.toLowerCase().replace(/\s/g, "-")}-g${row.grade}`,
    place: "district",
    grade: row.grade,
    district: row.district,
    label: "FAST Mathematics PM3, Level 3 or above",
    percent: row.percent,
    year: "2025-26",
    sourceName:
      row.district === "Broward"
        ? `${row.district} grade ${row.grade} in the Broward County June 27, 2026 appendix to the FLDOE release`
        : row.district === "Miami-Dade"
          ? `${row.district} grade ${row.grade} in a secondary summary of the FLDOE release (Palm Beach County FY26 table)`
          : `${row.district} grade ${row.grade} in the Palm Beach County FY26 summary of the FLDOE PM3 release`,
    sourceUrl: row.sourceUrl,
    note:
      row.district === "Miami-Dade"
        ? "Secondary summary of the FLDOE 2025-26 PM3 release, from the Palm Beach County table of that release."
        : row.grade === 4
          ? "Grade 4 math is not directly comparable across districts when acceleration practices differ. Palm Beach states that in its FY26 summary."
          : "PM3 percent at Level 3 or above for this grade.",
  });
}

export const DISTRICT_NAMES = ["Miami-Dade", "Broward", "Palm Beach"] as const;

export const FAST_RESULTS_PAGE = FAST_STATE_PAGE;
export const NAEP_TRENDS_PAGE = NAEP_PAGE;

export function figuresFor(place: PublicFigure["place"], grade: number, district?: string): PublicFigure[] {
  return PUBLIC_FIGURES.filter((figure) => {
    if (figure.place !== place || figure.grade !== grade) return false;
    if (place === "district") return figure.district === district;
    return true;
  });
}

export type BenchmarkLine = { text: string; sourceLabel: string; sourceUrl: string };

function gradeWord(grade: number): string {
  if (grade === 2) return "2nd";
  if (grade === 3) return "3rd";
  return `${grade}th`;
}

function districtSourceLabel(district: string): string {
  if (district === "Broward") return "Broward County appendix to the FLDOE release";
  return "Palm Beach County summary of the FLDOE release";
}

/** One parent-facing sentence for a place. The source link stays separate. */
export function benchmarkLine(place: PublicFigure["place"], grade: number, district?: string): BenchmarkLine {
  const figures = figuresFor(place, grade, district);
  const year = figures[0]?.year ?? "";
  const sourceUrl = figures.find((figure) => figure.percent !== null)?.sourceUrl ?? figures[0]?.sourceUrl ?? "";

  if (place === "nation") {
    const proficient = figures.find((figure) => figure.label.includes("Proficient") && figure.percent !== null);
    const basic = figures.find((figure) => figure.label.includes("Basic") && figure.percent !== null);
    if (proficient && basic) {
      return {
        text: `Nation, ${proficient.year}: ${proficient.percent}% of ${gradeWord(grade)} graders scored at or above NAEP Proficient (${basic.percent}% at or above Basic).`,
        sourceLabel: "NCES",
        sourceUrl: proficient.sourceUrl,
      };
    }
    return {
      text: `Nation, ${year}: data not available. NAEP tests grades 4 and 8 only.`,
      sourceLabel: "NCES",
      sourceUrl,
    };
  }

  if (place === "florida") {
    const known = figures.find((figure) => figure.percent !== null);
    if (!known) {
      return {
        text: `Florida, ${year}: data not available. FAST math in this release starts at grade 3.`,
        sourceLabel: "FLDOE",
        sourceUrl,
      };
    }
    return {
      text: `Florida, ${known.year}: ${known.percent}% of ${gradeWord(grade)} graders scored at grade level (Level 3+) on FAST math.`,
      sourceLabel: "FLDOE",
      sourceUrl: known.sourceUrl,
    };
  }

  const name = district ?? "This district";
  const known = figures.find((figure) => figure.percent !== null);
  if (!known) {
    return {
      text: `${name}: data not available.`,
      sourceLabel: districtSourceLabel(name),
      sourceUrl,
    };
  }
  return {
    text: `${name}, ${known.year}: ${known.percent}% at grade level on FAST math.`,
    sourceLabel: districtSourceLabel(name),
    sourceUrl: known.sourceUrl,
  };
}
