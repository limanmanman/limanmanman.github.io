export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-12 w-12">
          <div className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-accent/30" />
          <div className="absolute inset-2 rounded-full bg-gradient-to-br from-accent to-accent-secondary opacity-80" />
        </div>
        <span className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
          Loading
        </span>
      </div>
    </div>
  )
}
