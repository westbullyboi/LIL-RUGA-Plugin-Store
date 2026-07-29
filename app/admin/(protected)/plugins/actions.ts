'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import type { Category } from '@prisma/client'
import { createPlugin, deletePlugin, updatePlugin, type PluginInput } from '@/lib/plugins'

function toNullableString(value: FormDataEntryValue | null): string | null {
  const trimmed = String(value ?? '').trim()
  return trimmed || null
}

function parsePluginForm(formData: FormData): PluginInput {
  return {
    slug: String(formData.get('slug') ?? '').trim(),
    name: String(formData.get('name') ?? '').trim(),
    category: String(formData.get('category') ?? 'EFFECT') as Category,
    free: formData.get('free') === 'on',
    price: Number(formData.get('price') ?? 0),
    isNew: formData.get('isNew') === 'on',
    description: String(formData.get('description') ?? '').trim(),
    downloadUrl: toNullableString(formData.get('downloadUrl')),
    purchaseUrl: toNullableString(formData.get('purchaseUrl')),
    sortOrder: Number(formData.get('sortOrder') ?? 0),
  }
}

export async function createPluginAction(formData: FormData) {
  await createPlugin(parsePluginForm(formData))
  revalidatePath('/admin/plugins')
  revalidatePath('/')
  redirect('/admin/plugins')
}

export async function updatePluginAction(id: string, formData: FormData) {
  await updatePlugin(id, parsePluginForm(formData))
  revalidatePath('/admin/plugins')
  revalidatePath('/')
  redirect('/admin/plugins')
}

export async function deletePluginAction(id: string) {
  await deletePlugin(id)
  revalidatePath('/admin/plugins')
  revalidatePath('/')
}
