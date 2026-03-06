import React, { useState, useRef, useEffect } from 'react';
import { askQuestion } from '../services/rag.service';

const Chat = () => {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hey there! I'm here to help you unpack the policy."
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleAsk = async () => {
    const trimmed = question.trim();
    if (!trimmed || isLoading) return;

    const userMessage = { role: "user", text: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setQuestion("");
    setIsLoading(true);

    try {
      const response = await askQuestion(trimmed);
      const aiMessage = { role: "assistant", text: response.answer };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage = { role: "assistant", text: "Something went wrong. Please try again." };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleAsk();
    }
  };

  const adjustTextareaHeight = (e) => {
    e.target.style.height = 'inherit';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 200)}px`;
  };

  return (
    <div className="flex h-screen w-full bg-[#131314] text-[#e3e3e3] font-['Outfit',sans-serif]">
      {/* Sidebar Placeholder */}
      {/* <aside className="hidden md:flex flex-col w-[280px] bg-[#1e1f20] p-4 border-r border-[#444746]">
        <div className="flex items-center gap-2 mb-6 cursor-pointer">
          <svg className="w-6 h-6 text-[#c4c7c5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <span className="text-[#e3e3e3] text-lg font-medium">Menu</span>
        </div>
        <button className="flex items-center gap-3 px-4 py-3 bg-[#282a2c] hover:bg-[#333537] rounded-full text-sm font-medium transition-colors mb-4 border border-transparent hover:border-[#444746]">
          <svg className="w-5 h-5 text-[#c4c7c5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New chat
        </button>
        <div className="flex-1 overflow-y-auto mt-4 px-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <h3 className="text-xs font-semibold text-[#c4c7c5] uppercase tracking-wider mb-3 drop-shadow-sm">Recent</h3>
          <p className="text-sm text-[#e3e3e3] truncate py-2 hover:bg-[#333537]/50 px-2 rounded cursor-pointer transition-colors shadow-sm">Understanding Policy Docs</p>
        </div>
      </aside>  */}

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col relative h-full">
        {/* Header */}
        <header className="flex justify-between items-center p-4 h-[60px]">
          <div className="text-xl font-medium text-[#c4c7c5] flex items-center gap-2 cursor-pointer hover:bg-[#1e1f20] px-3 py-1.5 rounded-lg transition-colors">
            Smart RAG <span className="text-xs bg-[#282a2c] px-1.5 py-0.5 rounded text-[#8ab4f8] font-semibold border border-[#444746]">Advanced</span>
            <svg className="w-4 h-4 ml-1 text-[#c4c7c5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          <div className="w-9 h-9 flex items-center justify-center p-0.5 rounded-full bg-gradient-to-tr from-[#8ab4f8] to-[#c58af9] cursor-pointer">
            <div className="w-full h-full bg-[#131314] rounded-full flex items-center justify-center text-white font-bold text-sm">
              U
            </div>
          </div>
        </header>

        {/* Chat Feed */}
        <div className="flex-1 overflow-y-auto scroll-smooth pb-[120px] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <div className="max-w-[800px] mx-auto w-full px-4 md:px-0 py-8">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[50vh] text-center">
                <h1 className="text-5xl font-medium mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#8ab4f8] via-[#c58af9] to-[#8ab4f8]">Hello, User</h1>
                <p className="text-3xl text-[#c4c7c5] font-light">How can I help you today?</p>
              </div>
            ) : (
              messages.map((msg, index) => (
                <div key={`${msg.role}-${index}`} className={`flex gap-4 mb-8 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'assistant' && (
                    <div className="w-9 h-9 mt-1 flex-shrink-0 flex items-center justify-center">
                      <svg className="w-8 h-8 text-[#8ab4f8]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12.0001 2.39999C12.4418 7.02534 16.9748 11.5583 21.6001 12C16.9748 12.4418 12.4418 16.9748 12.0001 21.6C11.5583 16.9748 7.02534 12.4418 2.39999 12C7.02534 11.5583 11.5583 7.02534 12.0001 2.39999Z" fill="url(#gemini-gradient)" />
                        <defs>
                          <linearGradient id="gemini-gradient" x1="2.39999" y1="2.39999" x2="21.6001" y2="21.6" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#8AB4F8" />
                            <stop offset="1" stopColor="#C58AF9" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                  )}
                  <div className={`text-[1.05rem] leading-relaxed break-words py-3 ${msg.role === 'user'
                    ? 'bg-gradient-to-b from-[#2a2b2d] to-[#1e1f20] text-[#e3e3e3] px-6 rounded-3xl rounded-tr-md max-w-[85%] border border-[#444746]/40 shadow-[inset_0_1px_rgba(255,255,255,0.05),0_4px_8px_rgba(0,0,0,0.3)]'
                    : 'text-[#e3e3e3] bg-transparent max-w-[90%] px-2 whitespace-pre-wrap'
                    }`}>
                    {msg.text}
                  </div>
                </div>
              ))
            )}

            {isLoading && (
              <div className="flex gap-4 mb-8 justify-start">
                <div className="w-9 h-9 mt-1 flex-shrink-0 flex items-center justify-center">
                  <svg className="w-8 h-8 animate-spin-slow" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.0001 2.39999C12.4418 7.02534 16.9748 11.5583 21.6001 12C16.9748 12.4418 12.4418 16.9748 12.0001 21.6C11.5583 16.9748 7.02534 12.4418 2.39999 12C7.02534 11.5583 11.5583 7.02534 12.0001 2.39999Z" fill="url(#gemini-gradient-loading)" />
                    <defs>
                      <linearGradient id="gemini-gradient-loading" x1="2.39999" y1="2.39999" x2="21.6001" y2="21.6" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#8AB4F8" />
                        <stop offset="1" stopColor="#C58AF9" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <div className="text-[1.05rem] leading-relaxed break-words px-2 py-3 text-[#e3e3e3] flex items-center h-full gap-1.5 pt-4">
                  <span className="w-2 h-2 rounded-full bg-[#8ab4f8] animate-pulse"></span>
                  <span className="w-2 h-2 rounded-full bg-[#c58af9] animate-pulse" style={{ animationDelay: '0.2s' }}></span>
                  <span className="w-2 h-2 rounded-full bg-[#8ab4f8] animate-pulse" style={{ animationDelay: '0.4s' }}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-[#131314] via-[#131314] to-transparent pt-10 pb-6 px-4 md:px-0">
          <div className="max-w-[800px] mx-auto w-full">
            <div className="relative flex items-end bg-gradient-to-br from-[#2a2b2d] to-[#1e1f20] rounded-[32px] p-2 border border-[#444746]/40 transition-all shadow-[inset_0_1px_rgba(255,255,255,0.06),0_8px_16px_rgba(0,0,0,0.5)] focus-within:border-[#8ab4f8]/30 focus-within:shadow-[inset_0_1px_rgba(255,255,255,0.06),0_8px_24px_rgba(0,0,0,0.6),inset_0_2px_10px_rgba(0,0,0,0.2)]">
              <button className="p-3 text-[#c4c7c5] hover:bg-[#333537]/80 hover:text-[#e3e3e3] rounded-full transition-colors flex-shrink-0 self-end mb-1 active:scale-95">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>

              <textarea
                value={question}
                onChange={(e) => {
                  setQuestion(e.target.value);
                  adjustTextareaHeight(e);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything"
                className="flex-1 max-h-[200px] bg-transparent border-none text-[#e3e3e3] placeholder-[#c4c7c5]/70 resize-none focus:outline-none focus:ring-0 py-3.5 px-3 text-base leading-relaxed [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                rows={1}
                style={{ height: '52px' }}
              />

              <button
                onClick={handleAsk}
                disabled={!question.trim() || isLoading}
                className={`p-3 rounded-full transition-all flex-shrink-0 ml-1 self-end mb-1 ${question.trim() && !isLoading
                  ? 'text-black bg-[#e3e3e3] hover:bg-white scale-100'
                  : 'text-[#444746] bg-transparent scale-90'
                  }`}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <p className="text-center text-[11px] text-[#c4c7c5] mt-3">Smart RAG may display inaccurate info, so double-check its responses.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Chat;
