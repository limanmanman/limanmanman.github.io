import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Send } from 'lucide-react'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Card } from '@/components/ui/Card'
import { Input, Textarea } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { SocialIcon } from '@/components/ui/SocialIcon'
import { profile } from '@/data/profile'
import { fadeInUp, stagger, viewportOptions } from '@/lib/motion'

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: profile.location,
  },
]

const socialLinks = [
  { name: 'github' as const, href: profile.social.github, label: 'GitHub' },
  { name: 'linkedin' as const, href: profile.social.linkedin, label: 'LinkedIn' },
  { name: 'twitter' as const, href: profile.social.twitter, label: 'Twitter' },
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-44 lg:pb-28">
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-accent/[0.04] blur-[150px]" />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="relative mx-auto max-w-6xl px-6"
        >
          <motion.div variants={fadeInUp}>
            <SectionLabel>Contact</SectionLabel>
            <h1 className="mt-8 font-display text-[2.75rem] leading-[1.05] tracking-[-0.02em] text-foreground sm:text-5xl lg:text-[4rem]">
              联系<span className="gradient-text"> 我</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground lg:text-lg">
              有项目合作、技术交流或任何想法？填写表单或直接通过以下方式联系我。
            </p>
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
            className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]"
          >
            {/* Form */}
            <motion.div variants={fadeInUp}>
              <Card className="p-8 lg:p-10">
                {submitted ? (
                  <div className="flex flex-col items-center py-12 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-secondary">
                      <Send className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="mt-6 text-xl font-semibold text-foreground">
                      消息已发送！
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      感谢你的留言，我会尽快回复。
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-2 block text-sm font-medium text-foreground"
                        >
                          姓名
                        </label>
                        <Input id="name" name="name" placeholder="你的名字" required />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-sm font-medium text-foreground"
                        >
                          邮箱
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="subject"
                        className="mb-2 block text-sm font-medium text-foreground"
                      >
                        主题
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        placeholder="项目合作 / 技术交流"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-sm font-medium text-foreground"
                      >
                        消息
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="描述你的想法..."
                        required
                      />
                    </div>
                    <Button type="submit" size="lg" showArrow className="w-full sm:w-auto">
                      发送消息
                    </Button>
                  </form>
                )}
              </Card>
            </motion.div>

            {/* Info sidebar */}
            <motion.div variants={fadeInUp} className="space-y-6">
              {contactMethods.map((method) => (
                <Card key={method.label} className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-secondary">
                      <method.icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                        {method.label}
                      </p>
                      {method.href ? (
                        <a
                          href={method.href}
                          className="mt-1 block text-sm font-medium text-foreground transition-colors hover:text-accent"
                        >
                          {method.value}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm font-medium text-foreground">
                          {method.value}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              ))}

              <Card className="p-6">
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  Social
                </p>
                <div className="mt-4 flex gap-3">
                  {socialLinks.map(({ name, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border text-muted-foreground transition-all duration-200 hover:border-accent/30 hover:text-accent hover:shadow-md"
                    >
                      <SocialIcon name={name} />
                    </a>
                  ))}
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
