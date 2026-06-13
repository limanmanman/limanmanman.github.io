import { cn } from '@/lib/utils'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  featured?: boolean
}

export function Card({ className, featured, children, ...props }: CardProps) {
  if (featured) {
    return (
      <div className="rounded-xl bg-gradient-to-br from-accent via-accent-secondary to-accent p-[2px]">
        <div
          className={cn(
            'group h-full rounded-[calc(12px-2px)] bg-card transition-all duration-300 hover:shadow-xl',
            className,
          )}
          {...props}
        >
          {children}
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'group rounded-xl border border-border bg-card shadow-md transition-all duration-300 hover:shadow-xl',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
