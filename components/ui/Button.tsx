"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { MouseEvent, ReactNode } from "react";

type Variant = "primary" | "outline" | "dark";
type Size = "sm" | "md" | "lg";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  onClick?: () => void;
};

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
};

type ButtonAsButton = CommonProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

export type ButtonProps = ButtonAsLink | ButtonAsButton;

const baseClasses =
  "relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide " +
  "transition-[background-color,color,border-color,box-shadow] duration-300 " +
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-auric-gold focus-visible:ring-offset-2 " +
  "focus-visible:ring-offset-ivory disabled:cursor-not-allowed disabled:opacity-60";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-auric-gold text-deep-black hover:shadow-xl hover:shadow-auric-gold/30",
  outline:
    "border border-auric-gold text-auric-gold bg-transparent " +
    "hover:bg-auric-gold hover:text-deep-black hover:shadow-xl hover:shadow-auric-gold/20",
  dark:
    "bg-deep-black text-auric-gold hover:shadow-xl hover:shadow-deep-black/40",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-8 text-base",
};

const MAGNETIC_PULL_X = 0.25;
const MAGNETIC_PULL_Y = 0.4;

export default function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className = "",
    onClick,
  } = props;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xSpring = useSpring(x, { stiffness: 220, damping: 18, mass: 0.5 });
  const ySpring = useSpring(y, { stiffness: 220, damping: 18, mass: 0.5 });

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((event.clientX - cx) * MAGNETIC_PULL_X);
    y.set((event.clientY - cy) * MAGNETIC_PULL_Y);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const classes = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inner =
    "href" in props && props.href ? (
      <Link
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={onClick}
        className={classes}
      >
        {children}
      </Link>
    ) : (
      <button
        type={(props as ButtonAsButton).type ?? "button"}
        disabled={(props as ButtonAsButton).disabled}
        onClick={onClick}
        className={classes}
      >
        {children}
      </button>
    );

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      style={{ x: xSpring, y: ySpring }}
      className="inline-flex"
    >
      {inner}
    </motion.div>
  );
}
