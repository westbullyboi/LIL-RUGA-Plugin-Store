'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createFaq, deleteFaq, updateFaq, type FaqInput } from '@/lib/faqs'

function parseFaqForm(formData: FormData): FaqInput {
  return {
    question: String(formData.get('question') ?? '').trim(),
    answer: String(formData.get('answer') ?? '').trim(),
    sortOrder: Number(formData.get('sortOrder') ?? 0),
  }
}

export async function createFaqAction(formData: FormData) {
  await createFaq(parseFaqForm(formData))
  revalidatePath('/admin/faqs')
  revalidatePath('/support')
  redirect('/admin/faqs')
}

export async function updateFaqAction(id: string, formData: FormData) {
  await updateFaq(id, parseFaqForm(formData))
  revalidatePath('/admin/faqs')
  revalidatePath('/support')
  redirect('/admin/faqs')
}

export async function deleteFaqAction(id: string) {
  await deleteFaq(id)
  revalidatePath('/admin/faqs')
  revalidatePath('/support')
}
