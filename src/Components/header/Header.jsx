"use client"
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

function Header() {
    const [banerIndex, setBanerIndex] = useState(0)
    const headerInfo = [
        { title: 'امتیاز دهی به استاد ها', describtion: 'به استاد ها امتیاز بدهید و نظر خود را درباره تدریس آنها بگویید', btnText: 'ورود به بخش استاد ها', img: '/images/star.png', link: '/ostads/' },
        { title: 'خرید و فروش  کتاب و جزوه', describtion: 'کتاب و جزوه های مورد نظر را خرید و فروش کنید', btnText: 'ورود به بخش مبادلات', img: '/images/trade_book.png', link: '/products/' },
        { title: 'ساعت کلاس ها', describtion: 'از زمان های حضور و ساعت برگزاری کلاس استاد مورد نظر خود با خبر شوید', btnText: 'ورود به بخش استاد ها', img: '/images/clock.png', link: '/ostads/' },
        { title: 'خرید و فروش  کد غذا', describtion: 'کد غذا را خرید و فروش کنید', btnText: 'ورود به بخش مبادلات', img: '/images/trade_food.png', link: '/products/' }
    ]
    useEffect(() => {
        const interval = setInterval(() => {
            setBanerIndex(prev => {
                if (prev >= headerInfo.length - 1) {
                    return 0
                } else {
                    return prev + 1
                }
            })
        }, 5000);
        return () => clearInterval(interval)
    }, [])

    return (
        <header className="relative bg-blue-700 flex items-center w-full min-h-[200px] h-auto md:h-[50vh] md:mt-4 rounded-lg overflow-hidden">

            <div className="relative w-3/4 md:w-3/5 flex flex-col gap-3 md:gap-4 p-4 md:p-12 text-indigo-200 z-10">

                <h1 className="text-xl text-blue-950 md:text-4xl font-extrabold">
                    {headerInfo[banerIndex]?.title}
                </h1>

                <p className="text-xs md:text-xl font-medium">
                    {headerInfo[banerIndex]?.describtion}
                </p>

                <Link
                    className="bg-blue-700 w-fit font-semibold text-xs md:text-lg px-4 py-2 rounded-full text-white border-2 border-blue-950"
                    href={headerInfo[banerIndex]?.link}
                >
                    {headerInfo[banerIndex]?.btnText}
                </Link>

            </div>
            <Image
                className="absolute inset-0 w-full h-full object-cover object-[35%_center] md:object-center z-0"
                src={headerInfo[banerIndex]?.img}
                alt="banner"
                width={1800}
                height={300}
            />

        </header>
    )
}

export default Header