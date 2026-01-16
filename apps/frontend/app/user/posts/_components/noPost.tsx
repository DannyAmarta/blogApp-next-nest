import { Button } from '@/components/ui/button'
import { PencilIcon } from '@heroicons/react/24/solid'
import Link from 'next/link'
import React from 'react'

const NoPost = () => {
  return (
    <div className='mt-32 flex flex-col items-center gap-5'>
        <p className='text-center p-4 text-5xl text-slate-400'>No Post</p>
        <Button asChild>
            <Link 
                className="flex items-center justify-center"
                href={"/user/create-post"}
            >
                <span>
                    <PencilIcon className='w-4'/>
                </span>
                <span>Write Your First Post</span>
            </Link>
        </Button>
    </div>
  )
}

export default NoPost