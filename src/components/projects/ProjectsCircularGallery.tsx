import { useMemo } from 'react'
import CircularGallery from '@/components/CircularGallery'
import { projects } from '@/data/projects'

export default function ProjectsCircularGallery() {
  const items = useMemo(
    () =>
      projects.map((project) => ({
        image:
          project.image ??
          `https://picsum.photos/seed/project-${project.id}/800/600?grayscale`,
        text: project.title,
      })),
    [],
  )

  return (
    <div className="relative h-[600px] w-full">
      <CircularGallery
        items={items}
        bend={1}
        textColor="#ffffff"
        borderRadius={0.05}
        scrollEase={0.05}
        fontUrl=""
        font="bold 30px Orbitron"
        scrollSpeed={2}
      />
    </div>
  )
}
