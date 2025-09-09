"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import { ComponentProps, ElementType, ReactNode, useRef } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export type MaskedTextOwnProps<E extends ElementType> = {
  children: ReactNode;
  splitTextVars?: SplitText.Vars;
  tweenVars?: gsap.TweenVars;
  scrollTriggerVars?: ScrollTrigger.Vars;
  as?: E;
};

type MaskedTextProps<E extends ElementType> = MaskedTextOwnProps<E> &
  Omit<ComponentProps<E>, keyof MaskedTextOwnProps<E>>;

type SplitTextType = "lines" | "words" | "chars";

export function MaskedText<E extends ElementType = "p">({
  as,
  children,
  splitTextVars,
  tweenVars,
  scrollTriggerVars,
  ...props
}: MaskedTextProps<E>) {
  const Component = as || "p";
  const container = useRef(null);
  const { className, ...rest } = props;

  useGSAP(
    () => {
      const raf = requestAnimationFrame(() => {
        const scrollTrigger = ScrollTrigger.create({
          trigger: container.current,
          start: "top 85%",
          ...scrollTriggerVars,
        });

        const gsapAnimation = (self: SplitText) => {
          const elementsToAnimate =
            self[(splitTextVars?.type as SplitTextType) || "lines"];

          return gsap.from(elementsToAnimate, {
            y: "100%",
            duration: 1.25,
            stagger: 0.1,
            ease: "power4.out",
            scrollTrigger,
            onComplete: () => self.revert(),
            ...tweenVars,
          });
        };

        SplitText.create(container.current, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) => gsapAnimation(self),
          ...splitTextVars,
        });
      });

      return () => cancelAnimationFrame(raf);
    },
    { scope: container }
  );

  return (
    <Component className={className} {...rest} ref={container}>
      {children}
    </Component>
  );
}
