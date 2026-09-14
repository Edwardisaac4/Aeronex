// A5: 24x24 grid, 1px stroke matching the accent hairline weight, square line caps,
// unenclosed, outline only. No icon library is installed — every library defaults to a
// different stroke weight and cap style, and this system needs six icons in total.
//
// The WhatsApp glyph is a generic speech bubble with a handset rather than the trademarked
// WhatsApp mark, which is a filled shape and would violate the outline-only rule. Every
// WhatsApp affordance on the site carries the word "WhatsApp" beside it, so recognition does
// not rest on the glyph.

import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 12h18" />
      <path d="M14 5l7 7-7 7" />
    </Icon>
  );
}

export function ChevronDown(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 8.5l8 8 8-8" />
    </Icon>
  );
}

export function Phone(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 3h4.5l2 5-2.75 1.75a12.5 12.5 0 0 0 6.5 6.5L16 13.5l5 2V20a1 1 0 0 1-1 1A16.5 16.5 0 0 1 3 4a1 1 0 0 1 1-1z" />
    </Icon>
  );
}

export function WhatsApp(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.5 20.5l1.4-4.1A8.5 8.5 0 1 1 8 19.4l-4.5 1.1z" />
      <path d="M8.75 8.25c0 3.75 3.25 7 7 7l1.25-2-2.5-1.25-1 1a6 6 0 0 1-2.5-2.5l1-1L10.75 7z" />
    </Icon>
  );
}

export function Menu(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 6h18" />
      <path d="M3 12h18" />
      <path d="M3 18h18" />
    </Icon>
  );
}

export function Close(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 5l14 14" />
      <path d="M19 5L5 19" />
    </Icon>
  );
}
