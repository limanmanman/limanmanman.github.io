export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  image?: string
  featured?: boolean
  link?: string
  github?: string
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'AI 智能助手平台',
    description:
      '基于大语言模型的智能对话平台，支持多模态交互、知识库管理和自定义 Agent 编排。',
    tags: ['React', 'TypeScript', 'OpenAI', 'Tailwind'],
    featured: true,
    link: '#',
    github: '#',
  },
  {
    id: '2',
    title: '数据可视化仪表盘',
    description:
      '实时数据分析仪表盘，支持自定义图表、数据导出和多维度筛选，服务企业级决策场景。',
    tags: ['Next.js', 'D3.js', 'PostgreSQL'],
    featured: true,
    link: '#',
    github: '#',
  },
  {
    id: '3',
    title: '协作白板应用',
    description:
      '多人实时协作的在线白板工具，支持自由绘制、便签、流程图和实时同步。',
    tags: ['React', 'WebSocket', 'Canvas'],
    link: '#',
    github: '#',
  },
  {
    id: '4',
    title: '个人博客系统',
    description:
      '基于 Markdown 的静态博客生成器，支持主题定制、SEO 优化和评论系统集成。',
    tags: ['Astro', 'MDX', 'Tailwind'],
    link: '#',
    github: '#',
  },
  {
    id: '5',
    title: '电商管理后台',
    description:
      '全功能电商后台管理系统，涵盖商品、订单、用户、数据分析等核心模块。',
    tags: ['Vue 3', 'Element Plus', 'Node.js'],
    link: '#',
    github: '#',
  },
  {
    id: '6',
    title: '移动端 H5 活动页',
    description:
      '高互动性的移动端营销活动页面，包含动画特效、分享裂变和数据追踪。',
    tags: ['React', 'GSAP', 'WeChat SDK'],
    link: '#',
    github: '#',
  },
]
