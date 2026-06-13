import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { SocialIcon } from '@/components/ui/SocialIcon'
import HeroGraphic from '@/components/home/HeroGraphic'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { ROUTES } from '@/constants/routes'
import { fadeInUp, stagger, viewportOptions } from '@/lib/motion'

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-44 lg:pb-32">
        <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-accent/[0.04] blur-[150px]" />

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.div variants={fadeInUp}>
              <SectionLabel pulse>Personal Portfolio</SectionLabel>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="mt-8 font-display text-[2.75rem] leading-[1.05] tracking-[-0.02em] text-foreground sm:text-6xl lg:text-[5.25rem]"
            >
              {profile.tagline}
              <br />
              <span className="relative inline-block">
                <span className="gradient-text">{profile.taglineHighlight}</span>
                <span className="gradient-underline absolute -bottom-1 left-0 h-3 w-full rounded-sm bg-gradient-to-r from-accent/15 to-accent-secondary/10 md:-bottom-2 md:h-4" />
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground lg:text-lg lg:leading-[1.75]"
            >
              {profile.title} — 专注于构建高性能、设计驱动的 Web 应用。
              在这里探索我的作品，了解我的故事。
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <ButtonLink to={`/${ROUTES.PROJECTS}`} size="lg" showArrow>
                查看作品
              </ButtonLink>
              <ButtonLink
                to={`/${ROUTES.CONTACT}`}
                variant="secondary"
                size="lg"
              >
                联系我
              </ButtonLink>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block"
          >
            <HeroGraphic />
          </motion.div>
        </div>
      </section>

      {/* Stats — inverted section */}
      <section className="relative overflow-hidden bg-foreground py-28 text-background lg:py-36">
        <div className="dot-pattern absolute inset-0" />
        <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-accent/[0.06] blur-[150px]" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          variants={stagger}
          className="relative mx-auto max-w-6xl px-6"
        >
          <motion.div variants={fadeInUp} className="text-center">
            <SectionLabel pulse={false}>By the Numbers</SectionLabel>
            <h2 className="mt-6 font-display text-3xl text-background lg:text-[3.25rem] lg:leading-[1.15]">
              数字背后的<span className="gradient-text"> 坚持</span>
            </h2>
          </motion.div>

          <div className="mt-16 grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-0">
            {profile.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                className={`text-center ${i > 0 ? 'lg:border-l lg:border-white/10' : ''}`}
              >
                <div className="font-display text-4xl text-background lg:text-5xl">
                  {stat.value}
                </div>
                <div className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-white/60">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Featured Projects */}
      <section className="py-28 lg:py-44">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={stagger}
          >
            <motion.div variants={fadeInUp}>
              <SectionLabel>Featured Work</SectionLabel>
              <h2 className="mt-6 font-display text-3xl leading-[1.15] text-foreground lg:text-[3.25rem]">
                精选<span className="gradient-text"> 作品</span>
              </h2>
              <p className="mt-4 max-w-xl text-muted-foreground">
                以下是我近期最引以为豪的项目，涵盖 AI、数据可视化和协作工具等领域。
              </p>
            </motion.div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {featuredProjects.map((project) => (
                <motion.div key={project.id} variants={fadeInUp}>
                  <Card featured className="p-8">
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-secondary">
                        <ArrowUpRight className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex gap-2">
                        {project.github && (
                          <a
                            href={project.github}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                            aria-label="GitHub"
                          >
                            <SocialIcon name="github" />
                          </a>
                        )}
                        {project.link && (
                          <a
                            href={project.link}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                            aria-label="Visit project"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>
                    <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-muted px-3 py-1 font-mono text-xs text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeInUp} className="mt-12 text-center">
              <Link
                to={`/${ROUTES.PROJECTS}`}
                className="group inline-flex items-center gap-2 font-medium text-accent transition-colors hover:text-accent-secondary"
              >
                查看全部作品
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-foreground py-28 lg:py-36">
        <div className="dot-pattern absolute inset-0" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-accent/[0.08] blur-[150px]" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          variants={stagger}
          className="relative mx-auto max-w-6xl px-6 text-center"
        >
          <motion.div variants={fadeInUp}>
            <SectionLabel pulse={false}>Get in Touch</SectionLabel>
            <h2 className="mt-6 font-display text-3xl text-background lg:text-[3.25rem] lg:leading-[1.15]">
              有项目想法？
              <br />
              <span className="gradient-text">一起聊聊</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-white/60">
              无论是合作机会、技术交流还是简单的问候，我都很期待收到你的消息。
            </p>
            <div className="mt-10">
              <ButtonLink
                to={`/${ROUTES.CONTACT}`}
                size="lg"
                showArrow
                className="shadow-accent"
              >
                开始对话
              </ButtonLink>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </>
  )
}
