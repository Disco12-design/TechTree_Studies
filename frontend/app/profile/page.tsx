"use client";

import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { useAuth, useUser } from "@clerk/nextjs";
import { Toaster, toast } from "sonner";
import {BackendError, getBackendProfile, saveBackendProfile,updateBackendStreak} from "@/lib/backend";
import {
  ArrowLeft,
  BadgeCheck,
  Flame,
  Loader2,
  MailCheck,
  Undo2,
  User,
} from "lucide-react";



const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Form = {
  name: string;
  surname: string;
  email: string;
};

type FormErrors = Partial<Record<keyof Form, string>>;

const INITIAL_FORM: Form = {
  name: "",
  surname: "",
  email: "",
};

const STREAK_MILESTONES = [3, 7, 14, 30, 60, 100];

/* ------------------------------------------------------------------ */
/* Backend                                                             */
/* ------------------------------------------------------------------ */

async function saveProfileRequest(
  form: Form,
  getToken: () => Promise<string | null>,
) {
  await saveBackendProfile(getToken, {
    firstName: form.name,
    lastName: form.surname,
    email: form.email,
  });
}

/* ------------------------------------------------------------------ */
/* Shared styles                                                       */
/* ------------------------------------------------------------------ */

const ui = {
  input:
    "w-full rounded-xl bg-brand-50 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none ring-1 ring-brand-100 transition hover:ring-brand-200 focus:bg-white focus:ring-2 focus:ring-brand-600/50",

  inputError: "!bg-red-50 !ring-red-500/60",

  primaryBtn:
    "flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-50",

  ghostBtn:
    "flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-brand-100 hover:text-brand-800 disabled:cursor-not-allowed disabled:opacity-40",

  panel:
    "rounded-2xl border border-brand-100 bg-white shadow-[0_1px_2px_rgba(38,13,35,0.05),0_8px_24px_-12px_rgba(38,13,35,0.12)]",
};

/* ------------------------------------------------------------------ */
/* Form components                                                     */
/* ------------------------------------------------------------------ */

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-slate-800">
        {label}
      </span>

      {children}

      {error ? (
        <span role="alert" className="mt-1.5 block text-xs font-medium text-red-700">
          {error}
        </span>
      ) : (
        hint && (
          <span className="mt-1.5 block text-xs text-slate-500">{hint}</span>
        )
      )}
    </label>
  );
}

function TextInput({
  error,
  className = "",
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { error?: string }) {
  return (
    <input
      {...props}
      aria-invalid={error ? true : undefined}
      className={`${ui.input} ${error ? ui.inputError : ""} ${className}`}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Streak card                                                         */
/* ------------------------------------------------------------------ */

function StreakCard({ streak }: { streak: number }) {
  const hot = streak >= 3;
  const next = STREAK_MILESTONES.find((m) => m > streak);
  const prev = [...STREAK_MILESTONES].reverse().find((m) => m <= streak) ?? 0;
  const pct = next ? Math.round(((streak - prev) / (next - prev)) * 100) : 100;
  const filledDots = Math.min(streak, 7);

  return (
    <aside className={`${ui.panel} p-6`}>
      <div className="flex items-center gap-3">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${
            hot ? "bg-orange-100" : "bg-brand-100"
          }`}
        >
          <Flame
            size={22}
            className={
              hot
                ? "fill-orange-400 text-orange-500"
                : "fill-amber-300 text-amber-500"
            }
          />
        </span>

        <div>
          <p className="text-xs font-semibold text-slate-500">Review streak</p>
          <p
            className={`text-2xl font-extrabold leading-tight ${
              hot ? "text-orange-600" : "text-brand-700"
            }`}
          >
            {streak} {streak === 1 ? "day" : "days"}
          </p>
        </div>
      </div>

      <div className="mt-5" aria-label={`${filledDots} of the last 7 days reviewed`}>
        <div className="flex gap-1.5">
          {Array.from({ length: 7 }, (_, i) => (
            <span
              key={i}
              className={`h-2 flex-1 rounded-full ${
                i < filledDots
                  ? hot
                    ? "bg-orange-400"
                    : "bg-brand-500"
                  : "bg-brand-100"
              }`}
            />
          ))}
        </div>
        <p className="mt-2 text-xs text-slate-500">Last 7 days</p>
      </div>

      <div className="mt-5 border-t border-brand-100 pt-4">
        {next ? (
          <>
            <div className="flex items-baseline justify-between text-xs">
              <span className="font-semibold text-slate-700">
                Next milestone: {next} days
              </span>
              <span className="text-slate-500">{next - streak} to go</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-brand-100">
              <div
                className="h-full rounded-full bg-brand-600 transition-[width] duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
          </>
        ) : (
          <p className="text-xs font-semibold text-brand-700">
            You've hit every milestone. Keep it going.
          </p>
        )}
      </div>
    </aside>
  );
}



export default function ProfileSettings() {
  const router = useRouter();
  const { getToken, isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();

  // Form state
  const [form, setForm] = useState(INITIAL_FORM);
  const [savedForm, setSavedForm] = useState(INITIAL_FORM);

  // Other state
  const [errors, setErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState(false);
  const [streak, setStreak] = useState(0);

 

  useEffect(() => {
    if (!isLoaded) return;

    if (user) {
      const initialForm = {
        name: user.firstName ?? "",
        surname: user.lastName ?? "",
        email: user.primaryEmailAddress?.emailAddress ?? "",
      };

      setForm(initialForm);
      setSavedForm(initialForm);
    }

    if (!isSignedIn) return;

    let cancelled = false;

    getBackendProfile(getToken)
      .then((profile) => {
        if (cancelled) return;

        const backendForm = {
          name: profile.firstName,
          surname: profile.lastName,
          email: profile.email,
        };

        setForm(backendForm);
        setSavedForm(backendForm);
        setStreak(profile.streak ?? 0);

        return updateBackendStreak(getToken);
      })
      .then((updatedStreak) => {
        if (!cancelled && updatedStreak) {
          setStreak(updatedStreak.streak);
        }
      })
      .catch((error: unknown) => {
        if (!(error instanceof BackendError) || error.status !== 404) {
          console.error("Failed to load profile from backend:", error);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [getToken, isLoaded, isSignedIn, user]);



  const dirty =
    form.name !== savedForm.name ||
    form.surname !== savedForm.surname ||
    form.email !== savedForm.email;

  const setField =
    (key: keyof Form) => (e: ChangeEvent<HTMLInputElement>) => {
      setForm((current) => ({
        ...current,
        [key]: e.target.value,
      }));

      if (errors[key]) {
        setErrors((current) => ({
          ...current,
          [key]: undefined,
        }));
      }
    };

  const validate = () => {
    const next: FormErrors = {};

    if (!form.name.trim()) {
      next.name = "Enter your first name.";
    }

    if (!form.surname.trim()) {
      next.surname = "Enter your surname.";
    }

    if (!form.email.trim()) {
      next.email = "Enter your email.";
    } else if (!EMAIL_RE.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }

    setErrors(next);

    return Object.keys(next).length === 0;
  };



  const handleSave = async (e: FormEvent) => {
    e.preventDefault();

    if (saving) return;

    if (!validate()) {
      return toast.error("Fix the highlighted fields and try again.");
    }

    setSaving(true);

    try {
      const cleaned: Form = {
        name: form.name.trim(),
        surname: form.surname.trim(),
        email: form.email.trim(),
      };

      await saveProfileRequest(cleaned, getToken);

      setForm(cleaned);
      setSavedForm(cleaned);

      toast.success("Changes saved", {
        description: "Your profile has been updated.",
      });
    } catch (error) {
      console.error("Failed to save profile:", error);
      toast.error("Couldn't save your changes. Try again.");
    } finally {
      setSaving(false);
    }
  };


  const handleDiscard = () => {
    setForm(savedForm);
    setErrors({});

    toast("Changes discarded");
  };

  const initials =
    `${savedForm.name.charAt(0)}${savedForm.surname.charAt(0)}`.toUpperCase();
  const emailValid = EMAIL_RE.test(form.email.trim());



  return (
    <main className="min-h-screen bg-brand-50/60 px-4 pb-28 pt-6 font-sans text-slate-900 sm:px-8">
      <Toaster richColors closeButton position="top-right" />

      <form onSubmit={handleSave} noValidate className="mx-auto max-w-5xl">
        {/* Back */}
        <button
          type="button"
          onClick={() => router.back()}
          className="mb-4 flex items-center gap-1.5 rounded-md py-1 pr-2 text-sm font-semibold text-brand-600 transition hover:text-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        >
          <ArrowLeft size={20} />
          Go back
        </button>

        {/* Header */}
        <header>
          <h1 className="flex items-center gap-3 text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
            Profile settings
            <span className="rounded-md bg-brand-600 px-2 py-0.5 text-xs font-bold text-white">
              PRO
            </span>
          </h1>

          <p className="mt-2 max-w-xl text-sm text-slate-500">
            Manage your student profile, academic identity, and study
            preferences.
          </p>
        </header>

        {/* Banner and identity */}
        <div className={`mt-6 overflow-hidden ${ui.panel}`}>
          <div className="relative h-32 bg-linear-to-br from-brand-900 via-brand-700 to-brand-500 sm:h-36">
            <div
              aria-hidden
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                backgroundSize: "18px 18px",
              }}
            />
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4 mt-18 px-6 pb-5 sm:px-8">
            <div className="-mt-12 flex items-end gap-4">
              {/* Avatar */}
              <div
                aria-hidden
                className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-brand-100 text-3xl font-extrabold text-brand-700 ring-4 ring-white"
              >
                {initials || <User size={36} />}
              </div>

              <div className="translate-y-2.5 pb-2">
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-brand-950">
                    {[savedForm.name, savedForm.surname]
                      .filter(Boolean)
                      .join(" ") || "Your name"}
                  </h2>

                  <BadgeCheck size={18} className="text-brand-600" />
                </div>

                <p className="mt-0.5 text-sm text-slate-500">
                  <span className="font-semibold text-brand-600">
                    Pro student
                  </span>
                </p>
              </div>
            </div>

            {/* Streak chip */}
            <div
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${
                streak >= 3
                  ? "bg-orange-50 text-orange-600"
                  : "bg-brand-50 text-brand-700"
              }`}
            >
              <Flame
                size={16}
                className={
                  streak >= 3
                    ? "fill-orange-400 text-orange-500"
                    : "fill-amber-400 text-amber-500"
                }
              />
              {streak} {streak === 1 ? "day" : "days"} streak
            </div>
          </div>
        </div>

        {/* Profile content */}
        <div className="mt-6 grid items-start gap-5 lg:grid-cols-[1fr_300px]">
          <section className={`${ui.panel} p-6 sm:p-8`}>
            <h3 className="text-lg font-bold text-brand-950">
              Academic identity
            </h3>

            <p className="mt-1 max-w-md text-sm leading-relaxed text-slate-500">
              This information powers collaborative study workspaces, lecture
              cohort matching, and institutional note indexing.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="First name" error={errors.name}>
                <TextInput
                  value={form.name}
                  onChange={setField("name")}
                  error={errors.name}
                  placeholder="Enter your first name"
                  autoComplete="given-name"
                />
              </Field>

              <Field label="Surname" error={errors.surname}>
                <TextInput
                  value={form.surname}
                  onChange={setField("surname")}
                  error={errors.surname}
                  placeholder="Enter your surname"
                  autoComplete="family-name"
                />
              </Field>

              <div className="sm:col-span-2">
                <Field
                  label="Academic email / Gmail"
                  hint="We use this for sign-in and account emails."
                  error={errors.email}
                >
                  <div className="relative">
                    <TextInput
                      type="email"
                      className="pr-11"
                      value={form.email}
                      onChange={setField("email")}
                      error={errors.email}
                      placeholder="you@university.edu"
                      autoComplete="email"
                    />

                    <MailCheck
                      size={18}
                      className={`absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors ${
                        emailValid ? "text-brand-600" : "text-slate-300"
                      }`}
                    />
                  </div>
                </Field>
              </div>
            </div>
          </section>
          <StreakCard streak={streak} />
        </div>

        {/* Sticky save bar */}
        <div
          className={`fixed inset-x-0 bottom-20  z-30 ml-64 px-4 pb-4 transition duration-200 sm:px-8 ${
            dirty
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-4 opacity-0"
          }`}
          aria-hidden={!dirty}
        >
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-2xl border border-brand-100 bg-white/95 px-5 py-3 shadow-[0_8px_30px_-6px_rgba(38,13,35,0.25)] backdrop-blur">
            <p className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <span className="h-2 w-2 rounded-full bg-orange-400" />
              You have unsaved changes
            </p>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleDiscard}
                disabled={!dirty || saving}
                tabIndex={dirty ? 0 : -1}
                className={ui.ghostBtn}
              >
                <Undo2 size={15} />
                Discard
              </button>

              <button
                type="submit"
                disabled={saving || !dirty}
                tabIndex={dirty ? 0 : -1}
                className={ui.primaryBtn}
              >
                {saving && <Loader2 size={15} className="animate-spin" />}
                {saving ? "Saving…" : "Save changes"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </main>
  );
}