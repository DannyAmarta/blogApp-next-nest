import React, { PropsWithChildren } from 'react'
import Sidebar from './ui/sidebar'
import { Bars3Icon } from '@heroicons/react/24/solid'

type Props = PropsWithChildren

export default function MobileNavbar(props: Props) {
  return (
    <div className='md:hidden'>
        <Sidebar
            triggerIcon={<Bars3Icon className="w-4"/>}
            triggerClassName="absolute top-2 left-2"
        >
            {props.children}
        </Sidebar>
    </div>
  )
}