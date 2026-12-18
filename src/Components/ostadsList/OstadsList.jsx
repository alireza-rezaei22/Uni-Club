"use client"
import React, { useEffect, useState } from 'react'
import { useOstadsStore } from '@/store/useOstadsStore';
import { useAuthStore } from '@/store/useAuthStore';
import { UseMarkStore } from '@/store/useMarkesStore';
import Loading from '../loading/Loading';
import { SearchX } from 'lucide-react';
import PopUp from '../popUp/PopUp';
import OstadItem from '../ostadItem/OstadItem';
import { Pagination } from '@mui/material';
import { useFilterOstadStore } from '@/store/useFilterOstadStore';
import useOstadsFilters from '@/app/hooks/useOstadsFilters';

export default function OstadsList({ ostadsArray }) {
    const ostads = useOstadsStore(state => state.ostads)
    const setOstads = useOstadsStore(state => state.setOstads)
    const ostadsCount = useOstadsStore(state => state.count)
    const setOstadsCount = useOstadsStore(state => state.setOstadsCount)
    const userData = useAuthStore(state => state.user)
    const [loading, setLoading] = useState(true)
    const UserMarkeds = UseMarkStore(state => state.marks)
    const setUserMarkeds = UseMarkStore(state => state.setMarks)

    const currentPage = useFilterOstadStore(state => state.currentPage)
    const setCurrentPage = useFilterOstadStore(state => state.setCurrentPage)

    useOstadsFilters()
    const handlePagination = (event, value) => {
        setCurrentPage(value)
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    useEffect(() => {
        if (ostadsArray?.status === 200) {
            setOstads(ostadsArray.ostadsItems)
            setOstadsCount(ostadsArray.ostadsCount)
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        if (userData) {
            const getMarked = async () => {
                const res = await fetch(`/api/markItems`)
                const data = await res.json()
                setUserMarkeds(data.markedItems)
            }
            getMarked()
        }
    }, [ostads, userData])

    return (
        <div className='flex-1 flex justify-center w-full'>
            {
                loading ?
                    <Loading />
                    :
                    <div className='flex flex-col'>
                        <div className='flex flex-wrap items-start w-full h-full'>

                            {ostads?.length ?
                                ostads.map(ostad => {
                                    return <div key={ostad._id} className='w-full md:w-1/2 p-2'>
                                        <OstadItem key={ostad._id} ostad={ostad} commentsCount={ostad.commentsCount} />
                                    </div>
                                }) :
                                <PopUp Icon={SearchX} msg={'هیچ استادی یافت نشد'} />
                            }
                        </div>
                        {ostads?.length ?
                            <Pagination
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    margin: '20px',
                                }}
                                color='primary'
                                count={Math.ceil(ostadsCount / 8)}
                                page={currentPage}
                                dir="ltr"
                                onChange={handlePagination}
                            /> : 
                            <></>
                        }
                    </div>
            }
        </div>


    )
}
