import React from 'react'
import ChatHistorycard from '../chathistorycard/Chathistorycard'

const Sidebar = () => {
  return (
    <div className='bg-black/80 h-screen w-full'>
      <div className="header flex items-center justify-between
       p-4 border-b border-white/20">
        <img className='h-10 w-10 rounded' src="https://play-lh.googleusercontent.com/xLGIwGS90l5Jd5hAM2QfdamFGIWmnXAz4inqZp_i3WOCAfaKDJ_03kEa_AIQMiPiQtc" alt="" />
        <div className="setting">
            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-gear-wide-connected" viewBox="0 0 16 16">
  <path d="M7.068.727c.243-.97 1.62-.97 1.864 0l.071.286a.96.96 0 0 0 1.622.434l.205-.211c.695-.719 1.888-.03 1.613.931l-.08.284a.96.96 0 0 0 1.187 1.187l.283-.081c.96-.275 1.65.918.931 1.613l-.211.205a.96.96 0 0 0 .434 1.622l.286.071c.97.243.97 1.62 0 1.864l-.286.071a.96.96 0 0 0-.434 1.622l.211.205c.719.695.03 1.888-.931 1.613l-.284-.08a.96.96 0 0 0-1.187 1.187l.081.283c.275.96-.918 1.65-1.613.931l-.205-.211a.96.96 0 0 0-1.622.434l-.071.286c-.243.97-1.62.97-1.864 0l-.071-.286a.96.96 0 0 0-1.622-.434l-.205.211c-.695.719-1.888.03-1.613-.931l.08-.284a.96.96 0 0 0-1.186-1.187l-.284.081c-.96.275-1.65-.918-.931-1.613l.211-.205a.96.96 0 0 0-.434-1.622l-.286-.071c-.97-.243-.97-1.62 0-1.864l.286-.071a.96.96 0 0 0 .434-1.622l-.211-.205c-.719-.695-.03-1.888.931-1.613l.284.08a.96.96 0 0 0 1.187-1.186l-.081-.284c-.275-.96.918-1.65 1.613-.931l.205.211a.96.96 0 0 0 1.622-.434zM12.973 8.5H8.25l-2.834 3.779A4.998 4.998 0 0 0 12.973 8.5m0-1a4.998 4.998 0 0 0-7.557-3.779l2.834 3.78zM5.048 3.967l-.087.065zm-.431.355A4.98 4.98 0 0 0 3.002 8c0 1.455.622 2.765 1.615 3.678L7.375 8zm.344 7.646.087.065z"/>
</svg>
        </div>
      </div>
      <div className=" flex justify-center gap-1 bg-gray-600 w-72 rounded-xl py-2 mx-auto mt-4 items-center text-center
      cursor-pointer hover:bg-black/30">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chat-fill" viewBox="0 0 16 16">
  <path d="M8 15c4.418 0 8-3.134 8-7s-3.582-7-8-7-8 3.134-8 7c0 1.76.743 3.37 1.97 4.6-.097 1.016-.417 2.13-.771 2.966-.079.186.074.394.273.362 2.256-.37 3.597-.938 4.18-1.234A9 9 0 0 0 8 15"/>
</svg>  Create Chat
      </div>


      <div className="chat history flex flex-col gap-2 mt-8">
            <div className="text-start px-10 flex items-center justify-start gap-2 mb-4 font-semibold">
  
            Chat History
            </div>
            
        <ChatHistorycard props={"chat history 2"}/>
        <ChatHistorycard props={"chat history 3"}/>
        <ChatHistorycard props={"chat history 4"}/>
        <ChatHistorycard props={"chat history 5"}/>
        <ChatHistorycard props={"chat history 6"}/>
      </div>
    </div>
  )
}

export default Sidebar
