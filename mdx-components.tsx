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
    h4: (props: ComponentPropsWithoutRef<'h4'>) => <h5 {...props} />,
    h5: (props: ComponentPropsWithoutRef<'h5'>) => <h6 {...props} />,
    h6: (props: ComponentPropsWithoutRef<'h6'>) => <h6 {...props} />,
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
    code: ({
      children,
      className,
      ...props
    }: ComponentPropsWithoutRef<'code'>) => {
      // Only fenced blocks (which carry a language- class) are highlighted;
      // inline code stays plain so it keeps normal prose contrast.
      if (typeof children !== 'string' || !className?.includes('language-')) {
        return (
          <code className={className} {...props}>
            {children}
          </code>
        )
      }
      return (
        <code
          className={className}
          dangerouslySetInnerHTML={{ __html: highlight(children) }}
          {...props}
        />
      )
    },
  }
}
