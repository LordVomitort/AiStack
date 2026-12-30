### When to use

- A row of cards that each flip on hover to show more details.

### Usage

`FlippingCards` is bare bones: a responsive grid wrapper and sized flip items. Each `FlippingCards.Item` wraps Flip Card mechanics — use `Item.Front` and `Item.Back` for face markup.

The demo shows a typography grid with per-card accent colors via `getFlippingCardsAccent(index)`.

```tsx
import FlippingCards, { getFlippingCardsAccent } from "@/components/ui/flipping-cards";

<FlippingCards>
  {items.map((item, index) => (
    <FlippingCards.Item key={item.id}>
      <FlippingCards.Item.Front className="flex bg-white p-4">
        <span>{item.label}</span>
      </FlippingCards.Item.Front>
      <FlippingCards.Item.Back
        className="flex flex-col p-4"
        style={{ backgroundColor: getFlippingCardsAccent(index) }}
      >
        <p>{item.detail}</p>
      </FlippingCards.Item.Back>
    </FlippingCards.Item>
  ))}
</FlippingCards>
```

Override grid or card size with `className` on `FlippingCards` or each `Item`.
