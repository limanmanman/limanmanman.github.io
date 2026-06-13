import { motion } from 'framer-motion'
import { ExternalLink, ArrowUpRight } from 'lucide-react'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Card } from '@/components/ui/Card'
import { SocialIcon } from '@/components/ui/SocialIcon'
import ProjectsCircularGallery from '@/components/projects/ProjectsCircularGallery'
import { projects } from '@/data/projects'
import { fadeInUp, stagger, viewportOptions } from '@/lib/motion'

export default function ProjectsPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-44 lg:pb-28">
        <div className="absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-accent/[0.04] blur-[150px]" />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="relative mx-auto max-w-6xl px-6"
        >
          <motion.div variants={fadeInUp}>
            <SectionLabel>Portfolio</SectionLabel>
            <h1 className="mt-8 font-display text-[2.75rem] leading-[1.05] tracking-[-0.02em] text-foreground sm:text-5xl lg:text-[4rem]">
              我的<span className="gradient-text"> 作品</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground lg:text-lg">
              从 AI 平台到数据可视化，从协作工具到营销页面 — 以下是我参与构建的部分项目。
            </p>
          </motion.div>
        </motion.div>
      </section>

      <section className="relative overflow-hidden bg-foreground py-16 lg:py-20">
        <div className="dot-pattern absolute inset-0" />
        <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-accent/[0.08] blur-[150px]" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-accent-secondary/[0.06] blur-[150px]" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          variants={stagger}
          className="relative mx-auto max-w-6xl px-6"
        >
          <motion.div variants={fadeInUp} className="mb-10 text-center">
            <SectionLabel pulse={false}>Gallery</SectionLabel>
            <h2 className="mt-6 font-display text-3xl text-background lg:text-[3.25rem] lg:leading-[1.15]">
              滚动探索<span className="gradient-text"> 作品</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-white/60">
              拖拽或滚动浏览项目，沉浸式 3D 环形画廊展示。
            </p>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <ProjectsCircularGallery />
          </motion.div>
        </motion.div>
      </section>

      <section className="pb-28 lg:pb-44">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            variants={stagger}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {projects.map((project, i) => (
              <motion.div
                key={project.id}
                variants={fadeInUp}
                className={i === 0 ? 'md:col-span-2 lg:col-span-1' : ''}
              >
                <Card
                  featured={project.featured}
                  className="group flex h-full flex-col p-6 lg:p-8"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-secondary transition-transform duration-300 group-hover:scale-110">
                      <ArrowUpRight className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex gap-1.5">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                          aria-label="GitHub"
                        >
                          <SocialIcon name="github" />
                        </a>
                      )}
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                          aria-label="Visit project"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground lg:text-xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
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
          </motion.div>
        </div>
      </section>
    </>
  )
}
