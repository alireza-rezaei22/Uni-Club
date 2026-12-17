import React from 'react'

function CategoryItem({ route, selectCategory }) {
    const { Icon, text, value } = route
    // const 
    return (
        <button
            onClick={() => selectCategory(value)}
            className='flex-1 min-w-24 max-w-full h-24 bg-[#0056AA] text-white rounded-md flex flex-col gap-2 justify-center items-center m-2 text-xs cursor-pointer
                md:h-fit md:flex-row md:justify-start md:p-2 md:m-1 hover:bg-blue-700'>
            <Icon />
            {text}
        </button>
    )
}

export default CategoryItem