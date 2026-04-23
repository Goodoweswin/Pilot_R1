import type { DailyLog } from "@/types/dailyLog";

export const mockLogs: DailyLog[] = [
  {
    id: "log-2026-04-20-organoid",
    date: "2026-04-20",
    project: "Organoid stress assay",
    plannedWork: [
      "Prepare treated and untreated imaging batches",
      "Check viability markers before running the full plate",
      "Draft the analysis notes for batch A17",
    ],
    completedWork: [
      "Captured brightfield images for the first two treatment groups",
      "Verified that the control wells stayed within expected morphology",
    ],
    experimentAnalysis: [
      "Early images suggest the high-dose condition changes edge density more than the mid-dose condition",
      "Segmentation thresholds need a small adjustment before final counts",
    ],
    keyResults: [
      "Control wells looked stable after the overnight incubation",
      "High-dose group produced the clearest visible shift",
    ],
    issues: ["Two wells showed bubbles near the center and should be excluded"],
    decisions: ["Use the same acquisition settings for the remaining groups"],
    nextActions: [
      "Finish imaging the remaining groups tomorrow morning",
      "Re-run segmentation with a lower edge threshold",
    ],
    followUpItems: ["Confirm whether bubble wells should be replaced or excluded"],
    rawTranscript:
      "Today I prepared the organoid stress assay batches, imaged two groups, controls looked stable, high dose looks different, but two wells have bubbles.",
    updatedAt: "2026-04-20T10:45:00.000Z",
  },
  {
    id: "log-2026-04-19-literature",
    date: "2026-04-19",
    project: "Literature map",
    plannedWork: [
      "Review three recent papers on microglia activation markers",
      "Extract methods that overlap with the planned assay",
    ],
    completedWork: [
      "Reviewed two papers and tagged relevant staining panels",
      "Added marker notes to the project reference sheet",
    ],
    experimentAnalysis: [
      "Most protocols use a narrower fixation window than the lab default",
    ],
    keyResults: [
      "TMEM119 and P2RY12 appear useful for the initial panel comparison",
    ],
    issues: ["One paper does not report antibody clone details clearly"],
    decisions: ["Prioritize protocols with complete reagent metadata"],
    nextActions: [
      "Review the third paper",
      "Ask the core facility about antibody clone availability",
    ],
    followUpItems: ["Track down supplement for missing clone details"],
    rawTranscript:
      "Read two papers. TMEM119 and P2RY12 keep showing up. One protocol has missing clone info. Need to ask the core.",
    updatedAt: "2026-04-19T13:10:00.000Z",
  },
  {
    id: "log-2026-04-17-metabolomics",
    date: "2026-04-17",
    project: "Metabolomics QC",
    plannedWork: ["Inspect QC drift plots", "Identify samples that need re-injection"],
    completedWork: [
      "Reviewed QC plots for batches M12 and M13",
      "Flagged four samples with unstable internal standards",
    ],
    experimentAnalysis: [
      "Batch M13 shows more drift after the midpoint than M12",
      "The flagged samples cluster near the end of the run",
    ],
    keyResults: ["Four samples require re-injection before downstream analysis"],
    issues: ["Instrument drift may affect late-run samples in M13"],
    decisions: ["Hold normalization until re-injection data is available"],
    nextActions: [
      "Send flagged sample list to the metabolomics core",
      "Update the analysis notebook with exclusion notes",
    ],
    followUpItems: ["Confirm earliest re-injection slot"],
    rawTranscript:
      "QC drift review done for M12 and M13. Four samples look unstable, all late in the run. Pause normalization.",
    updatedAt: "2026-04-17T16:20:00.000Z",
  },
];

export const todayDraftLog: DailyLog = mockLogs[0];
