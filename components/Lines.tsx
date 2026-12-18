type Props = {
  as?: 'h1' | 'h2';
  className: string;
  lines: React.ReactNode[];
};

/** A heading whose lines rise from behind a mask when they scroll into view. One entry per line. */
export function Lines({ as: Tag = 'h2', className, lines }: Props) {
  return (
    <Tag className={className} data-lines="">
      {lines.map((line, i) => (
        <span className="ln" key={i}>
          <span style={{ '--i': i }}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
