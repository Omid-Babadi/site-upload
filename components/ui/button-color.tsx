import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",

        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",

        ghost: "hover:bg-accent hover:text-accent-foreground",

        link: "text-primary underline-offset-4 hover:underline",

        gradient:
          "bg-black text-white relative after:absolute after:inset-x-0 after:-bottom-1 after:h-1 after:bg-gradient-to-r after:from-orange-500 after:to-cyan-500 after:rounded-full",

        // ✅ Extra-rounded boost style
        boost:
          "bg-black text-white relative z-10 shadow-xl hover:shadow-2xl rounded-full px-8",
      },

      size: {
        default: "h-10 px-4 py-2 rounded-full",
        sm: "h-9 px-4 rounded-full",
        lg: "h-14 px-10 text-base rounded-full",
        icon: "h-12 w-12 rounded-full",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  glow?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, glow = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"

    return (
      <div className="relative inline-block">
        {/* ✅ More rounded cyan layer */}
        {glow && (
          <div className="absolute inset-0 translate-y-1.5 rounded-full bg-cyan-400"></div>
        )}

        <Comp
          ref={ref}
          data-slot="button"
          className={cn(buttonVariants({ variant, size }), className)}
          {...props}
        />
      </div>
    )
  }
)

Button.displayName = "Button"

export { Button, buttonVariants }
