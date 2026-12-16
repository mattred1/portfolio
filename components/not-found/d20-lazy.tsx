'use client'
import dynamic from 'next/dynamic'

export const D20 = dynamic(() => import('./d20').then((m) => m.D20))
