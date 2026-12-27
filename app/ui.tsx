import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';

export const foldPath =
  'M12 1H36L29.5 10H13L10.5 13.5H19.4L13 22.5H6.4L0 13.5L7 3.7Q9 1 12 1ZM24 35H0L6.5 26H23L25.5 22.5H16.6L23 13.5H29.6L36 22.5L29 32.3Q27 35 24 35Z';

export function Mark({ size = 32 }: { size?: number | string }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="var(--brand)"
    >
      <path d={foldPath} />
    </svg>
  );
}

// Outlines and spacing for the custom lowercase Sentrune lettering.
const letters = {
  s: 'M460 163H319Q310 106 237 106Q164 106 164 149C164 180 191 188 283 203C414 225 476 270 476 371C476 484 382 551 240 551C94 551 8 484 0 371H149Q157 435 243 435Q325 435 325 388C325 353 279 348 202 334C66 310 15 259 15 169C15 59 111 -9 242 -9C377 -9 450 55 460 163Z',
  e: 'M532 315H153C164 391 214 428 282 428Q362 428 398 374H528C501 486 401 551 274 551C112 551 0 436 0 271C0 109 113 -9 269 -9C438 -9 544 112 532 315ZM154 216H384Q368 111 270 111Q177 111 154 216Z',
  n: 'M0 540V2H144V68C179 19 232 -9 299 -9C420 -9 488 68 488 201V540H338V235Q338 123 239 123Q150 123 150 235V540Z',
  t: 'M0 3H80V-87L230 -153V3H419L342 120H230V348Q230 418 303 418H390L310 540H247Q80 540 80 376V120H0Z',
  r: 'M0 540V3H145V92C177 22 239 -4 325 -4H365L277 132H258Q150 132 150 274V540Z',
  u: 'M488 2V540H344V474Q288 551 190 551C69 551 0 474 0 341V2H150V307Q150 419 249 419Q338 419 338 307V2Z',
};

export function WordmarkLetters({ tight = false }: { tight?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="wordmark-letters"
      viewBox={tight ? '19 154 4114 706' : '0 0 4150 1000'}
      fill="currentColor"
      fillRule="evenodd"
    >
      <path transform="translate(20 308)" d={letters.s} />
      <path transform="translate(538 308)" d={letters.e} />
      <path transform="translate(1133 308)" d={letters.n} />
      <path transform="translate(1666 308)" d={letters.t} />
      <path transform="translate(2110 308)" d={letters.r} />
      <path transform="translate(2490 308)" d={letters.u} />
      <path transform="translate(3052 308)" d={letters.n} />
      <path transform="translate(3599 308)" d={letters.e} />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="wordmark" role="img" aria-label="Sentrune">
      <Mark size={22} />
      <WordmarkLetters />
    </span>
  );
}

export function Brand() {
  return (
    <a className="brand" href="/" aria-label="Sentrune home">
      <Wordmark />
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
