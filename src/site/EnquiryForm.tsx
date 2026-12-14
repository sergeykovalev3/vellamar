import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import styles from './EnquiryForm.module.scss';

const INTERESTS = ['Family pool', 'Lap pool', 'Plunge pool', 'Renovation', 'Not sure yet'];
const FIELDS = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone (optional)', type: 'tel', autoComplete: 'tel', required: false },
  { name: 'town', label: 'Town or region', type: 'text', autoComplete: 'address-level2', required: false },
];

export type Phase = 'form' | 'sending' | 'sent';

interface Props {
  /** Set when a finished design goes along: there is nothing left to ask about its kind. */
  withDesign?: boolean;
  onPhase?: (phase: Phase) => void;
}

/** The same questions wherever someone asks to be contacted. Nothing is transmitted anywhere. */
export function EnquiryForm({ withDesign = false, onPhase }: Props) {
  const [phase, setPhase] = useState<Phase>('form');
  const [height, setHeight] = useState(0);
  const card = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const move = (next: Phase) => {
    setPhase(next);
    onPhase?.(next);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (phase !== 'form') return;
    setHeight(card.current?.offsetHeight ?? 0);
    move('sending');
    timer.current = window.setTimeout(() => move('sent'), 1100);
  };

  return (
    // on the page the answer takes the form's place without moving what is below
    <div ref={card} className={styles.card} data-phase={phase} style={{ minHeight: phase === 'sent' && !withDesign ? height : undefined }}>
      {phase === 'sent' ? (
        <div className={styles.done} role="status">
          <svg viewBox="0 0 52 52" aria-hidden="true">
            <circle cx="26" cy="26" r="24" />
            <path d="M15 27l8 8 15-17" />
          </svg>
          <p>
            {withDesign ? 'Thank you, your design is with us.' : 'Thank you, your enquiry is with us.'} We will be in touch to
            arrange a short call.
          </p>
          {/* on the page itself there is nowhere to go back to */}
          {withDesign && (
            <Link to="/" className={styles.again} viewTransition>
              Back to the site
            </Link>
          )}
        </div>
      ) : (
        <form onSubmit={submit}>
          {!withDesign && (
            <fieldset>
              <legend>What are you thinking of?</legend>
              {INTERESTS.map((interest) => (
                <label key={interest} className={styles.chip}>
                  <input type="radio" name="interest" value={interest} />
                  <span>{interest}</span>
                </label>
              ))}
            </fieldset>
          )}
          {FIELDS.map((field) => (
            <label key={field.name} className={styles.field}>
              <input
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                required={field.required}
                placeholder=" "
              />
              <span>{field.label}</span>
            </label>
          ))}
          <label className={`${styles.field} ${styles.wide}`}>
            <textarea name="message" rows={5} placeholder=" " />
            <span>Tell us about the garden</span>
          </label>
          <button type="submit" className={styles.send}>
            {phase === 'sending' ? 'Sending…' : 'Send enquiry'}
          </button>
        </form>
      )}
    </div>
  );
}
