import { prisma } from '@/lib/prisma'
import type { NewsPost } from '@prisma/client'

export type { NewsPost }

export function getNewsPosts() {
  return prisma.newsPost.findMany({ orderBy: { date: 'desc' } })
}

export function getNewsPostById(id: string) {
  return prisma.newsPost.findUnique({ where: { id } })
}

export interface NewsPostInput {
  date: Date
  tag: string
  title: string
  body: string
}

export function createNewsPost(data: NewsPostInput) {
  return prisma.newsPost.create({ data })
}

export function updateNewsPost(id: string, data: NewsPostInput) {
  return prisma.newsPost.update({ where: { id }, data })
}

export function deleteNewsPost(id: string) {
  return prisma.newsPost.delete({ where: { id } })
}
