import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { deletePost, fetchPostById } from '@/lib/actions/postAction'
import { ExclamationCircleIcon } from '@heroicons/react/24/solid'
import React from 'react'
import { Post } from '../../../../../../api/src/post/entities/post.entity';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import SubmitButton from '@/components/submitButton';
import { redirect } from 'next/navigation';

type Props = {
    params: Promise<{
        id:string
    }>
}

const DeletePostPage = async (props: Props) => {
    const params = await props.params;
    const post = await fetchPostById(+params.id)

    const formAction = async(formData:FormData) => {
        "use server";
        await deletePost(+params.id)
        redirect("/user/posts")
    }
  return (
    <Card className='w-96 m-12 px-6 py-6'>
        <CardHeader>
            <CardTitle className='flex justify-between items-center'>
                <p className='text-red-500'>Delete The Post</p>
                <ExclamationCircleIcon className='w-8 text-red-500'/>
            </CardTitle>
        </CardHeader>
        <CardDescription>
            <p>
                This action cannot be undone. This will permanently delete your post
                and remove its data from our servers.
            </p>
            <hr className='m-3'/>
            <p className='text-slate-500 font-bold'>Title of The Post</p>
            <p>{post.title}</p>
        </CardDescription>
        <CardContent>
            <form action={formAction} className='flex justify-end gap-2'>
                <Button variant={"secondary"} asChild>
                    <Link href={"/user/posts"}>Cancel</Link>
                </Button>
                <SubmitButton variant={"destructive"}>Delete</SubmitButton>
            </form>
        </CardContent>
    </Card>
  )
}

export default DeletePostPage