import { prisma } from '@/lib/prisma'
import type { Faq } from '@prisma/client'

export type { Faq }

export function getFaqs() {
  return prisma.faq.findMany({ orderBy: { sortOrder: 'asc' } })
}

export function getFaqById(id: string) {
  return prisma.faq.findUnique({ where: { id } })
}

export interface FaqInput {
  question: string
  answer: string
  sortOrder: number
}

export function createFaq(data: FaqInput) {
  return prisma.faq.create({ data })
}

export function updateFaq(id: string, data: FaqInput) {
  return prisma.faq.update({ where: { id }, data })
}

export function deleteFaq(id: string) {
  return prisma.faq.delete({ where: { id } })
}
