import React from 'react'
import Image from 'next/image';

const AuthHeader = () => {
    return (
        <div className='h-11 border-b border-b-neutral-200 w-full flex items-center justify-center'>
            <Image src="/images/logo.svg" alt='logo' width={28} height={28} />
            <p className='text-neutral-900 font-bold text-sm leading-5 dark:pl-2'>FranChat</p>
        </div>
    )
}

export default AuthHeader;