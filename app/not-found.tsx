import Link from 'next/link'
import { ArrowLeft, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center px-4">
        <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-[#0E2344]/5 dark:bg-[#2F80ED]/10 flex items-center justify-center">
          <Zap className="w-8 h-8 text-[#2F80ED]" />
        </div>
        <h1 className="text-6xl font-bold text-[#0E2344] dark:text-white mb-2">404</h1>
        <p className="text-xl text-muted-foreground mb-2">Page Not Found</p>
        <p className="text-sm text-muted-foreground/60 mb-8">页面未找到</p>
        <Link href="/">
          <Button className="bg-[#0E2344] hover:bg-[#2F80ED] rounded-xl group">
            <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  )
}
