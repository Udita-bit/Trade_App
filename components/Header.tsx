'use client';

import React from 'react';
import Link from "next/link";
import Image from "next/image";
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

const Header = () => {
    const pathname = usePathname();

  return (
    <header>
        <div className='main-container inner'>
            <Link  href="/" className='flex items-center gap-2'>
            <Image src ="/logo.jpg" alt="CoinPulse logo"
            width={30} height={30} />

            <span className='text-lg font-semibold text-white'>TradeX</span>
            </Link>

            <nav>
                <Link href='/'className={cn('nav-link',{
                    'is-active':pathname === '/',
                    'is-home':true
                })}>Home</Link>

                <p>Search Modal</p>

                <Link href="/coins" className={cn('nav-link',{
                    'is-active':pathname === '/coins',
                    'is-home':true
                    })}>All Coins</Link>

            </nav>
        </div>
    </header>
  )
}

export default Header