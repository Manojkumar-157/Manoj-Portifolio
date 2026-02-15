import { cn } from "@/lib/utils"

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  containerClassName?: string
}

export function Section({ className, containerClassName, children, ...props }: SectionProps) {
  return (
    <section className={cn("py-12 md:py-24 lg:py-32", className)} {...props}>
      <div className={cn("container px-4 md:px-6", containerClassName)}>
        {children}
      </div>
    </section>
  )
}
