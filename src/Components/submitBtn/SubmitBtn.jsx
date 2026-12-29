import React from 'react'
import { useFormStatus } from 'react-dom'

function SubmitBtn({ isFormValid, children, bg, hover, disabledBg, Icon, pendingMsg }) {    
    const {pending} = useFormStatus()
    const active = isFormValid && !pending
    
    const defaultBg = active ? 'bg-green-500' : 'bg-green-300'
    const defaultHover = active ? 'bg-green-700' : ''
    const defaultDisabledBg = 'bg-green-300'
    const defaultPendingMSG = 'درحال لود کردن'

    return (
        <button
            className={`${active ? (bg ?? defaultBg) : (disabledBg ?? defaultDisabledBg)} ${active ? `hover:${(hover ?? defaultHover)}` : ''} ${active ? 'cursor-pointer' : ''} flex gap-2 justify-center items-center text-white font-bold w-full rounded-md py-2 px-4 transition-colors`}
            disabled={!active}
        >
            {Icon && <Icon className={`${pending && 'animate-pulse'}`}/>}
            {pending ? (pendingMsg ?? defaultPendingMSG) : children}
        </button>
    )
}

export default SubmitBtn