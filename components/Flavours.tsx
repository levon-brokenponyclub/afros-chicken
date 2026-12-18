import { FLAVOURS } from '@/data/menu';

type Props = {
  selected?: string;
  onSelect?: (name: string) => void; // makes each flavour a toggle button
};

export function Flavours({ selected, onSelect }: Props) {
  return (
    <ul className="flavours">
      {FLAVOURS.map(({ name, icon }) => {
        const content = (
          <>
            <img src={`/assets/images/site/afros-flavour-icons-${icon}.png`} alt="" />
            <span>{name}</span>
          </>
        );
        return (
          <li key={name}>
            {onSelect ? (
              <button type="button" aria-pressed={name === selected} onClick={() => onSelect(name)}>
                {content}
              </button>
            ) : (
              content
            )}
          </li>
        );
      })}
    </ul>
  );
}
