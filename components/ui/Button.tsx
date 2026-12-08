import { cn } from "@/lib/cn";

const BASE =
  "inline-flex items-center justify-center rounded-xl font-medium leading-none transition-[background-color,transform,color] duration-200 ease-brand active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60";

const VARIANT = {
  primary:
    "bg-brand-strong text-surface hover:bg-brand-deep hover:-translate-y-px disabled:hover:translate-y-0",
  quiet: "bg-surface text-ink hover:bg-brand-tint hover:text-brand-deep hover:-translate-y-px",
  // For use on a brand-deep field. brand-deep on white is 5.89:1.
  onBrand:
    "bg-surface text-brand-deep hover:bg-brand-tint hover:-translate-y-px disabled:hover:translate-y-0",
} as const;

const SIZE = {
  sm: "h-10 px-4 text-[14px]",
  md: "h-12 px-5 text-[15px]",
  lg: "h-[54px] px-7 text-[16px]",
} as const;

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof VARIANT;
  size?: keyof typeof SIZE;
};

export function Button({ variant = "primary", size = "md", className, ...rest }: ButtonProps) {
  return <button className={cn(BASE, VARIANT[variant], SIZE[size], className)} {...rest} />;
}

export type LinkButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: keyof typeof VARIANT;
  size?: keyof typeof SIZE;
};

export function LinkButton({
  variant = "primary",
  size = "md",
  className,
  ...rest
}: LinkButtonProps) {
  return <a className={cn(BASE, VARIANT[variant], SIZE[size], className)} {...rest} />;
}
