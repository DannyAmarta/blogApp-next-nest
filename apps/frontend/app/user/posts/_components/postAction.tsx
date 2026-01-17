import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';
import React from 'react'

type Props = {
    postId: number;
}

const PostAction = ({postId}: Props) => {
  return (
    <div className='flex justify-center items-center gap-2'>

        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Link 
                        className='border p-2 border-yellow-500 rounded-md text-yellow-500 hover:border-yellow-700 hover:text-yellow-700 transition-colors'
                        href={`/user/posts/${postId}/update`}
                    ></Link>
                </TooltipTrigger>
                <TooltipContent className='bg-yellow-700 text-white'>
                    <p>Edit This Post</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>

        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Link 
                        className='border p-2 border-red-500 rounded-md text-red-500 hover:border-red-700 hover:text-red-700 transition-colors'
                        href={`/user/posts/${postId}/delete`}
                    ></Link>
                </TooltipTrigger>
                <TooltipContent className='bg-red-500 text-white'>
                    <p>Delete This Post</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>

        <Link 
            className='border p-2 border-yellow-500 rounded-md text-yellow-500 hover:border-yellow-700 hover:text-yellow-700 transition-colors'
            href={`/user/posts/${postId}/edit`}
        >
            <PencilIcon className='w-4'/>
        </Link>
        <Link 
            className='border p-2 border-red-500 rounded-md text-red-500 hover:border-red-700 hover:text-red-700 transition-colors'
            href={`/user/posts/${postId}/delete`}
        >
            <TrashIcon className='w-4'/>
        </Link>
    </div>
  )
}

export default PostAction