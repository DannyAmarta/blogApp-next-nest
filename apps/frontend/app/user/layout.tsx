import React, { PropsWithChildren } from 'react'

type Props = PropsWithChildren

const PostsLayout = ({children}: Props) => {
  return (
    <div className='mt-24 justify-center items-center'>{children}</div>
  )
}

export default PostsLayout