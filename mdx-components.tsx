import type { MDXComponents } from 'mdx/types'
import Image from 'next/image'
import { ComponentPropsWithoutRef } from 'react'
import { highlight } from 'sugar-high'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // The site header owns the page h1 and the post title is an h2, so body
    // headings shift down one level to keep the outline sensible.
    h1: (props: ComponentPropsWithoutRef<'h1'>) => <h3 {...props} />,
    h2: (props: ComponentPropsWithoutRef<'h2'>) => <h3 {...props} />,
    h3: (props: ComponentPropsWithoutRef<'h3'>) => <h4 {...props} />,
    ...components,
    Cover: ({
      src,
      alt,
      caption,
      width,
      height,
    }: {
      src: string
      alt: string
      caption?: string
      width: number
      height: number
    }) => {
      return (
        <figure>
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="rounded-xl"
          />
          {caption && (
            <figcaption className="text-center">{caption}</figcaption>
          )}
        </figure>
      )
    },
    code: ({ children, ...props }: ComponentPropsWithoutRef<'code'>) => {
      // Only highlight plain string content; anything else renders as-is.
      if (typeof children !== 'string') {
        return <code {...props}>{children}</code>
      }
      const codeHTML = highlight(children)
      return <code dangerouslySetInnerHTML={{ __html: codeHTML }} {...props} />
    },
  }
}
