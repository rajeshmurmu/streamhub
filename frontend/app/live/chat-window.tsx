import React from 'react'

export default function ChatWindow() {
    return (
        <div className='p-4 h-[76vh]'>
            <h2 className='text-xl text-white font-semibold mb-4'>Chat Window</h2>
            <div className='h-full bg-gray-900 p-2 mb-4 rounded-2xl overflow-auto w-full'>
                {/* Chat messages will go here */}
                <p className='text-gray-500'>No messages yet.</p>
            </div>

            <div className="fixed bottom-4 w-screen  left-0 ">
                <div className="chat_input_wrapper w-4/5 xl:w-3/5 rounded-2xl mx-auto xl:mx-32 p-4 xl:p-8 bg-gray-800 h-full">
                    <textarea placeholder='Type your message here...' name="message" id="message" className='w-full resize-none text-background border-none outline-none xl:text-xl bg-transparent   overflow-y-scroll [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]' rows={3}></textarea>
                    <div className="flex items-center justify-end">
                        <button id="ask"
                            className="bg-neutral-300 px-4 py-1 text-black rounded-2xl cursor-pointer hover:bg-gray-300">send message</button>
                    </div>
                </div>

            </div>
        </div>
    )
}
