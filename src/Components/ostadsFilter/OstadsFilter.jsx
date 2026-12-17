"use client"
import React, { useEffect, useState } from 'react'
import { Accordion, AccordionDetails, AccordionSummary, Drawer, Typography } from '@mui/material'
import { ChevronDown, Funnel, FunnelX } from 'lucide-react'
import useOstadsFilters from '@/app/hooks/useOstadsFilters'
import { useFilterOstadStore } from '@/store/useFilterOstadStore'

function OstadsFilter() {
    const order = useFilterOstadStore(state => state.order)
    const degrees = useFilterOstadStore(state => state.degrees)
    const category = useFilterOstadStore(state => state.category)
    const setOrder = useFilterOstadStore(state => state.setOrder)
    const setDegrees = useFilterOstadStore(state => state.setDegrees)
    const setCategory = useFilterOstadStore(state => state.setCategory)
    const clearFilters = useFilterOstadStore(state => state.clearFilters);
    const { data } = useOstadsFilters({ order, degrees, category })
    const [hasFilter, setHasFilter] = useState(false)
    const [drawerStatus, setDrawerStatus] = useState(false)

    const clearFiltersHadler = () => {
        setHasFilter(false)
        clearFilters()
    };

    useEffect(() => {
        if (order || degrees.length || category) setHasFilter(true)
    }, [order, degrees, category])


    return (
        <>
            <div className=' md:hidden flex justify-start p-2 gap-2'>
                <button
                    className='flex justify-between hover:bg-zinc-700 items-center border-2 border-[#0056AA] text-[#0056AA] font-medium px-2 py-1 rounded-md transition-colors '
                    onClick={() => setDrawerStatus(prev => !prev)}
                >
                    <h2>فیلتر</h2>
                    <Funnel size={16} />
                </button>
                {
                    hasFilter &&
                    <button
                        className='flex justify-between hover:bg-zinc-700 items-center border-2 border-[#0056AA] text-[#0056AA] font-medium px-2 py-1 rounded-md transition-colors'
                        onClick={clearFiltersHadler}
                    >
                        <FunnelX size={16} />
                        <h2>حذف فیلتر ها</h2>
                    </button>
                }
            </div>

            <div
                className='w-full flex-wrap justify-start hidden bg-zinc-950 border-2 border-[#0056AA] text-zinc-100 font-medium
                    md:flex md:h-fit md:flex-col md:items-start md:p-2 md:space-y-2 md:rounded-md
                '>
                <span className='flex items-center gap-1'>
                    <Funnel size={16} />
                    <h2>فیلتر</h2>
                </span>

                {
                    hasFilter &&
                    <button
                            className='w-full flex justify-start items-center gap-1 text-[#0056AA] hover:bg-blue-200 text-xs font-bold border border-[#0056AA] p-3 rounded-sm transition-colors'
                        onClick={clearFiltersHadler}
                    >
                        <FunnelX size={16} />
                        <h2>حذف فیلتر ها</h2>
                    </button>
                }
                <Accordion sx={{
                    width: '100%',
                    bgcolor: '#0056AA',
                    color: '#FFFFFF',
                    borderRadius: '8px',
                    overflow: 'hidden',
                }} >
                    <AccordionSummary
                        expandIcon={<ChevronDown />}
                        aria-controls="panel1-content"
                        id="panel1-header"
                        className='bg-[#0056AA] text-blue-500'
                    >
                        <Typography component="span" fontWeight={900}>ترتیب</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <span className='flex justify-between p-1 hover:bg-blue-600 hover:border hover:border-gray-400 transition-colors rounded-md cursor-pointer'>
                            <h3>بیشترین امتیاز</h3>
                            <input
                                type="radio"
                                id="mRate"
                                value="desc"
                                checked={order.rate === 'desc'}
                                onChange={e => setOrder({ rate: e.target.value })}
                            />
                        </span>
                        <span className='flex justify-between p-1 hover:bg-blue-600 hover:border hover:border-gray-400 transition-colors rounded-md cursor-pointer'>
                            <h3>بیشترین سابقه</h3>
                            <input
                                type="radio"
                                id="MExperienced"
                                value='asc'
                                checked={order.startYear === 'asc'}
                                onChange={e => setOrder({ startYear: e.target.value })}
                            />
                        </span>
                        <span className='flex justify-between p-1 hover:bg-blue-600 hover:border hover:border-gray-400 transition-colors rounded-md cursor-pointer'>
                            <h3>کمترین سابقه</h3>
                            <input
                                type="radio"
                                id="LExperienced"
                                value="desc"
                                checked={order.startYear === 'desc'}
                                onChange={e => setOrder({ startYear: e.target.value })}
                            />
                        </span>
                    </AccordionDetails>
                </Accordion>
                <Accordion sx={{
                    width: '100%',
                    bgcolor: '#0056AA',
                    color: '#FFFFFF',
                    borderRadius: '8px',
                    overflow: 'hidden',
                }} >
                    <AccordionSummary
                        expandIcon={<ChevronDown />}>
                        <Typography component="span" fontWeight={900}>مدرک</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <div className='hover:border border-gray-300 rounded-md outline-0 px-1 hover:bg-blue-600 hover:border-gray-400 cursor-pointer transition-colors flex justify-between gap-2 p-2'>
                            <h3>دیپلم</h3>
                            <input
                                type="checkbox"
                                className="border border-gray-300 rounded-md outline-0 px-1 hover:bg-blue-600 hover:border-gray-400 cursor-pointer transition-colors"
                                onChange={e => setDegrees('diploma')}
                                checked={degrees.includes('diploma')}
                            />
                        </div>
                        <div className='hover:border border-gray-300 rounded-md outline-0 px-1 hover:bg-blue-600 hover:border-gray-400 cursor-pointer transition-colors flex justify-between gap-2 p-2'>
                            <h3>کاردانی</h3>
                            <input
                                type="checkbox"
                                className="border border-gray-300 rounded-md outline-0 px-1 hover:bg-blue-600 hover:border-gray-400 cursor-pointer transition-colors"
                                onChange={e => setDegrees('associate')}
                                checked={degrees.includes('associate')}
                            />
                        </div>
                        <div className='hover:border border-gray-300 rounded-md outline-0 px-1 hover:bg-blue-600 hover:border-gray-400 cursor-pointer transition-colors flex justify-between gap-2 p-2 '>
                            <h3>کارشناسی</h3>
                            <input
                                type="checkbox"
                                className="border border-gray-300 rounded-md outline-0 px-1 hover:bg-blue-600 hover:border-gray-400 cursor-pointer transition-colors"
                                onChange={e => setDegrees('bachelor')}
                                checked={degrees.includes('bachelor')}
                            />
                        </div>
                        <div className='hover:border border-gray-300 rounded-md outline-0 px-1 hover:bg-blue-600 hover:border-gray-400 cursor-pointer transition-colors flex justify-between gap-2 p-2 '>
                            <h3>کارشناسی ارشد</h3>
                            <input
                                type="checkbox"
                                className="border border-gray-300 rounded-md outline-0 px-1 hover:bg-blue-600 hover:border-gray-400 cursor-pointer transition-colors"
                                onChange={e => setDegrees('master')}
                                checked={degrees.includes('master')}
                            />
                        </div>
                        <div className='hover:border border-gray-300 rounded-md outline-0 px-1 hover:bg-blue-600 hover:border-gray-400 cursor-pointer transition-colors flex justify-between gap-2 p-2 '>
                            <h3>دکترا</h3>
                            <input
                                type="checkbox"
                                className="border border-gray-300 rounded-md outline-0 px-1 hover:bg-blue-600 hover:border-gray-400 cursor-pointer transition-colors"
                                onChange={e => setDegrees('PhD')}
                                checked={degrees.includes('PhD')}
                            />
                        </div>

                    </AccordionDetails>
                </Accordion>
                <Accordion sx={{
                    width: '100%',
                    bgcolor: '#0056AA',
                    color: '#FFFFFF',
                    borderRadius: '8px',
                    overflow: 'hidden',
                }} >
                    <AccordionSummary
                        expandIcon={<ChevronDown />}
                        aria-controls="panel1-content"
                        id="panel1-header"
                    >
                        <Typography component="span" fontWeight={900}>نوع دروس</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <span className='flex justify-between p-1 hover:bg-blue-600 hover:border hover:border-gray-400 transition-colors rounded-md cursor-pointer'>
                            <h3>تخصصی</h3>
                            <input
                                type="radio"
                                value="specialized"
                                checked={category === 'specialized'}
                                onChange={e => setCategory(e.target.value)}
                            />
                        </span>
                        <span className='flex justify-between p-1 hover:bg-blue-600 hover:border hover:border-gray-400 transition-colors rounded-md cursor-pointer'>
                            <h3>عمومی</h3>
                            <input
                                type="radio"
                                value="general"
                                checked={category === 'general'}
                                onChange={e => setCategory(e.target.value)}
                            />
                        </span>
                    </AccordionDetails>
                </Accordion>

            </div>
            <div className='md:hidden'>
                <Drawer
                    anchor="bottom"
                    open={drawerStatus}
                    onClose={() => setDrawerStatus(prev => !prev)}
                >
                    <div className='bg-zinc-950 space-y-2 p-4'>
                        <h2 className='p-2 text-white text-xl font-medium'>فیلتر ها</h2>
                        <Accordion sx={{
                            width: '100%',
                            bgcolor: '#0056AA',
                            color: '#FFFFFF',
                            borderRadius: '8px',
                            overflow: 'hidden',
                        }} >
                            <AccordionSummary
                                expandIcon={<ChevronDown />}
                                aria-controls="panel1-content"
                                id="panel1-header"
                            >
                                <Typography component="span" fontWeight={900}>ترتیب</Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                                <span className='flex justify-between p-1 hover:bg-blue-600 hover:border hover:border-gray-400 transition-colors rounded-md cursor-pointer'>
                                    <h3>بیشترین امتیاز</h3>
                                    <input
                                        type="radio"
                                        id="mrate"
                                        value="asc"
                                        checked={order.rate === 'asc'}
                                        onChange={e => setOrder({ rate: e.target.value })}
                                    />
                                </span>
                                <span className='flex justify-between p-1 hover:bg-blue-600 hover:border hover:border-gray-400 transition-colors rounded-md cursor-pointer'>
                                    <h3>بیشترین سابقه</h3>
                                    <input
                                        type="radio"
                                        id="MExperienced"
                                        value='asc'
                                        checked={order.experience === 'asc'}
                                        onChange={e => setOrder({ experience: e.target.value })}
                                    />
                                </span>
                                <span className='flex justify-between p-1 hover:bg-blue-600 hover:border hover:border-gray-400 transition-colors rounded-md cursor-pointer'>
                                    <h3>کمترین سابقه</h3>
                                    <input
                                        type="radio"
                                        id="LExperienced"
                                        value="desc"
                                        checked={order.experience === 'desc'}
                                        onChange={e => setOrder({ experience: e.target.value })}
                                    />
                                </span>
                            </AccordionDetails>
                        </Accordion>
                        <Accordion sx={{
                            width: '100%',
                            bgcolor: '#0056AA',
                            color: '#FFFFFF',
                            borderRadius: '8px',
                            overflow: 'hidden',
                        }} >
                            <AccordionSummary
                                expandIcon={<ChevronDown />}>
                                <Typography component="span" fontWeight={900}>مدرک</Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                                <div className='flex justify-between gap-2 p-2'>
                                    <h3>دیپلم</h3>
                                    <input
                                        type="checkbox"
                                        className="border border-gray-300 rounded-md outline-0 px-1 hover:bg-blue-600 hover:border-gray-400 cursor-pointer transition-colors"
                                        onChange={e => setDegrees('diploma')}
                                    />
                                </div>
                                <div className='flex justify-between gap-2 p-2'>
                                    <h3>کاردانی</h3>
                                    <input
                                        type="checkbox"
                                        className="border border-gray-300 rounded-md outline-0 px-1 hover:bg-blue-600 hover:border-gray-400 cursor-pointer transition-colors"
                                        onChange={e => setDegrees('associate')}
                                    />
                                </div>
                                <div className='flex justify-between gap-2 p-2 '>
                                    <h3>کارشناسی</h3>
                                    <input
                                        type="checkbox"
                                        className="border border-gray-300 rounded-md outline-0 px-1 hover:bg-blue-600 hover:border-gray-400 cursor-pointer transition-colors"
                                        onChange={e => setDegrees('bachelor')}
                                    />
                                </div>
                                <div className='flex justify-between gap-2 p-2'>
                                    <h3>کارشناسی ارشد</h3>
                                    <input
                                        type="checkbox"
                                        className="border border-gray-300 rounded-md outline-0 px-1 hover:bg-gray-100 hover:border-gray-400 cursor-pointer transition-colors"
                                        onChange={e => setDegrees('master')}
                                    />
                                </div>
                                <div className='flex justify-between gap-2 p-2'>
                                    <h3>دکترا</h3>
                                    <input
                                        type="checkbox"
                                        className="border border-gray-300 rounded-md outline-0 px-1 hover:bg-gray-100 hover:border-gray-400 cursor-pointer transition-colors"
                                        onChange={e => setDegrees('PhD')}
                                    />
                                </div>
                            </AccordionDetails>
                        </Accordion>
                        <Accordion sx={{
                            width: '100%',
                            bgcolor: '#0056AA',
                            color: '#FFFFFF',
                            borderRadius: '8px',
                            overflow: 'hidden',
                        }} >
                            <AccordionSummary
                                expandIcon={<ChevronDown />}
                                aria-controls="panel1-content"
                                id="panel1-header"
                            >
                                <Typography component="span" fontWeight={900}>نوع دروس</Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                                <span className='flex justify-between p-1 hover:bg-gray-100 hover:border hover:border-gray-400 transition-colors rounded-md cursor-pointer'>
                                    <h3>تخصصی</h3>
                                    <input
                                        type="radio"
                                        value="specialized"
                                        checked={category === 'specialized'}
                                        onChange={e => setCategory(e.target.value)}
                                    />
                                </span>
                                <span className='flex justify-between p-1 hover:bg-gray-100 hover:border hover:border-gray-400 transition-colors rounded-md cursor-pointer'>
                                    <h3>عمومی</h3>
                                    <input
                                        type="radio"
                                        value="general"
                                        checked={category === 'general'}
                                        onChange={e => setCategory(e.target.value)}
                                    />
                                </span>
                            </AccordionDetails>
                        </Accordion>
                    </div>

                </Drawer>
            </div>
        </>
    )
}

export default OstadsFilter