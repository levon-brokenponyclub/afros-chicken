import { Lines } from './Lines';

type Props = {
  lines: string[];
  copy: React.ReactNode;
  children?: React.ReactNode; // button or order links under the copy
};

/** Yellow page header used on every inner page. */
export function Intro({ lines, copy, children }: Props) {
  return (
    <section className="intro">
      <Lines as="h1" className="intro__title" lines={lines} />
      <div className="intro__copy" data-reveal="up">
        <p className="body">{copy}</p>
        {children}
      </div>
    </section>
  );
}
