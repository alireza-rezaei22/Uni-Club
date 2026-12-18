"use client"
import React, { useEffect, useState } from 'react'
import ProductItem from "@/Components/productItem/ProductItem";
import { useProductsStore } from '@/store/uesProductsStore';
import { useAuthStore } from '@/store/useAuthStore';
import { UseMarkStore } from '@/store/useMarkesStore';
import Loading from '../loading/Loading';
import { SearchX } from 'lucide-react';
import PopUp from '../popUp/PopUp';
import { Pagination } from '@mui/material';
import useFilters from '@/app/hooks/useFilters';
import { useFilterSotre } from '@/store/useFilterStore';

export default function Products({ productsList }) {
    const products = useProductsStore(state => state.products)
    const setProducts = useProductsStore(state => state.setProducts)
    const ProductsCount = useProductsStore(state => state.count)
    const setProductsCount = useProductsStore(state => state.setProductsCount)
    const userData = useAuthStore(state => state.user)
    const [loading, setLoading] = useState(true)
    const productsmarked = UseMarkStore(state => state.marks)
    const setProductsMarked = UseMarkStore(state => state.setMarks)
    const currentPage = useFilterSotre(state => state.currentPage)
    const setCurrentPage = useFilterSotre(state => state.setCurrentPage)

    useFilters()
    const handlePagination = (event, value) => {
        setCurrentPage(value)
        window.scrollTo({ top: 0, behavior: 'smooth' })

    }
    useEffect(() => {
        if (productsList?.status === 200) {
            setProducts(productsList.productsItems)
            setProductsCount(productsList.productsCount)
            setLoading(false)
        }
    }, [])
    useEffect(() => {

        if (userData) {
            const getMarked = async () => {
                const res = await fetch(`/api/markProducts`)
                const data = await res.json()
                setProductsMarked(data.markedProductsItems)
            }
            getMarked()
        }
    }, [products, userData])

    return (
        <div className='flex-1 flex justify-center w-full'>
            {
                loading ?
                    <Loading />
                    :
                    <div className='flex flex-col'>
                        <div className='flex flex-wrap items-start w-full h-full'>

                            {products.length ?
                                products.map(product => {
                                    return <div key={product._id} className='w-full md:w-1/2 p-2'>
                                        <ProductItem product={product} />
                                    </div>
                                }) :
                                <PopUp Icon={SearchX} msg={'هیچ محصولی یافت نشد'} />
                            }

                        </div>
                        {products?.length ?
                            <Pagination
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    margin: '20px',
                                }}
                                color='primary'
                                count={Math.ceil(ProductsCount / 8)}
                                page={currentPage}
                                dir="ltr"
                                onChange={handlePagination}
                            />: 
                            <></>
                        }
                    </div>
            }
        </div>
    )
}
