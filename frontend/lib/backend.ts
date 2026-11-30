import type { ExamAttempt } from "./storage";

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL?.trim().replace(/\/+$/, "") ||
  "http://localhost:5000";

type GetToken = () => Promise<string | null>;

export type BackendProfile = {
  firstName: string;
  lastName: string;
  email: string;
  profilePicture?: string | null;
  examDate?: string | null;
  streak?: number;
  lastActivityDate?: string;
};

export type BackendStreak = {
  streak: number;
  lastActivityDate: string;
};

export class BackendError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "BackendError";
  }
}

// Makes an HTTP request to the backend and returns the `data` field of the response. Throws a BackendError if the request fails.
async function request<T>(
  path: string,
  getToken: GetToken,
  method = "GET",
  body?: unknown,
): Promise<T> {
  const token = await getToken();
  if (!token) throw new BackendError("You must be signed in", 401);

  const response = await fetch(`${BACKEND_URL}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body !== undefined && { "Content-Type": "application/json" }),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const json = await response.json().catch(() => null);
    throw new BackendError(
      json?.error ?? `Request failed with status ${response.status}`,
      response.status,
    );
  }

  return (await response.json()).data;
}

export const getBackendProfile = (getToken: GetToken) =>
  request<BackendProfile>("/api/profile/get-user", getToken);

export async function saveBackendProfile(
  getToken: GetToken,
  profile: BackendProfile,
) {
  const exists = await getBackendProfile(getToken).then(
    () => true,
    (error) => {
      if (error instanceof BackendError && error.status === 404) return false;
      throw error;
    },
  );

  return request<BackendProfile>(
    exists ? "/api/profile/update-user" : "/api/profile/create-user",
    getToken,
    exists ? "PUT" : "POST",
    profile,
  );
}

// Fetches the user's profile, creating it from their Clerk data if it doesn't exist yet.
export async function getOrCreateBackendProfile(
  getToken: GetToken,
  clerkUser: {
    firstName: string | null;
    lastName: string | null;
    primaryEmailAddress: { emailAddress: string } | null;
    imageUrl: string | null;
  },
): Promise<BackendProfile> {
  try {
    return await getBackendProfile(getToken);
  } catch (error) {
    if (error instanceof BackendError && error.status === 404) {
      const newProfile: BackendProfile = {
        firstName: clerkUser.firstName || "User",
        lastName: clerkUser.lastName || "",
        email: clerkUser.primaryEmailAddress?.emailAddress || "",
        profilePicture: clerkUser.imageUrl || null,
      };
      return await saveBackendProfile(getToken, newProfile);
    }
    throw error;
  }
}

export const updateBackendStreak = (getToken: GetToken) =>
  request<BackendStreak>("/api/profile/update-streak", getToken, "POST");

export const getBackendAttempts = (getToken: GetToken) =>
  request<ExamAttempt[]>("/api/attempts", getToken);

export const saveBackendAttempt = (getToken: GetToken, attempt: ExamAttempt) =>
  request<ExamAttempt>("/api/attempts", getToken, "POST", attempt);

// ---------- PBQ attempts ----------

export type PBQAttempt = {
  id?: string; // only returned by the save endpoint, not by GET /attempts
  pbqId: string;
  // latest attempt
  score: number;
  maxPoints: number;
  percentage: number;
  // best attempt and retake tracking
  // optional because attempts saved before the retake feature won't have them
  bestScore?: number;
  bestPercentage?: number;
  attemptCount?: number;
};

export type PBQHistoryEntry = {
  attemptNumber: number;
  score: number;
  maxPoints: number;
  percentage: number;
};


export const savePBQAttempt = (
  getToken: GetToken,
  pbqId: string,
  score: number,
  maxPoints: number,
) =>
  request<PBQAttempt>(
    `/api/pbq/${encodeURIComponent(pbqId)}/attempt`,
    getToken,
    "POST",
    { score, maxPoints },
  );

export const getPBQAttempts = (getToken: GetToken) =>
  request<PBQAttempt[]>("/api/pbq/attempts", getToken);

// Full retake history for one PBQ, newest first.
export const getPBQHistory = (getToken: GetToken, pbqId: string) =>
  request<PBQHistoryEntry[]>(
    `/api/pbq/${encodeURIComponent(pbqId)}/history`,
    getToken,
  );

export const updateBackendExamDate = (getToken: GetToken, examDate: string) =>
  request<{ examDate: string }>("/api/profile/exam-date", getToken, "PUT", {
    examDate,
  });

export const deleteBackendAttempt = async (
  getToken: GetToken,
  attemptId: string,
): Promise<void> => {
  const token = await getToken();
  if (!token) throw new BackendError("You must be signed in", 401);

  const response = await fetch(`${BACKEND_URL}/api/attempts/${attemptId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const json = await response.json().catch(() => null);
    throw new BackendError(
      json?.error ?? `Failed to delete attempt with status ${response.status}`,
      response.status,
    );
  }
};