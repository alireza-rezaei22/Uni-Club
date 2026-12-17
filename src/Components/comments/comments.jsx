"use client"
import { useEffect, useState, useContext } from "react"
import Comment from '../comment/comment'
import toast from "react-hot-toast"
import { MessagesSquareIcon, PenSquareIcon, Send } from "lucide-react"
import { useFormStatus } from "react-dom"
import SubmitBtn from "../submitBtn/SubmitBtn"

export default function Comments({ initComments, ostadId }) {
    const [comments, setComments] = useState([])
    const [userComment, setUserComment] = useState('')
    const { pending } = useFormStatus()
    useEffect(() => {
        setComments(initComments)
    }, [])

    const submitComment = async () => {
        const userInput = userComment
        if (userInput) {
            try {
                const res = await fetch(`/api/comments/${ostadId}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(
                        userInput
                    )
                })
                const data = await res.json()

                if (data.status == 201) {
                    toast.success(data.msg, { position: 'bottom-center' })
                    setUserComment('')
                    setComments(data.newComments)
                } else {
                    toast.error(data.error, { position: 'bottom-center' })
                }
            } catch (error) {
                console.log(error);
            }
        }
    }
    return (
        <div className="bg-zinc-950 text-zinc-200 border-2 border-[#0056AA] flex flex-col items-center rounded-xl px-5 py-8 mt-5 ">
            <span className='flex gap-2 items-center'>
                <MessagesSquareIcon />
                <h2 className='text-xl'>دیدگاه دانشجوایان درباره استاد</h2>
            </span>
            <div className="self-start mt-8 mb-10 w-full">
                {(comments.length > 0) ? comments.map(comment => {
                    return <Comment key={comment._id} {...comment} />
                }) :
                    <Comment />
                }
            </div>
            <form action={submitComment} className="border-2 border-blue-700 w-full flex flex-col justify-center gap-y-2 items-center text-zinc-900 rounded-xl px-10 py-4">
                <span className='self-start text-white flex gap-2 items-center font-bold'>
                    <PenSquareIcon />
                    <h2>ثبت دیدگاه</h2>
                </span>

                <textarea
                    className="bg-zinc-900 text-white w-[100%] h-32 px-4 py-2 rounded-xl outline-none resize-none overflow-y-auto"
                    value={userComment}
                    placeholder={'دیدگاه خود را درباره استاد به اشتراک بگذارید ...'}
                    onChange={e => setUserComment(e.target.value)}
                >

                </textarea>
                <span className="px-4 py-2">
                    <SubmitBtn isFormValid={userComment.trim().length > 0} bg={'bg-[#0056AA]'} hover={'bg-blue-700'} disabledBg={'bg-blue-400'} Icon={Send} pendingMsg={'درحال ثبت دیدگاه'}>ثبت دیدگاه</SubmitBtn>
                </span>

            </form>
        </div>
    )
}