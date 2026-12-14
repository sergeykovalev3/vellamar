import { EnquiryForm } from '../EnquiryForm';
import styles from './Contact.module.scss';
import { ContactAside } from './ContactAside';

export function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <ContactAside />
      <div className={styles.card}>
        <EnquiryForm />
      </div>
    </section>
  );
}
