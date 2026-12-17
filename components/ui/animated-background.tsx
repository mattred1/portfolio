'use client'
import { cn } from '@/lib/utils'
import { AnimatePresence, Transition, motion } from 'motion/react'
import {
  Children,
  cloneElement,
  HTMLAttributes,
  MouseEvent,
  ReactElement,
  useState,
  useId,
} from 'react'

type AnimatedBackgroundChild = ReactElement<
  HTMLAttributes<HTMLElement> & { 'data-id': string; 'data-checked'?: string }
>

export type AnimatedBackgroundProps = {
  children: AnimatedBackgroundChild[] | AnimatedBackgroundChild
  defaultValue?: string
  onValueChange?: (
    newActiveId: string | null,
    event?: MouseEvent<HTMLElement>,
  ) => void
  className?: string
  transition?: Transition
  enableHover?: boolean
}

export function AnimatedBackground({
  children,
  defaultValue,
  onValueChange,
  className,
  transition,
  enableHover = false,
}: AnimatedBackgroundProps) {
  const [activeId, setActiveId] = useState<string | null>(defaultValue ?? null)
  // Follow later changes to defaultValue (adjusting state during render,
  // rather than in an effect).
  const [prevDefault, setPrevDefault] = useState(defaultValue)
  if (defaultValue !== prevDefault) {
    setPrevDefault(defaultValue)
    if (defaultValue !== undefined) setActiveId(defaultValue)
  }
  const uniqueId = useId()

  const handleSetActiveId = (
    id: string | null,
    event?: MouseEvent<HTMLElement>,
  ) => {
    setActiveId(id)
    onValueChange?.(id, event)
  }

  return Children.map(children, (child, index) => {
    const id = child.props['data-id']

    const interactionProps = enableHover
      ? {
          onMouseEnter: () => handleSetActiveId(id),
          onMouseLeave: () => handleSetActiveId(null),
        }
      : {
          onClick: (event: MouseEvent<HTMLElement>) => {
            child.props.onClick?.(event)
            handleSetActiveId(id, event)
          },
        }

    return cloneElement(
      child,
      {
        key: index,
        className: cn('relative inline-flex', child.props.className),
        'data-checked': activeId === id ? 'true' : 'false',
        ...interactionProps,
      },
      <>
        <AnimatePresence initial={false}>
          {activeId === id && (
            <motion.div
              layoutId={`background-${uniqueId}`}
              className={cn('absolute inset-0', className)}
              transition={transition}
              initial={{ opacity: defaultValue ? 1 : 0 }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
            />
          )}
        </AnimatePresence>
        <div className="z-10">{child.props.children}</div>
      </>,
    )
  })
}
