'use client';

import Link from 'next/link';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  CreditCard,
  Crown,
  GraduationCap,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@clerk/nextjs';
import { pricingTiers } from '../types/assets';
import {
  createPaystackPayment,
  getBillingStatus,
  unsubscribePaystack,
  verifyPaystackPayment,
  type BillingStatus,
  type PaystackVerification,
} from '../../lib/backend';

const tierIcons = {
  PERSONAL: Sparkles,
  STUDENT: GraduationCap,
  PREMIUM: Crown,
} as const;

const PLAN_RANK: Record<string, number> = {
  personal: 0,
  student: 1,
  premium: 2,
};

const formatDate = (iso: string | null) => {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('en-ZA', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const statusBadgeClass = (status: string) => {
  if (status === 'complete' || status === 'success' || status === 'active') {
    return 'bg-green-100 text-green-800 border-green-200';
  }
  if (status === 'pending' || status === 'past_due') {
    return 'bg-amber-100 text-amber-800 border-amber-200';
  }
  if (status === 'cancelled') {
    return 'bg-gray-100 text-gray-800 border-gray-200';
  }
  return 'bg-brand-100 text-brand-800 border-brand-200';
};

export default function PricingBilling() {
  const { getToken, isSignedIn } = useAuth();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [verifiedPayment, setVerifiedPayment] =
    useState<PaystackVerification | null>(null);
  const [billing, setBilling] = useState<BillingStatus | null>(null);
  const [loadingBilling, setLoadingBilling] = useState(false);
  const [confirmUnsubscribe, setConfirmUnsubscribe] = useState(false);
  const [unsubscribing, setUnsubscribing] = useState(false);
  const [cancelledNotice, setCancelledNotice] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [needsSignIn, setNeedsSignIn] = useState(false);

  const loadBilling = useCallback(async () => {
    if (!isSignedIn) {
      setBilling(null);
      return;
    }
    setLoadingBilling(true);
    try {
      const data = await getBillingStatus(getToken);
      setBilling(data);
    } catch (err) {
      console.error('Could not load billing status:', err);
    } finally {
      setLoadingBilling(false);
    }
  }, [getToken, isSignedIn]);

  useEffect(() => {
    void loadBilling();
  }, [loadBilling]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const status = params.get('status');
    const reference = params.get('reference') || params.get('trxref');

    if (!reference && !status) return;

    if (status === 'cancelled' || status === 'failed') {
      setError(
        'Your checkout was cancelled before completion. No charge was made.',
      );
      window.history.replaceState({}, '', '/pricing-billing');
      return;
    }

    if (!reference) return;

    if (!isSignedIn) {
      setNeedsSignIn(true);
      setError('Please sign in so we can verify and activate your subscription.');
      return;
    }

    let active = true;
    setVerifying(true);
    setError(null);

    verifyPaystackPayment(getToken, reference)
      .then((result) => {
        if (!active) return;
        if (result.status === 'success') {
          setVerifiedPayment(result);
          setCancelledNotice(false);
          setError(null);
          void loadBilling();
        } else {
          setError(
            result.message ||
              `Payment status is "${result.status}". No subscription was activated.`,
          );
          void loadBilling();
        }
      })
      .catch((err) => {
        if (!active) return;
        setError(
          err instanceof Error ? err.message : 'Could not verify payment',
        );
      })
      .finally(() => {
        if (!active) return;
        setVerifying(false);
        window.history.replaceState({}, '', '/pricing-billing');
      });

    return () => {
      active = false;
    };
  }, [getToken, isSignedIn, loadBilling]);

  const handleSubscribe = async (planId: string) => {
    if (planId === 'personal') {
      window.location.href = '/dashboard';
      return;
    }
    if (!isSignedIn) {
      setNeedsSignIn(true);
      setError('Please sign in first to subscribe to a plan.');
      return;
    }

    setNeedsSignIn(false);
    setError(null);
    setVerifiedPayment(null);
    setCancelledNotice(false);
    setLoadingPlan(planId);
    try {
      const response = await createPaystackPayment(getToken, planId);

      if (!response?.authorizationUrl) {
        throw new Error('Invalid payment response from server');
      }

      window.location.href = response.authorizationUrl;
    } catch (err) {
      console.error('Payment error:', err);
      setError(err instanceof Error ? err.message : 'Could not start payment');
      setLoadingPlan(null);
    }
  };

  const handleUnsubscribe = async () => {
    setUnsubscribing(true);
    setError(null);
    try {
      const updated = await unsubscribePaystack(getToken);
      setBilling(updated);
      setConfirmUnsubscribe(false);
      setVerifiedPayment(null);
      setCancelledNotice(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not cancel subscription',
      );
    } finally {
      setUnsubscribing(false);
    }
  };

  const activePlanId =
    billing?.subscriptionStatus === 'active' ? billing.plan : 'personal';
  const activeRank = PLAN_RANK[activePlanId] ?? 0;
  const hasPaidActivePlan =
    isSignedIn &&
    billing?.subscriptionStatus === 'active' &&
    billing.plan !== 'personal';
  const nextRenewal = formatDate(billing?.nextPaymentDate ?? null);

  return (
    <section className="flex min-h-screen w-full flex-col bg-brand-50 py-14 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.18em] text-brand-600">
            Pricing &amp; Billing
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-brand-900 sm:text-4xl">
            Simple monthly plans for your certification prep
          </h2>
          <p className="mt-4 text-base leading-relaxed text-brand-800/80">
            Start free or subscribe monthly in ZAR via Paystack. You can
            upgrade or unsubscribe at any time.
          </p>
        </div>

        {/* Current plan summary */}
        {isSignedIn && (
          <div className="mb-8 rounded-2xl border border-brand-200 bg-white px-5 py-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-brand-600">
                    Your current plan
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-base font-semibold text-brand-900">
                      {loadingBilling && !billing
                        ? 'Checking subscription...'
                        : billing?.planName || 'Personal (Free)'}
                    </p>
                    {hasPaidActivePlan && nextRenewal && (
                      <span className="text-xs text-brand-700/75">
                        · Next billing: {nextRenewal}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${statusBadgeClass(
                    billing?.subscriptionStatus || 'free',
                  )}`}
                >
                  {billing?.subscriptionStatus === 'active'
                    ? 'Active'
                    : billing?.subscriptionStatus === 'cancelled'
                      ? 'Cancelled'
                      : billing?.subscriptionStatus === 'past_due'
                        ? 'Past Due'
                        : 'Free Tier'}
                </span>

                {hasPaidActivePlan && !confirmUnsubscribe && (
                  <button
                    type="button"
                    onClick={() => setConfirmUnsubscribe(true)}
                    disabled={unsubscribing || loadingPlan !== null}
                    className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50 disabled:opacity-60"
                  >
                    Unsubscribe
                  </button>
                )}
              </div>
            </div>

            {hasPaidActivePlan && confirmUnsubscribe && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
                <p>
                  Stop monthly billing and return to the Free Personal plan? You
                  won&apos;t be charged again.
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmUnsubscribe(false)}
                    disabled={unsubscribing}
                    className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    Keep Plan
                  </button>
                  <button
                    type="button"
                    onClick={handleUnsubscribe}
                    disabled={unsubscribing}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-red-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-800 disabled:opacity-60"
                  >
                    {unsubscribing && (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    )}
                    {unsubscribing ? 'Cancelling...' : 'Confirm Unsubscribe'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Payment status banners */}
        {verifying && (
          <div
            role="status"
            className="mb-8 flex items-center gap-3 rounded-2xl border border-brand-200 bg-white p-4 text-brand-900 shadow-sm"
          >
            <Loader2 className="h-5 w-5 shrink-0 animate-spin text-brand-600" />
            <div>
              <p className="text-sm font-semibold">
                Verifying your Paystack subscription...
              </p>
              <p className="text-xs text-brand-700/80">
                Please wait a moment while we confirm your payment and activate
                your plan.
              </p>
            </div>
          </div>
        )}

        {verifiedPayment && (
          <div
            role="status"
            className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-green-300 bg-green-50 p-5 text-green-900 shadow-sm"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-green-600" />
              <div>
                <p className="text-base font-semibold">
                  Subscription active! {verifiedPayment.planName} is now live.
                </p>
                <p className="mt-1 text-sm text-green-800">
                  Paid{' '}
                  <span className="font-semibold">
                    {verifiedPayment.currency ?? 'ZAR'}{' '}
                    {verifiedPayment.amount} / month
                  </span>{' '}
                  · Reference:{' '}
                  <code className="rounded bg-green-100 px-1.5 py-0.5 text-xs">
                    {verifiedPayment.reference}
                  </code>
                </p>
              </div>
            </div>
            <Link
              href="/dashboard"
              className="rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-800"
            >
              Go to Dashboard
            </Link>
          </div>
        )}

        {cancelledNotice && (
          <div
            role="status"
            className="mb-8 flex items-start gap-3 rounded-2xl border border-brand-200 bg-white p-4 text-brand-900 shadow-sm"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
            <div>
              <p className="text-sm font-semibold">
                You have been unsubscribed.
              </p>
              <p className="mt-0.5 text-xs text-brand-800/80">
                Your Paystack subscription has been disabled and you will not be
                billed again. You can re-subscribe at any time.
              </p>
            </div>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-900"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <p className="text-sm font-medium">{error}</p>
            </div>
            {needsSignIn && (
              <Link
                href="/auth/signin"
                className="rounded-lg bg-red-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-800"
              >
                Sign in to continue
              </Link>
            )}
          </div>
        )}

        {/* Pricing columns */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-4">
          {pricingTiers.map((tier, index) => {
            const isFeatured = index === 1;
            const Icon =
              tierIcons[tier.tier as keyof typeof tierIcons] ?? Sparkles;
            const tierRank = PLAN_RANK[tier.id] ?? 0;
            const isCurrentPlan = isSignedIn && activePlanId === tier.id;
            const isIncludedInHigherPlan =
              isSignedIn && activeRank > tierRank && tier.id !== 'personal';

            let buttonText = tier.buttonLabel;
            if (loadingPlan === tier.id) {
              buttonText = 'REDIRECTING TO PAYSTACK...';
            } else if (isCurrentPlan && tier.id !== 'personal') {
              buttonText = 'CURRENT PLAN';
            } else if (isCurrentPlan && tier.id === 'personal') {
              buttonText = 'GO TO DASHBOARD';
            } else if (isIncludedInHigherPlan) {
              buttonText = 'INCLUDED IN YOUR PLAN';
            } else if (
              isSignedIn &&
              activePlanId === 'student' &&
              tier.id === 'premium'
            ) {
              buttonText = 'UPGRADE TO PREMIUM';
            }

            const isDisabled =
              loadingPlan !== null ||
              verifying ||
              unsubscribing ||
              (isCurrentPlan && tier.id !== 'personal') ||
              isIncludedInHigherPlan;

            return (
              <div
                key={tier.id}
                className={`flex flex-col rounded-2xl border p-6 sm:p-8 ${
                  isFeatured
                    ? 'border-brand-600 bg-brand-600 text-white shadow-xl lg:-my-4 lg:py-12'
                    : 'border-brand-200 bg-white text-brand-900'
                }`}
              >
                {/* Plan header */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        isFeatured
                          ? 'bg-white/15 text-white'
                          : 'bg-brand-100 text-brand-600'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>

                    <h3
                      className={`text-sm font-semibold uppercase tracking-widest ${
                        isFeatured ? 'text-brand-100' : 'text-brand-600'
                      }`}
                    >
                      {tier.tier}
                    </h3>
                  </div>

                  {isCurrentPlan ? (
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        isFeatured
                          ? 'bg-white text-brand-700'
                          : 'bg-green-100 text-green-800'
                      }`}
                    >
                      Active
                    </span>
                  ) : (
                    isFeatured && (
                      <span className="hidden rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white sm:inline-block">
                        Popular
                      </span>
                    )
                  )}
                </div>

                {/* Price */}
                <div className="mt-6 sm:mt-7">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-semibold sm:text-4xl">
                      {tier.price}
                    </span>
                    <span
                      className={`text-sm ${
                        isFeatured ? 'text-brand-100' : 'text-brand-700/70'
                      }`}
                    >
                      {tier.billing}
                    </span>
                  </div>
                  <p
                    className={`mt-2 text-xs ${
                      isFeatured ? 'text-brand-100' : 'text-brand-700/70'
                    }`}
                  >
                    {tier.description}
                  </p>
                </div>

                {/* Divider */}
                <div
                  className={`my-6 h-px w-full sm:my-8 ${
                    isFeatured ? 'bg-white/20' : 'bg-brand-200'
                  }`}
                />

                {/* Features */}
                <ul className="flex-1 space-y-4">
                  {tier.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-start gap-3 text-sm leading-relaxed"
                    >
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isFeatured ? 'text-brand-100' : 'text-brand-500'
                        }`}
                      />
                      <span
                        className={
                          isFeatured ? 'text-brand-50' : 'text-brand-800'
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <button
                  type="button"
                  onClick={() => handleSubscribe(tier.id)}
                  disabled={isDisabled}
                  className={`mt-8 w-full rounded-lg px-4 py-3 text-sm font-semibold transition-colors sm:mt-10 disabled:cursor-not-allowed disabled:opacity-65 ${
                    isFeatured
                      ? 'bg-white text-brand-700 hover:bg-brand-100'
                      : 'border border-brand-300 text-brand-700 hover:border-brand-500 hover:bg-brand-50'
                  }`}
                >
                  {buttonText}
                </button>
              </div>
            );
          })}
        </div>

        {/* How checkout works */}
        <div className="mt-12 grid grid-cols-1 gap-4 rounded-2xl border border-brand-200 bg-white p-6 shadow-sm sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
            <div>
              <h3 className="text-sm font-semibold text-brand-900">
                1. Secure Paystack Card Checkout
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-brand-800/75">
                Clicking a paid plan redirects you to Paystack&apos;s encrypted
                checkout page. Card payments in ZAR are supported.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <RefreshCw className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
            <div>
              <h3 className="text-sm font-semibold text-brand-900">
                2. Monthly Billing, Unsubscribe Anytime
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-brand-800/75">
                Paid plans renew automatically every month. You can click{' '}
                <strong>Unsubscribe</strong> above at any time to stop future
                charges.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
            <div>
              <h3 className="text-sm font-semibold text-brand-900">
                3. Instant Verification &amp; Activation
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-brand-800/75">
                Once Paystack confirms your payment, you return here and your
                subscription activates automatically.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
