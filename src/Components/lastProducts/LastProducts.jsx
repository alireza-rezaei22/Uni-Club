import connectToDB from '@/configs/DB'
import React from 'react'
import Link from 'next/link'
import { ChevronLeft, CloudOffIcon, Megaphone } from 'lucide-react'
import productModel from '@/model/product'
import ProductItem from '../productItem/ProductItem'

export const revalidate = 30000
async function LastProducts() {
    try {
        await connectToDB()
        const lastItems = await productModel.find({}).sort({ created_at: -1 }).limit(5).lean()
        const plainItems = JSON.parse(JSON.stringify(lastItems))

        return (
            <div className="bg-[#001225] w-full mt-5 p-2 rounded-md flex flex-col gap-1">
                <div className='flex justify-between px-3 py-2 text-sm md:text-xl items-center'>
                    <span className='flex gap-2 text-indigo-200'>
                        <Megaphone />
                        <h3 className="font-semibold ">آخرین آگهی ها</h3>
                    </span>
                    <Link href='/products/' className="text-indigo-200 min-w-24 text-sm flex justify-center items-center cursor-pointer py-1 hover:bg-blue-300 hover:text-blue-500 rounded-full transition-colors">
                        مشاهده همه
                        <ChevronLeft />
                    </Link>
                </div>
                <div className="flex gap-3 overflow-x-scroll hide-scrollbar px-2">
                    {plainItems.map(item => (
                        <ProductItem key={item._id} product={item} />
                    ))}
                </div>
            </div>
        )
    } catch {
        return (
            <div className="bg-[#001225] w-full mt-5 p-2 rounded-md flex flex-col gap-1">
                <div className='flex justify-between px-3 py-2 text-sm md:text-xl items-center'>
                    <span className='flex gap-2 text-indigo-200'>
                        <Megaphone />
                        <h3 className="font-semibold ">آخرین آگهی ها</h3>
                    </span>
                    <Link href='/products/' className="text-indigo-200 min-w-24 text-sm flex justify-center items-center cursor-pointer py-1 hover:bg-blue-300 hover:text-blue-500 rounded-full transition-colors">
                        مشاهده همه
                        <ChevronLeft />
                    </Link>
                </div>
                <div className="flex flex-col justify-center items-center gap-2 text-white p-2">
                    <CloudOffIcon size={42} />
                    <span>
                        اشکالی در دریافت رخ داد
                    </span>
                </div>
            </div>
        )
    }
}

export default LastProducts