import React from 'react'

const ChatHistorycard = ({props}) => {
  return (
    <div className=' w-72 rounded-xl text-start py-2 mx-auto flex justify-start items-center gap-2 text-gray-200' >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chat-fill text-gray-500" viewBox="0 0 16 16">
  <path d="M8 15c4.418 0 8-3.134 8-7s-3.582-7-8-7-8 3.134-8 7c0 1.76.743 3.37 1.97 4.6-.097 1.016-.417 2.13-.771 2.966-.079.186.074.394.273.362 2.256-.37 3.597-.938 4.18-1.234A9 9 0 0 0 8 15"/>
</svg>  {props}
    </div>
  )
}

export default ChatHistorycard