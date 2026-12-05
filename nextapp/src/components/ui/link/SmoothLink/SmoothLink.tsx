"use client"

import { useContext } from 'react'
import AppContext from '@/src/app/context/App/AppContext'

type Props = {
  id: string;
  className: string;
  children: React.ReactNode;
  [key: string]: any;
}
const SmoothLink = (props: Partial<Props>) => {
    const { navbarHeight } = useContext(AppContext)

  return (
    <div 
    {...props}
    className={props.className}
    style={{
        paddingTop: navbarHeight ? navbarHeight : 0
    }}>
        {props.children}
    </div>
  )
}
export default SmoothLink;