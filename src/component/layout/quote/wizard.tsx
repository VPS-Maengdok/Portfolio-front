'use client';

import Button from '@/component/ui/button';
import { Checkbox, Field, TextArea, TextInput } from '@/component/ui/field';
import TextLink from '@/component/ui/textLink';
import WizardSteps from '@/component/ui/wizardSteps';
import {
  requestQuoteEstimate,
  submitQuote,
} from '@/service/api/quote.api';
import { BrowserPostResult } from '@/service/browserApi';
import {
  QUOTE_CONSENT_VERSION,
  QuoteCreated,
  QuoteEstimate,
  QuoteRequest,
} from '@/types/api/quote.type';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import QuoteAlert, { QuoteAlertState } from './alerts';
import { defaultChoice, QuoteCatalog } from './catalog';
import EstimateResult from './estimateResult';
import OptionGrid from './optionGrid';
import {
  fieldOfPath,
  QuoteField,
  QuoteProblem,
  readViolations,
  validateContact,
  validateMessage,
  violationMessageKey,
} from './problems';
import StepNav from './stepNav';
import { useFormToken } from './useFormToken';

export type QuoteMode = 'detailed' | 'question';

type Status = 'idle' | 'estimating' | 'sending' | 'success';

const STEP_TYPE = 0;
const STEP_FEATURES = 1;
const STEP_OPTIONS = 2;
const STEP_ESTIMATE = 3;
const STEP_CONTACT_DETAILED = 4;
const STEP_MESSAGE_QUESTION = 0;
const STEP_CONTACT_QUESTION = 1;

const isEstimate = (value: unknown): value is QuoteEstimate => {
  const estimate = value as Partial<QuoteEstimate> | null;
  return (
    typeof estimate?.low === 'number' &&
    typeof estimate.high === 'number' &&
    typeof estimate.weeksMin === 'number' &&
    typeof estimate.weeksMax === 'number' &&
    typeof estimate.catalogHash === 'string' &&
    Array.isArray(estimate.lines)
  );
};

type QuoteWizardProps = {
  mode: QuoteMode;
  catalog: QuoteCatalog | null;
};

export default function QuoteWizard({ mode, catalog }: QuoteWizardProps) {
  const t = useTranslations('quote');
  const locale = useLocale();
  const tokens = useFormToken();
  const body = useRef<HTMLDivElement>(null);
  const lastAction = useRef<'estimate' | 'send'>('send');
  const sendLock = useRef(false);

  const freshState = () => ({
    step: 0,
    type: '',
    features: [] as string[],
    complexity: defaultChoice(catalog?.complexities ?? []),
    delay: defaultChoice(catalog?.delays ?? []),
    name: '',
    email: '',
    message: '',
    consent: false,
    website: '',
  });

  const [form, setForm] = useState(freshState);
  const [status, setStatus] = useState<Status>('idle');
  const [estimate, setEstimate] = useState<QuoteEstimate | null>(null);
  const [alert, setAlert] = useState<QuoteAlertState | null>(null);
  const [problems, setProblems] = useState<QuoteProblem[]>([]);
  const [cooldown, setCooldown] = useState(0);
  const [reference, setReference] = useState<string | null>(null);
  const [focusTick, setFocusTick] = useState(0);
  const [confirming, setConfirming] = useState(false);

  const isDetailed = mode === 'detailed';
  const contactStep = isDetailed ? STEP_CONTACT_DETAILED : STEP_CONTACT_QUESTION;
  const busy = status === 'estimating' || status === 'sending';

  useEffect(() => {
    if (focusTick === 0) return;
    const root = body.current;
    if (!root) return;
    const target =
      root.querySelector<HTMLElement>('[aria-invalid="true"]') ??
      root.querySelector<HTMLElement>('[data-focus-target]') ??
      root;
    target.focus();
  }, [focusTick]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const refocus = () => setFocusTick((tick) => tick + 1);

  const update = (patch: Partial<ReturnType<typeof freshState>>) =>
    setForm((previous) => ({ ...previous, ...patch }));

  const clearProblem = (field: QuoteField) =>
    setProblems((previous) => previous.filter((item) => item.field !== field));

  const problemOf = (field: QuoteField) =>
    problems.find((item) => item.field === field)?.message;

  const goTo = (step: number) => {
    setProblems([]);
    setAlert(null);
    update({ step });
    refocus();
  };

  const alertOf = (
    result: Extract<BrowserPostResult<unknown>, { ok: false }>,
  ): QuoteAlertState => {
    if (result.status === 429) {
      setCooldown(result.retryAfter ?? 0);
      return { kind: 'rateLimited', retryAfter: result.retryAfter };
    }
    if (result.status === null) return { kind: 'network' };
    if (result.status >= 500) return { kind: 'unavailable' };
    if (result.status === 422) {
      switch (result.key) {
        case 'quote.token_too_early':
          tokens.renew();
          return { kind: 'tokenTooEarly' };
        case 'quote.token_expired':
          tokens.renew();
          return { kind: 'tokenExpired' };
        case 'quote.token_invalid':
          tokens.renew();
          return { kind: 'tokenInvalid' };
        case 'quote.option_unavailable':
          return { kind: 'optionUnavailable' };
        default:
          return { kind: 'validationFailed' };
      }
    }
    return { kind: 'generic' };
  };

  const runEstimate = async () => {
    lastAction.current = 'estimate';
    setProblems([]);
    setAlert(null);
    setEstimate(null);
    setStatus('estimating');
    update({ step: STEP_ESTIMATE });
    refocus();

    const result = await requestQuoteEstimate(locale, {
      type: form.type,
      complexity: form.complexity,
      delay: form.delay,
      features: form.features,
    });

    if (result.ok && isEstimate(result.data)) {
      setEstimate(result.data);
    } else {
      setAlert(result.ok ? { kind: 'generic' } : alertOf(result));
    }
    setStatus('idle');
    refocus();
  };

  const applyViolations = (data: unknown) => {
    const violations = readViolations(data);
    if (violations.length === 0) {
      setAlert({ kind: 'validationFailed' });
      return;
    }
    const found = violations.map((violation) => ({
      field: fieldOfPath(violation.path),
      message: t(violationMessageKey(violation.key)),
    }));
    setProblems(found);
    if (!isDetailed && found.some((item) => item.field === 'message')) {
      update({ step: STEP_MESSAGE_QUESTION });
    }
  };

  const performSend = async () => {
    lastAction.current = 'send';
    const found = [
      ...validateMessage(form.message, t),
      ...validateContact(form, t),
    ];
    if (found.length > 0) {
      setProblems(found);
      if (!isDetailed && found.some((item) => item.field === 'message')) {
        update({ step: STEP_MESSAGE_QUESTION });
      }
      refocus();
      return;
    }
    if (isDetailed && !estimate) {
      setAlert({ kind: 'generic' });
      refocus();
      return;
    }

    setProblems([]);
    setAlert(null);
    setStatus('sending');
    refocus();

    const formToken = await tokens.waitForToken();
    if (!formToken) {
      tokens.renew();
      setAlert({ kind: 'network' });
      setStatus('idle');
      refocus();
      return;
    }

    const contact = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
      locale,
      consent: true,
      consentVersion: QUOTE_CONSENT_VERSION,
      formToken,
      website: form.website,
    };
    const request: QuoteRequest =
      isDetailed && estimate
        ? {
            ...contact,
            type: 'detailed',
            selection: {
              type: form.type,
              complexity: form.complexity,
              delay: form.delay,
              features: form.features,
            },
            catalogHash: estimate.catalogHash,
          }
        : { ...contact, type: 'question' };

    const result = await submitQuote(request);

    if (result.ok) {
      const created = result.data as Partial<QuoteCreated> | null;
      setReference(
        typeof created?.reference === 'string' ? created.reference : null,
      );
      setForm(freshState());
      setEstimate(null);
      setStatus('success');
      tokens.renew();
      refocus();
      return;
    }

    if (result.status === 409 && isEstimate(result.data) && estimate) {
      setAlert({ kind: 'priceChanged', previous: estimate, current: result.data });
      setEstimate(result.data);
      tokens.renew();
    } else if (result.status === 422 && result.key === 'error.validation_failed') {
      applyViolations(result.data);
    } else {
      setAlert(alertOf(result));
    }
    setStatus('idle');
    refocus();
  };

  const send = async () => {
    if (sendLock.current) return;
    sendLock.current = true;
    try {
      await performSend();
    } finally {
      sendLock.current = false;
      setConfirming(false);
    }
  };

  const confirmPrice = () => {
    setConfirming(true);
    send();
  };

  const next = () => {
    if (isDetailed) {
      if (form.step === STEP_TYPE) {
        if (!form.type) {
          setProblems([{ field: 'type', message: t('typeRequired') }]);
          refocus();
          return;
        }
        goTo(STEP_FEATURES);
        return;
      }
      if (form.step === STEP_FEATURES) {
        goTo(STEP_OPTIONS);
        return;
      }
      if (form.step === STEP_OPTIONS) {
        runEstimate();
        return;
      }
      goTo(STEP_CONTACT_DETAILED);
      return;
    }
    const found = validateMessage(form.message, t);
    if (found.length > 0) {
      setProblems(found);
      refocus();
      return;
    }
    goTo(STEP_CONTACT_QUESTION);
  };

  const retry = () => {
    if (lastAction.current === 'estimate') runEstimate();
    else send();
  };

  const reset = () => {
    setForm(freshState());
    setStatus('idle');
    setReference(null);
    setProblems([]);
    setAlert(null);
    refocus();
  };

  const toggleFeature = (code: string, checked: boolean) =>
    update({
      features: checked
        ? [...form.features, code]
        : form.features.filter((item) => item !== code),
    });

  const selectedChoices = catalog
    ? [
        ...catalog.types.filter((choice) => choice.code === form.type),
        ...catalog.features.filter((choice) =>
          form.features.includes(choice.code),
        ),
        ...catalog.complexities.filter(
          (choice) => choice.code === form.complexity,
        ),
        ...catalog.delays.filter((choice) => choice.code === form.delay),
      ]
    : [];
  const selectedExample = selectedChoices.some((choice) => choice.isExample);

  const stepLabels = t.raw(isDetailed ? 'stepsEstimate' : 'stepsQuestion') as string[];
  const steps = stepLabels.map((label, index) => ({ id: `step-${index}`, label }));
  const tokenPending = !tokens.ready && !tokens.failed;
  const sendBlocked = busy || !tokens.ready || cooldown > 0;

  const summary =
    problems.length > 0 ? (
      <div
        role="alert"
        tabIndex={-1}
        data-focus-target=""
        className="flex max-w-prose flex-col gap-2 border border-border border-s-4 border-s-accent bg-surface-raised p-5"
      >
        <h2 className="m-0 text-body font-semibold">{t('validationSummary')}</h2>
        <ul className="m-0 list-disc ps-5 text-fg-muted">
          {problems.map((item, index) => (
            <li key={`${item.field ?? 'form'}-${index}`}>{item.message}</li>
          ))}
        </ul>
      </div>
    ) : null;

  const alertView = alert ? (
    <QuoteAlert
      alert={alert}
      busy={busy}
      cooldown={cooldown > 0}
      onRetry={retry}
      onConfirmPrice={confirmPrice}
    />
  ) : null;

  const loading = (text: string) => (
    <div role="status" aria-busy="true" className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="size-5 animate-spin rounded-full border-2 border-border border-t-highlight motion-reduce:animate-none"
      />
      <span>{text}</span>
    </div>
  );

  const stepNav = (label: string, disabled = busy) => (
    <StepNav
      first={form.step === 0}
      busy={busy}
      label={label}
      disabled={disabled}
      onBack={() => goTo(form.step - 1)}
      onNext={form.step === contactStep ? send : next}
    />
  );

  const contactFields = (
    <div className="flex flex-col gap-4">
      <fieldset className="m-0 flex min-w-0 flex-col gap-4 border-0 p-0">
        <legend className="mb-4 font-display text-[1.5rem] leading-[1.1] text-fg [&:lang(ko)]:leading-[1.3]">
          {t('contactLegend')}
        </legend>
        {isDetailed ? (
          <Field
            id="quote-message"
            label={t('messageDetailed')}
            error={problemOf('message')}
            required
          >
            {(control) => (
              <TextArea
                {...control}
                name="message"
                rows={6}
                value={form.message}
                onChange={(event) => {
                  update({ message: event.target.value });
                  clearProblem('message');
                }}
              />
            )}
          </Field>
        ) : null}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            id="quote-name"
            label={t('name')}
            error={problemOf('name')}
            required
          >
            {(control) => (
              <TextInput
                {...control}
                name="name"
                autoComplete="name"
                value={form.name}
                onChange={(event) => {
                  update({ name: event.target.value });
                  clearProblem('name');
                }}
              />
            )}
          </Field>
          <Field
            id="quote-email"
            label={t('email')}
            error={problemOf('email')}
            required
          >
            {(control) => (
              <TextInput
                {...control}
                type="email"
                name="email"
                autoComplete="email"
                value={form.email}
                onChange={(event) => {
                  update({ email: event.target.value });
                  clearProblem('email');
                }}
              />
            )}
          </Field>
        </div>
        <Checkbox
          id="quote-consent"
          className="mt-1"
          inputClassName="accent-highlight"
          name="consent"
          label={
            <>
              {t('consent')} {t('retention')}{' '}
              <TextLink href="/privacy" target="_blank" rel="noopener noreferrer">
                {t('privacyLink')}
                <span className="sr-only"> {t('newTab')}</span>
              </TextLink>
            </>
          }
          error={problemOf('consent')}
          required
          checked={form.consent}
          onChange={(event) => {
            update({ consent: event.target.checked });
            clearProblem('consent');
          }}
        />
      </fieldset>
      <div
        aria-hidden="true"
        inert
        className="absolute start-[-10000px] top-0 h-px w-px overflow-hidden"
      >
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(event) => update({ website: event.target.value })}
        />
      </div>
    </div>
  );

  let content;

  if (status === 'success') {
    content = (
      <div
        role="status"
        tabIndex={-1}
        data-focus-target=""
        className="flex max-w-prose flex-col items-start gap-4"
      >
        <h2 className="m-0 font-display text-[1.9rem] leading-[1.1] [&:lang(ko)]:leading-[1.3]">
          {t(isDetailed ? 'successDetailedTitle' : 'successQuestionTitle')}
        </h2>
        <p className="m-0">
          {t(isDetailed ? 'successDetailedText' : 'successQuestionText')}
        </p>
        {reference ? (
          <p className="m-0 font-semibold text-fg">
            {t('reference', { reference })}
          </p>
        ) : null}
        {isDetailed ? (
          <p className="m-0 border-s-2 border-highlight ps-3 text-fg-muted">
            {t('indicative')}
          </p>
        ) : null}
        <Button variant="secondary" onClick={reset}>
          {t('reset')}
        </Button>
      </div>
    );
  } else if (status === 'sending') {
    content = loading(confirming && !tokens.ready ? t('confirmingPrice') : t('sending'));
  } else if (!isDetailed && form.step === STEP_MESSAGE_QUESTION) {
    content = (
      <>
        {summary}
        <fieldset className="m-0 flex min-w-0 flex-col gap-4 border-0 p-0">
          <legend className="mb-4 font-display text-[1.5rem] leading-[1.1] text-fg [&:lang(ko)]:leading-[1.3]">
            {t('questionLegend')}
          </legend>
          <Field
            id="quote-message"
            label={t('messageQuestion')}
            error={problemOf('message')}
            required
          >
            {(control) => (
              <TextArea
                {...control}
                name="message"
                rows={8}
                value={form.message}
                onChange={(event) => {
                  update({ message: event.target.value });
                  clearProblem('message');
                }}
              />
            )}
          </Field>
        </fieldset>
        {stepNav(t('next'))}
      </>
    );
  } else if (form.step === contactStep) {
    content = (
      <>
        {alertView}
        {tokens.failed && alert?.kind !== 'network' ? (
          <QuoteAlert
            alert={{ kind: 'network' }}
            busy={false}
            cooldown={false}
            onRetry={tokens.renew}
            onConfirmPrice={send}
          />
        ) : null}
        {summary}
        {isDetailed ? (
          <>
            <h2 className="m-0 font-display text-[1.9rem] leading-[1.1] [&:lang(ko)]:leading-[1.3]">
              {t('sendTitle')}
            </h2>
            <p className="m-0 border-s-2 border-highlight ps-3 text-fg">
              {t('indicative')}
            </p>
            <p className="m-0 text-fg-muted">
              {t('sendLead')} {t('emailNote')}
            </p>
          </>
        ) : null}
        {contactFields}
        {stepNav(t('send'), sendBlocked)}
        {tokenPending ? (
          <p className="m-0 text-caption text-fg-muted">
            {t('tokenWait')}
          </p>
        ) : null}
      </>
    );
  } else if (!catalog) {
    content = null;
  } else if (form.step === STEP_TYPE) {
    content = (
      <>
        {summary}
        <OptionGrid
          name="type"
          legend={t('typeLegend')}
          choices={catalog.types}
          selected={form.type ? [form.type] : []}
          error={problemOf('type')}
          errorId="quote-type-error"
          onToggle={(code) => {
            update({ type: code });
            clearProblem('type');
          }}
        />
        {stepNav(t('next'))}
      </>
    );
  } else if (form.step === STEP_FEATURES) {
    content = (
      <>
        <OptionGrid
          name="features"
          legend={t('featuresLegend')}
          hint={t('featuresHint')}
          choices={catalog.features}
          selected={form.features}
          multiple
          onToggle={toggleFeature}
        />
        {stepNav(t('next'))}
      </>
    );
  } else if (form.step === STEP_OPTIONS) {
    content = (
      <>
        {alertView}
        <OptionGrid
          name="complexity"
          legend={t('complexityLegend')}
          choices={catalog.complexities}
          selected={[form.complexity]}
          onToggle={(code) => update({ complexity: code })}
        />
        <OptionGrid
          name="delay"
          legend={t('delayLegend')}
          choices={catalog.delays}
          selected={[form.delay]}
          onToggle={(code) => update({ delay: code })}
        />
        {stepNav(t('getEstimate'), busy || cooldown > 0)}
      </>
    );
  } else {
    content = (
      <>
        {status === 'estimating' ? loading(t('estimating')) : null}
        {alertView}
        <div>
          {estimate && status !== 'estimating' ? (
            <EstimateResult
              estimate={estimate}
              isExample={selectedExample}
            />
          ) : null}
          {stepNav(t('toSend'), busy || !estimate)}
        </div>
      </>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      {status === 'success' ? null : (
        <WizardSteps
          steps={steps}
          current={form.step}
          label={t('progress')}
          doneLabel={t('stepDone')}
        />
      )}
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (form.step === contactStep && status === 'idle' && !sendBlocked) {
            send();
          }
        }}
        className="relative"
      >
        <div
          ref={body}
          tabIndex={-1}
          className="flex flex-col gap-6 focus:outline-none"
        >
          {content}
        </div>
      </form>
    </div>
  );
}
