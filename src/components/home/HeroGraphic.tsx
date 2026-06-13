export default function HeroGraphic() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent/[0.08] to-transparent" />

      <div className="absolute inset-8 animate-spin-slow rounded-full border-2 border-dashed border-accent/20" />

      <div className="animate-float absolute top-[15%] right-[10%] rounded-2xl border border-border bg-card p-4 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-secondary">
            <span className="font-mono text-xs text-white">TS</span>
          </div>
          <div>
            <div className="h-2 w-16 rounded-full bg-foreground/80" />
            <div className="mt-1.5 h-2 w-10 rounded-full bg-muted-foreground/30" />
          </div>
        </div>
      </div>

      <div className="animate-float-delayed absolute bottom-[20%] left-[5%] rounded-2xl border border-border bg-card p-4 shadow-lg">
        <div className="grid grid-cols-3 gap-1.5">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="h-3 w-3 rounded-sm bg-accent/20"
              style={{ opacity: 0.3 + (i % 3) * 0.2 }}
            />
          ))}
        </div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <div className="h-32 w-32 rounded-3xl bg-gradient-to-br from-accent to-accent-secondary shadow-accent-lg" />
          <div className="absolute -right-3 -bottom-3 h-8 w-8 rounded-lg bg-foreground shadow-xl" />
        </div>
      </div>

      <div className="absolute top-[10%] left-[20%] h-16 w-16 rounded-full border-2 border-accent/10 bg-accent/5" />
      <div className="absolute right-[15%] bottom-[10%] h-12 w-12 rounded-2xl bg-muted" />

      <div className="absolute -right-8 -bottom-8 h-40 w-40 rounded-full bg-accent/[0.06] blur-[80px]" />
      <div className="absolute -top-8 -left-8 h-32 w-32 rounded-full bg-accent-secondary/[0.04] blur-[60px]" />
    </div>
  )
}
