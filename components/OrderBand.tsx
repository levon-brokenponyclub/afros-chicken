import { Deliver } from './Deliver';
import { Lines } from './Lines';

export function OrderBand() {
  return (
    <section className="order-band">
      <Lines
        className="heading"
        lines={[
          <>
            Hungry yet? <em>Order now.</em>
          </>,
        ]}
      />
      <Deliver className="deliver--onblack deliver--lg" />
    </section>
  );
}
