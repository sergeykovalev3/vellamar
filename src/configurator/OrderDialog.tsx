import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { EnquiryForm, type Phase } from '../site/EnquiryForm';
import { DesignSheet } from './DesignSheet';
import styles from './OrderDialog.module.scss';

/** The enquiry, with the chosen design underneath. A native dialog keeps focus and Escape honest. */
export function OrderDialog({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  const [phase, setPhase] = useState<Phase>('form');
  const heightBefore = useRef(0);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const leave = () => setClosing(true);

  const follow = (next: Phase) => {
    if (next === 'sent') heightBefore.current = ref.current?.offsetHeight ?? 0;
    setPhase(next);
  };

  // the window settles to the size of the answer instead of snapping to it
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (phase !== 'sent' || !dialog) return;
    dialog.scrollTop = 0;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    dialog.animate([{ height: `${heightBefore.current}px` }, { height: `${dialog.offsetHeight}px` }], {
      duration: 700,
      easing: 'cubic-bezier(0.2, 0.7, 0.1, 1)',
    });
  }, [phase]);

  // timed rather than tied to animationend, which never fires if motion is off or the tab is idle
  useEffect(() => {
    if (!closing) return;
    const timer = window.setTimeout(onClose, 350);
    return () => window.clearTimeout(timer);
  }, [closing, onClose]);

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      data-closing={closing}
      data-phase={phase}
      aria-labelledby="order-title"
      onCancel={(event) => {
        event.preventDefault();
        leave();
      }}
      onClick={(event) => {
        // only the dimmed surround reports the dialog itself as the target
        if (event.target === event.currentTarget) leave();
      }}
      // the browser may close a dialog on its own, for example on a second Escape
      onClose={onClose}
    >
      <div className={styles.body}>
        <header>
          <h2 id="order-title">Request this design</h2>
          <button type="button" className={styles.close} aria-label="Close" onClick={leave}>
            ×
          </button>
        </header>
        <EnquiryForm withDesign onPhase={follow} />
        {/* the drawing goes with the enquiry */}
        {phase !== 'sent' && <DesignSheet />}
      </div>
    </dialog>
  );
}
