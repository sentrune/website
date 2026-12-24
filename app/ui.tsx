import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, X } from 'lucide-react';
import { useState } from 'react';

export function Mark({ size = 32 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="var(--brand)"
    >
      <path d="M9 1H36L29 10H11L7 15H0ZM10 13H34L26 23H2ZM0 35L7 26H25L29 21H36L27 35Z" />
    </svg>
  );
}

export function Brand() {
  return (
    <a className="brand" href="#home">
      <Mark />
      Sentrune
    </a>
  );
}
export function Tech({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <span
      aria-hidden="true"
      className={`tech ${name}`}
      style={{
        width: size,
        height: size,
        backgroundImage: `url(/icons/${name}.svg)`,
      }}
    />
  );
}

export function Modal({
  title,
  children,
  close,
}: {
  title: string;
  children: React.ReactNode;
  close: () => void;
}) {
  return (
    <Dialog.Root open onOpenChange={close}>
      <Dialog.Portal>
        <Dialog.Overlay className="shade" />
        <Dialog.Content
          className="modal"
          aria-describedby={undefined}
          onCloseAutoFocus={(e) => e.preventDefault()}
        >
          <Dialog.Close className="icon close" aria-label="Close">
            <X />
          </Dialog.Close>
          <Mark />
          <Dialog.Title>{title}</Dialog.Title>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function Access({ close }: { close: () => void }) {
  const [preview, setPreview] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState({ email: '', company: '', goal: '' });
  return (
    <Modal
      title={preview ? 'Your request preview' : 'Request early access'}
      close={close}
    >
      {preview ? (
        <div className="request" role="status">
          <p>Demo only. Nothing was sent or saved.</p>
          <strong>{data.company}</strong>
          <span>{data.email}</span>
          {data.goal && <p>{data.goal}</p>}
          <button className="btn primary" onClick={close}>
            Done
          </button>
          <button onClick={() => setPreview(false)}>Edit details</button>
        </div>
      ) : (
        <form
          className="request"
          onSubmit={(e) => {
            e.preventDefault();
            if (
              !data.company.trim() ||
              !/^\S+@\S+\.\S+$/.test(data.email.trim())
            ) {
              setError('Enter a valid work email and company name.');
              return;
            }
            setError('');
            setPreview(true);
          }}
        >
          <p>
            Sentrune is invitation-only. Preview a guided pilot request here.
            This demo keeps your details in this window and sends nothing.
          </p>
          <label>
            Work email
            <input
              type="email"
              autoComplete="email"
              required
              placeholder="you@company.com"
              value={data.email}
              onChange={(e) => setData({ ...data, email: e.target.value })}
            />
          </label>
          <label>
            Company
            <input
              required
              autoComplete="organization"
              value={data.company}
              onChange={(e) => setData({ ...data, company: e.target.value })}
            />
          </label>
          <label>
            What would you like to investigate? (optional)
            <textarea
              rows={3}
              value={data.goal}
              onChange={(e) => setData({ ...data, goal: e.target.value })}
            />
          </label>
          {error && <span role="alert">{error}</span>}
          <button className="btn primary">
            Preview request <ArrowRight />
          </button>
        </form>
      )}
    </Modal>
  );
}
