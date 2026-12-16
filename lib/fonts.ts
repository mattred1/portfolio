import { Antic_Slab, Nunito_Sans } from 'next/font/google'

export const displayFont = Antic_Slab({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-antic-slab',
})

// Variable font; opsz axis matches the previous Google Fonts request.
export const sansFont = Nunito_Sans({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  display: 'swap',
  variable: '--font-nunito-sans',
})
