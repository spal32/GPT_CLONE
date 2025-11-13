import React, { useState } from 'react';
import ChatMessage from '../messages/ChatMessage';
import { callGemini } from '../../assets/service/gemini';
import Loader from '../../loading/Loader';


const ChatScreen = () => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [messages, setMessages] = useState([]); 

  

  const handleSendMessage = async () => {
    if (!text.trim()) return;
    
    const userMsg = { role: 'user', text };
    setMessages((prevMessages) => [...prevMessages, userMsg]);
    const currentText = text;
    setText('');
    setLoading(true);
    setError(null);

    try {
       const out = await callGemini(currentText);
       setMessages((prevMessages) => [...prevMessages, { role: 'assistant', text: out }]);
    } catch (err) {
      console.error('Send error', err);
      setError(err.message || 'An unknown error occurred.');
      setMessages((prevMessages) => prevMessages.slice(0, -1));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='p-6 h-full flex flex-col pb-5'>
      <div className='flex-1 overflow-auto mb-4'>
        {
        loading && (


          <div className="fixed h-screen w-full flex items-center 
          backdrop-blur-xs justify-center  bg-black/40 top-0 left-0">

            <Loader/>
          </div>
        )
       }
        {messages.length === 0 && (
          <div className=' text-center text-gray-500'>No messages yet. Type something to start the chat.</div>
        )}
        {messages.map((m, idx) => (
          <ChatMessage key={idx} message={m} />
        ))}
      </div>


      <div className="flex items-center gap-3 mb-10">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className='flex-1 rounded-full outline-none border border-gray-300 py-2 px-4 disabled:bg-gray-100'
          placeholder='Enter text'
          onKeyDown={(e) => { if (e.key === 'Enter' && !loading) handleSendMessage(); }}
          disabled={loading}
        />

        <button
          onClick={handleSendMessage}
          disabled={loading}
          className={"rounded-full p-3 font-semibold transition-colors bg-white text-black "}
        >
          {loading ? '...' : 'Send'}
        </button>
      </div>
    </div>
  );
};

export default ChatScreen;
