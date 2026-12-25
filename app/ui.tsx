import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';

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
    <a className="brand" href="/">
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
        backgroundImage: `url(/icons/${name}.${name === 'linux' ? 'png' : 'svg'})`,
      }}
    />
  );
}

export function Modal({
  title,
  children,
  close,
  busy = false,
}: {
  title: string;
  children: React.ReactNode;
  close: () => void;
  busy?: boolean;
}) {
  return (
    <Dialog.Root
      open
      onOpenChange={() => {
        if (!busy) close();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="shade" />
        <Dialog.Content
          className="modal"
          aria-describedby={undefined}
          onCloseAutoFocus={(e) => e.preventDefault()}
        >
          <Dialog.Close
            disabled={busy}
            className="icon close"
            aria-label="Close"
          >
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
