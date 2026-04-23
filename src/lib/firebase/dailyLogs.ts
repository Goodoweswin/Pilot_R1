import {
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp
} from "firebase/firestore";
import { getFirestoreClient } from "@/lib/firebase/client";
import {
  DAILY_LOG_LIST_KEYS,
  DAILY_LOGS_COLLECTION,
  DailyLog,
  DailyLogDocumentData,
  DailyLogListField,
  NewDailyLog
} from "@/types/dailyLog";

function getDailyLogsCollection(userId: string) {
  return collection(getFirestoreClient(), "users", userId, DAILY_LOGS_COLLECTION);
}

export async function saveDailyLog(userId: string, log: NewDailyLog): Promise<DailyLog> {
  const collectionRef = getDailyLogsCollection(userId);
  const documentRef = doc(collectionRef);

  await setDoc(documentRef, {
    ...log,
    id: documentRef.id,
    updatedAt: serverTimestamp()
  });

  return {
    ...log,
    id: documentRef.id,
    updatedAt: new Date().toISOString()
  };
}

export async function listDailyLogs(userId: string): Promise<DailyLog[]> {
  const logQuery = query(getDailyLogsCollection(userId), orderBy("updatedAt", "desc"));
  const snapshot = await getDocs(logQuery);

  return snapshot.docs.map((snapshotDoc) =>
    parseDailyLog(snapshotDoc.id, snapshotDoc.data() as Partial<DailyLogDocumentData>)
  );
}

function parseDailyLog(
  fallbackId: string,
  data: Partial<DailyLogDocumentData>
): DailyLog {
  const listFields = DAILY_LOG_LIST_KEYS.reduce(
    (accumulator, key) => {
      accumulator[key] = ensureStringList(data[key]);
      return accumulator;
    },
    {} as Record<(typeof DAILY_LOG_LIST_KEYS)[number], DailyLogListField>
  );

  return {
    id: typeof data.id === "string" && data.id ? data.id : fallbackId,
    date: typeof data.date === "string" ? data.date : "",
    project: typeof data.project === "string" ? data.project : "General",
    plannedWork: listFields.plannedWork,
    completedWork: listFields.completedWork,
    experimentAnalysis: listFields.experimentAnalysis,
    keyResults: listFields.keyResults,
    issues: listFields.issues,
    decisions: listFields.decisions,
    nextActions: listFields.nextActions,
    followUpItems: listFields.followUpItems,
    rawTranscript: typeof data.rawTranscript === "string" ? data.rawTranscript : "",
    updatedAt: parseUpdatedAt(data.updatedAt)
  };
}

function ensureStringList(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

function parseUpdatedAt(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }

  if (value instanceof Date) {
    return value.toISOString();
  }

  if (typeof value === "number") {
    const fromNumber = new Date(value);
    return Number.isNaN(fromNumber.getTime())
      ? new Date(0).toISOString()
      : fromNumber.toISOString();
  }

  if (typeof value === "string") {
    const fromString = new Date(value);
    return Number.isNaN(fromString.getTime())
      ? new Date(0).toISOString()
      : fromString.toISOString();
  }

  return new Date(0).toISOString();
}
