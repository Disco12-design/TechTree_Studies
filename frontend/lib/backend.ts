export type SavedProfile = { name: string | null; avatar: string | null };

export type IncorrectQuestion = {
  id: number;
  number?: number;
  question: string;
  userAnswer: string[];
  correctAnswer: string[];
  explanation?: string;
};

// Every question in an attempt, so the Attempts page can filter by outcome.
export type ReviewQuestion = IncorrectQuestion & { isCorrect: boolean };

export type ExamAttempt = {
  id: string;
  code: string;
  title: string;
  mode: "practice" | "real";
  score: number;
  total: number;
  date: string;
  correct: number;
  incorrect: number;
  unanswered: number;
  incorrectQuestions?: IncorrectQuestion[];
  reviewQuestions?: ReviewQuestion[];
};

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
  plan?: string;
  subscriptionStatus?: string;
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

export type PaystackPayment = {
  authorizationUrl: string;
  reference: string;
  plan: string;
  planName: string;
  amount: number;
  currency: string;
};

export type PaystackVerification = {
  status: string;
  reference: string;
  plan?: string;
  planName?: string;
  amount?: number;
  currency?: string;
  paidAt?: string;
  message?: string;
};

export type BillingStatus = {
  plan: string;
  planName: string;
  subscriptionStatus: string;
  nextPaymentDate: string | null;
  hasPaystackSubscription: boolean;
};

export const getBillingStatus = (getToken: GetToken) =>
  request<BillingStatus>("/api/billing/status", getToken);

export const createPaystackPayment = (getToken: GetToken, plan: string) =>
  request<PaystackPayment>("/api/billing/create-payment", getToken, "POST", {
    plan,
  });

export const verifyPaystackPayment = (
  getToken: GetToken,
  reference: string,
) =>
  request<PaystackVerification>(
    `/api/billing/verify/${encodeURIComponent(reference)}`,
    getToken,
  );

export const unsubscribePaystack = (getToken: GetToken) =>
  request<BillingStatus>("/api/billing/unsubscribe", getToken, "POST");

export const getBackendAttempts = (getToken: GetToken) =>
  request<ExamAttempt[]>("/api/attempts", getToken);

export const saveBackendAttempt = (getToken: GetToken, attempt: ExamAttempt) =>
  request<ExamAttempt>("/api/attempts", getToken, "POST", attempt);



export type PBQAttempt = {
  id?: string; 
  pbqId: string;
  score: number;
  maxPoints: number;
  percentage: number;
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