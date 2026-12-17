'use client';

import {
  Checkbox,
  Field,
  SelectInput,
  TextArea,
  TextInput,
} from '@/component/ui/field';
import Button from '@/component/ui/button';
import { useI18n } from '@/i18n/i18nContext';
import { useForm } from '@tanstack/react-form';
import { useEffect, useRef, useState } from 'react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SampleForm() {
  const { t } = useI18n();
  const [isSent, setIsSent] = useState(false);
  const [invalidCount, setInvalidCount] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);

  const form = useForm({
    defaultValues: { name: '', email: '', project: 'site', message: '', consent: false },
    onSubmit: () => setIsSent(true),
    onSubmitInvalid: () => setInvalidCount((count) => count + 1),
  });

  useEffect(() => {
    if (invalidCount > 0) {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [invalidCount]);

  const required = (value: string) =>
    value.trim() ? undefined : t('styleguide.form.errorRequired');

  return (
    <form
      ref={formRef}
      noValidate
      className="flex max-w-prose flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        setIsSent(false);
        form.handleSubmit();
      }}
    >
      <form.Field name="name" validators={{ onBlur: ({ value }) => required(value), onSubmit: ({ value }) => required(value) }}>
        {(field) => (
          <Field
            id="styleguide-name"
            label={t('styleguide.form.name')}
            hint={t('styleguide.form.nameHint')}
            error={field.state.meta.errors[0]}
            required
          >
            {(control) => (
              <TextInput
                {...control}
                name={field.name}
                autoComplete="name"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
              />
            )}
          </Field>
        )}
      </form.Field>
      <form.Field
        name="email"
        validators={{
          onSubmit: ({ value }) =>
            EMAIL_PATTERN.test(value) ? undefined : t('styleguide.form.errorEmail'),
        }}
      >
        {(field) => (
          <Field
            id="styleguide-email"
            label={t('styleguide.form.email')}
            error={field.state.meta.errors[0]}
            required
          >
            {(control) => (
              <TextInput
                {...control}
                type="email"
                name={field.name}
                autoComplete="email"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
              />
            )}
          </Field>
        )}
      </form.Field>
      <form.Field name="project">
        {(field) => (
          <Field id="styleguide-project" label={t('styleguide.form.project')}>
            {(control) => (
              <SelectInput
                {...control}
                name={field.name}
                value={field.state.value}
                onChange={(event) => field.handleChange(event.target.value)}
              >
                <option value="site">{t('styleguide.form.projectSite')}</option>
                <option value="app">{t('styleguide.form.projectApp')}</option>
              </SelectInput>
            )}
          </Field>
        )}
      </form.Field>
      <form.Field name="message">
        {(field) => (
          <Field id="styleguide-message" label={t('styleguide.form.message')}>
            {(control) => (
              <TextArea
                {...control}
                name={field.name}
                value={field.state.value}
                onChange={(event) => field.handleChange(event.target.value)}
              />
            )}
          </Field>
        )}
      </form.Field>
      <form.Field
        name="consent"
        validators={{
          onSubmit: ({ value }) => (value ? undefined : t('styleguide.form.errorRequired')),
        }}
      >
        {(field) => (
          <Checkbox
            id="styleguide-consent"
            name={field.name}
            label={t('styleguide.form.consent')}
            error={field.state.meta.errors[0]}
            required
            checked={field.state.value}
            onChange={(event) => field.handleChange(event.target.checked)}
          />
        )}
      </form.Field>
      <div className="flex flex-col gap-3">
        <Button type="submit">{t('styleguide.form.submit')}</Button>
        <p className="text-caption text-fg-muted">{t('styleguide.form.notice')}</p>
        {isSent ? (
          <p role="status" className="text-caption font-medium text-support">
            {t('styleguide.form.sent')}
          </p>
        ) : null}
      </div>
    </form>
  );
}
