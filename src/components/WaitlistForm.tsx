import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { supabase } from '@/lib/supabase'
import { toast } from 'sonner'
import { Loader2Icon } from 'lucide-react'

export function WaitlistForm() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address')
      return
    }

    setLoading(true)

    try {
      const { error } = await supabase.from('waitlist').insert({
        email: email.toLowerCase().trim(),
        ip_address: null,
        user_agent: navigator.userAgent,
      })

      if (error) {
        if (error.code === '23505') {
          toast.error('This email is already on the waitlist')
        } else {
          toast.error('Failed to join waitlist. Please try again.')
        }
        return
      }

      await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-waitlist-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ email: email.toLowerCase().trim() }),
      }).catch(() => {})

      toast.success('Welcome to the waitlist! Check your email for confirmation.')
      setEmail('')
    } catch (error) {
      toast.error('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-2 sm:flex-row">
      <Input
        type="email"
        placeholder="Enter your email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        disabled={loading}
        className="flex-1"
      />
      <Button type="submit" disabled={loading} className="sm:w-auto">
        {loading ? (
          <>
            <Loader2Icon className="size-4 animate-spin" />
            Joining...
          </>
        ) : (
          'Join Waitlist — Free'
        )}
      </Button>
    </form>
  )
}
