'use client'

import { motion, type MotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

const fadeUp: MotionProps = {
  initial: { y: 20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.4, ease: [0.2, 0, 0, 1] }
}

const fadeDown: MotionProps = {
  initial: { y: -20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.4, ease: [0.2, 0, 0, 1] }
}

export function FadeUp({
  className,
  ...props
}: MotionProps & { className?: string; children?: React.ReactNode }) {
  return <motion.div className={cn(className)} {...fadeUp} {...props} />
}

export function FadeDown({
  className,
  ...props
}: MotionProps & { className?: string; children?: React.ReactNode }) {
  return <motion.div className={cn(className)} {...fadeDown} {...props} />
}

