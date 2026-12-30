"use client";

import { PlusCircle } from "lucide-react";
import FlippingCards, {
  getFlippingCardsAccent,
} from "@/registry/aistack/anim/flipping-cards";
import Marquee from "@/registry/aistack/anim/marquee";
import { scene } from "@/registry/aistack/anim/placeholder-images";

const demoItems = [
  {
    font: "Antonov AN-255",
    title: "Aa",
    image: scene(0),
  },
  {
    font: "Boeing 747",
    title: "Bb",
    image: scene(1),
  },
  {
    font: "Cessna 172",
    title: "Cc",
    image: scene(2),
  },
  {
    font: "Dassault Falcon 7X",
    title: "Dd",
    image: scene(3),
  },
  {
    font: "Embraer EMB 120 ",
    title: "Ee",
    image: scene(4),
  },
  {
    font: "Fokker F100",
    title: "Ff",
    image: scene(5),
  },
];

export default function FlippingCardsDemo() {
  return (
    <FlippingCards>
      {demoItems.map((item, index) => (
        <FlippingCards.Item key={item.title}>
          <FlippingCards.Item.Front className="flex bg-background">
            <div className="flex w-full flex-col border border-border px-3 py-4 text-foreground">
              <span className="border-t-2 border-foreground pt-1 text-[13px] font-medium">
                {item.font}
              </span>
              <span className="mt-4 border-b-2 border-foreground px-1 pb-2 text-6xl font-semibold tracking-tight">
                {item.title}
              </span>
              <div className="mt-auto flex items-center justify-between text-[13px] text-muted-foreground">
                <span className="tabular-nums">{index + 1}</span>
                <PlusCircle className="size-4" />
              </div>
            </div>
          </FlippingCards.Item.Front>
          <FlippingCards.Item.Back
            className="flex flex-col justify-between overflow-hidden py-4 text-accent-foreground"
            style={{ backgroundColor: getFlippingCardsAccent(index) }}
          >
            <img alt="" src={item.image} className="size-32 px-2" />
            <Marquee
              className="text-4xl font-semibold tracking-tight"
              applyMask={false}
            >
              {item.font.split(" ")[0]}
            </Marquee>
            <div className="flex items-center justify-between px-3 text-[13px] font-medium">
              <span>See more</span>
              <PlusCircle className="size-4" />
            </div>
          </FlippingCards.Item.Back>
        </FlippingCards.Item>
      ))}
    </FlippingCards>
  );
}
