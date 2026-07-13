import { motion, useInView, type Variants } from "framer-motion"
import type { ElementType, ReactNode, RefObject } from "react"

const defaultVariants: Variants = {
  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
}

interface TimelineContentProps {
  children: ReactNode
  as?: ElementType
  animationNum: number
  timelineRef: RefObject<HTMLElement | null>
  customVariants?: Variants
  className?: string
  once?: boolean
}

export function TimelineContent({
  children,
  as = "div",
  animationNum,
  timelineRef,
  customVariants,
  className,
  once = true,
}: TimelineContentProps) {
  const isInView = useInView(timelineRef, { once, amount: 0.2 })
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div

  return (
    <MotionTag
      custom={animationNum}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={customVariants ?? defaultVariants}
      className={className}
    >
      {children}
    </MotionTag>
  )
}
