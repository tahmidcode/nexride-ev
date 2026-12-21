'use client';

import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, ChevronDown, Loader2 } from 'lucide-react';
import { todayISO } from '@/lib/format';

const RULES = {
  email: [/^\S+@\S+\.\S+$/, 'Enter a valid email address'],
  mobile: [/^[6-9]\d{9}$/, 'Enter a 10-digit Indian mobile number'],
  pin: [/^[1-9]\d{5}$/, 'Enter a 6-digit PIN code'],
  password: [/^(?=.*[A-Za-z])(?=.*\d).{8,}$/, 'Use 8+ characters with at least one letter and one number'],
  date: [/^\d{4}-\d{2}-\d{2}$/, 'Choose a valid date'],
  time: [/^([01]\d|2[0-3]):[0-5]\d$/, 'Choose a valid time'],
};

const AUTOCOMPLETE = {
  name: 'name',
  email: 'email',
  mobile: 'tel',
  address: 'street-address',
  city: 'address-level2',
  state: 'address-level1',
  pin: 'postal-code',
};

function optionValue(option) {
  return typeof option === 'string' ? option : option.value;
}
function optionLabel(option) {
  return typeof option === 'string' ? option : option.label;
}

/**
 * Accessible, client-validated form used for checkout, bookings, contact and
 * account flows. `fields` is an array of field descriptors:
 * { name, label, type, placeholder, options, half, optional, autoComplete, rows, min }
 */
export default function Form({ fields, submit, label = 'Submit', className = '', id }) {
  const uid = useId();
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map((f) => [f.name, f.defaultValue ?? '']))
  );
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);

  const setValue = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    for (const field of fields) {
      const raw = values[field.name] ?? '';
      const value = typeof raw === 'string' ? raw.trim() : raw;
      if (field.optional && !value) continue;
      if (!value) {
        next[field.name] = 'This field is required';
        continue;
      }
      if (field.type === 'select') {
        const allowed = (field.options || []).map(optionValue);
        if (!allowed.includes(value)) next[field.name] = 'Choose an option from the list';
        continue;
      }
      if (String(value).length > 500) {
        next[field.name] = 'Please keep this under 500 characters';
        continue;
      }
      const rule = field.rule || RULES[field.type] || RULES[field.name];
      if (rule && !rule[0].test(String(value))) next[field.name] = rule[1];
    }
    return next;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) {
      setMessage({ tone: 'error', text: 'Please fix the highlighted fields and try again.' });
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      const payload = Object.fromEntries(
        fields.map((f) => [f.name, typeof values[f.name] === 'string' ? values[f.name].trim() : values[f.name]])
      );
      const result = await submit(payload);
      if (typeof result === 'string' && result) setMessage({ tone: 'success', text: result });
      else if (result && typeof result.message === 'string') setMessage({ tone: 'success', text: result.message });
    } catch (err) {
      setErrors(err?.errors || {});
      const text = err?.error || (err?.errors ? 'Please fix the highlighted fields and try again.' : 'Something went wrong. Please try again.');
      setMessage({ tone: 'error', text });
    } finally {
      setBusy(false);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit} className={`grid gap-4 sm:grid-cols-2 ${className}`} aria-busy={busy}>
      {fields.map((field) => {
        const inputId = `${uid}-${field.name}`;
        const errorId = `${inputId}-error`;
        const error = errors[field.name];
        const common = {
          id: inputId,
          name: field.name,
          value: values[field.name] ?? '',
          'aria-invalid': error ? 'true' : undefined,
          'aria-describedby': error ? errorId : undefined,
          required: !field.optional,
        };
        const fieldClass = `field mt-1.5 ${error ? 'field-error' : ''}`;

        let control;
        if (field.type === 'select') {
          control = (
            <div className="relative">
              <select
                {...common}
                onChange={(e) => setValue(field.name, e.target.value)}
                className={`${fieldClass} appearance-none pr-10`}
              >
                <option value="">{field.placeholder || 'Select an option'}</option>
                {(field.options || []).map((option) => (
                  <option key={optionValue(option)} value={optionValue(option)}>
                    {optionLabel(option)}
                  </option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 mt-0.5 h-4 w-4 -translate-y-1/2 text-muted" />
            </div>
          );
        } else if (field.type === 'textarea') {
          control = (
            <textarea
              {...common}
              rows={field.rows || 4}
              placeholder={field.placeholder}
              onChange={(e) => setValue(field.name, e.target.value)}
              className={`${fieldClass} resize-y`}
            />
          );
        } else {
          control = (
            <input
              {...common}
              type={field.type || 'text'}
              placeholder={field.placeholder}
              autoComplete={field.autoComplete || AUTOCOMPLETE[field.name] || 'off'}
              inputMode={['mobile', 'pin'].includes(field.name) ? 'numeric' : undefined}
              min={field.min || (field.type === 'date' ? todayISO() : undefined)}
              max={field.max}
              onChange={(e) => setValue(field.name, e.target.value)}
              className={fieldClass}
            />
          );
        }

        return (
          <div key={field.name} className={field.half ? 'sm:col-span-1' : 'sm:col-span-2'}>
            <label htmlFor={inputId} className="block text-sm font-semibold text-white/85">
              {field.label}
              {field.optional && <span className="ml-1 text-xs font-normal text-muted">(optional)</span>}
            </label>
            {control}
            <AnimatePresence initial={false}>
              {error && (
                <motion.p
                  id={errorId}
                  role="alert"
                  initial={{ opacity: 0, height: 0, y: -4 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -4 }}
                  className="mt-1.5 flex items-center gap-1.5 overflow-hidden text-xs font-medium text-red-300"
                >
                  <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        );
      })}

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" className="btn w-full sm:w-auto" disabled={busy}>
          {busy ? (
            <>
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
              Please wait…
            </>
          ) : (
            label
          )}
        </button>

        <AnimatePresence mode="wait">
          {message && (
            <motion.p
              key={message.text}
              role={message.tone === 'error' ? 'alert' : 'status'}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className={`flex items-start gap-2 text-sm leading-snug ${
                message.tone === 'error' ? 'text-red-300' : 'text-lime'
              }`}
            >
              {message.tone === 'error' ? (
                <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>{message.text}</span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
