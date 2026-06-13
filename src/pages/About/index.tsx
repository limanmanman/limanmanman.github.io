import { motion } from 'framer-motion'
import { MapPin, Mail } from 'lucide-react'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Card } from '@/components/ui/Card'
import { profile } from '@/data/profile'
import { fadeInUp, stagger, viewportOptions } from '@/lib/motion'

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-44 lg:pb-28">
        <div className="absolute top-0 left-0 h-[400px] w-[400px] rounded-full bg-accent/[0.04] blur-[150px]" />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="relative mx-auto max-w-6xl px-6"
        >
          <motion.div variants={fadeInUp}>
            <SectionLabel>About Me</SectionLabel>
            <h1 className="mt-8 font-display text-[2.75rem] leading-[1.05] tracking-[-0.02em] text-foreground sm:text-5xl lg:text-[4rem]">
              你好，我是
              <br />
              <span className="gradient-text">{profile.name}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground lg:text-lg lg:leading-[1.75]">
              {profile.bio}
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="mt-10 flex flex-wrap gap-6"
          >
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-accent" />
              {profile.location}
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="h-4 w-4 text-accent" />
              {profile.email}
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Skills */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={stagger}
          >
            <motion.div variants={fadeInUp}>
              <SectionLabel>Skills</SectionLabel>
              <h2 className="mt-6 font-display text-3xl leading-[1.15] text-foreground lg:text-[3.25rem]">
                技术<span className="gradient-text"> 栈</span>
              </h2>
            </motion.div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {profile.skills.map((skill) => (
                <motion.div key={skill.name} variants={fadeInUp}>
                  <Card className="p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-foreground">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs text-accent">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-accent to-accent-secondary"
                      />
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline — inverted */}
      <section className="relative overflow-hidden bg-foreground py-28 lg:py-36">
        <div className="dot-pattern absolute inset-0" />
        <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-accent/[0.06] blur-[150px]" />

        <div className="relative mx-auto max-w-6xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={stagger}
          >
            <motion.div variants={fadeInUp}>
              <SectionLabel pulse={false}>Experience</SectionLabel>
              <h2 className="mt-6 font-display text-3xl text-background lg:text-[3.25rem] lg:leading-[1.15]">
                职业<span className="gradient-text"> 历程</span>
              </h2>
            </motion.div>

            <div className="relative mt-16 space-y-0 md:space-y-0">
              {profile.timeline.map((item, i) => (
                <motion.div
                  key={item.title}
                  variants={fadeInUp}
                  className="relative grid gap-4 pb-12 md:grid-cols-[200px_1fr] md:gap-8 md:pb-16"
                >
                  {i < profile.timeline.length - 1 && (
                    <div className="absolute top-8 left-[100px] hidden h-full w-px bg-white/10 md:block" />
                  )}
                  <div className="relative">
                    <span className="font-mono text-xs uppercase tracking-[0.15em] text-white/50">
                      {item.year}
                    </span>
                    <div className="absolute -right-4 top-1 hidden h-3 w-3 rounded-full border-2 border-accent bg-foreground md:block" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-background">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-accent">{item.company}</p>
                    <p className="mt-3 text-sm leading-relaxed text-white/60">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
