import Link from "next/link";
import type { VariantProps } from "class-variance-authority";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

export function ButtonLink({
  className,
  variant,
  size,
  href,
  children,
  ...props
}: React.ComponentProps<typeof Link> &
  ButtonVariantProps & {
    href: string;
  }) {
  return (
    <Link
      href={href}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </Link>
  );
}
