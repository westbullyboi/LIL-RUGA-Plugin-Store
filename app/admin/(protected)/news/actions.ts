'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createNewsPost, deleteNewsPost, updateNewsPost, type NewsPostInput } from '@/lib/news'

function parseNewsForm(formData: FormData): NewsPostInput {
  return {
    date: new Date(String(formData.get('date') ?? '')),
    tag: String(formData.get('tag') ?? '').trim(),
    title: String(formData.get('title') ?? '').trim(),
    body: String(formData.get('body') ?? '').trim(),
  }
}

export async function createNewsPostAction(formData: FormData) {
  await createNewsPost(parseNewsForm(formData))
  revalidatePath('/admin/news')
  revalidatePath('/news')
  redirect('/admin/news')
}

export async function updateNewsPostAction(id: string, formData: FormData) {
  await updateNewsPost(id, parseNewsForm(formData))
  revalidatePath('/admin/news')
  revalidatePath('/news')
  redirect('/admin/news')
}

export async function deleteNewsPostAction(id: string) {
  await deleteNewsPost(id)
  revalidatePath('/admin/news')
  revalidatePath('/news')
}
