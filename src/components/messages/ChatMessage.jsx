import React from 'react'

const ChatMessage = ({message}) => {
  console.log("===>",message.role)
  return (
   <div className={`w-fit px-5 py-2 text-lg rounded-full my-2 
    ${message.role === 'user'? "ml-auto bg-gray-500 text-white": "justify-start bg-white text-black"}
   `}>
    <div className="">
    {message.text}

    </div>
   </div>
  )
}

export default ChatMessage