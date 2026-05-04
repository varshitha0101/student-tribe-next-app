'use server'

import { createServerActionClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'

export async function updateApplicationStatus(applicationId: number, status: 'approved' | 'rejected') {
  const cookieStore = cookies()
  const supabase = createServerActionClient({ cookies: () => cookieStore })

  const { data, error } = await supabase
    .from('ambassador_applications')
    .update({ status })
    .eq('id', applicationId)

  if (error) {
    console.error('Error updating application status:', error)
    return { success: false, error: error.message }
  }

  revalidatePath('/admin')
  return { success: true }
}
