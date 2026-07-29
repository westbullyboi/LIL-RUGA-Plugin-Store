import { prisma } from '@/lib/prisma'
import type { Category, Plugin } from '@prisma/client'

export type { Category, Plugin }
export type CategoryFilter = 'ALL' | Category

export const CATEGORY_LABELS: Record<CategoryFilter, string> = {
  ALL: 'すべて',
  SYNTH: 'シンセ',
  EFFECT: 'エフェクト',
  DRUMS: 'ドラム',
  UTILITY: 'ユーティリティ',
}

export function getPlugins() {
  return prisma.plugin.findMany({ orderBy: { sortOrder: 'asc' } })
}

export function getPluginBySlug(slug: string) {
  return prisma.plugin.findUnique({ where: { slug } })
}

export function getPluginById(id: string) {
  return prisma.plugin.findUnique({ where: { id } })
}

export interface PluginInput {
  slug: string
  name: string
  category: Category
  free: boolean
  price: number
  isNew: boolean
  description: string
  downloadUrl: string | null
  purchaseUrl: string | null
  sortOrder: number
}

export function createPlugin(data: PluginInput) {
  return prisma.plugin.create({ data })
}

export function updatePlugin(id: string, data: PluginInput) {
  return prisma.plugin.update({ where: { id }, data })
}

export function deletePlugin(id: string) {
  return prisma.plugin.delete({ where: { id } })
}
