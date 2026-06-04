"use client"

import { useState } from "react"

import {
  motion,
  AnimatePresence
} from "framer-motion"

import {
  Bot,
  X,
  Send
} from "lucide-react"

export default function AIAssistant() {

  const [open, setOpen] = useState(false)

  const [input, setInput] = useState("")

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "👋 Hi! Welcome to Bonny Alex Portfolio.",
    },
    {
      sender: "ai",
      text: "Saya siap membantu menjelaskan project, skill, dan pengalaman 😎",
    },
  ])

  const handleSend = () => {

    if (!input.trim()) return

    const userMessage = {
      sender: "user",
      text: input,
    }

    setMessages((prev) => [...prev, userMessage])

    // SIMPLE AI RESPONSE
    setTimeout(() => {

      const aiMessage = {
        sender: "ai",
        text: "🔥 Thanks for your message! Bonny Alex will contact you soon.",
      }

      setMessages((prev) => [...prev, aiMessage])

    }, 800)

    setInput("")
  }

  return (
    <>

      {/* FLOATING BUTTON */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-8 right-8 z-[9999] flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-[0_0_40px_rgba(139,92,246,0.9)]"
      >

        {open ? <X size={28} /> : <Bot size={28} />}

      </motion.button>

      {/* CHAT BOX */}
      <AnimatePresence>

        {open && (

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 40,
              scale: 0.9,
            }}
            className="fixed bottom-28 right-8 z-[9999] flex h-[500px] w-[350px] flex-col overflow-hidden rounded-3xl border dark:border-white/10 border-black/10 bg-[#0f172a]/95 backdrop-blur-2xl"
          >

            {/* HEADER */}
            <div className="flex items-center gap-3 border-b dark:border-white/10 border-black/10 dark:bg-white/5 bg-white/70 px-6 py-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-blue-600">
                <Bot />
              </div>

              <div>

                <h3 className="font-bold text-white">
                  AI Assistant
                </h3>

                <p className="text-sm dark:text-gray-400 text-gray-600">
                  Online
                </p>

              </div>

            </div>

            {/* CHAT AREA */}
            <div className="flex-1 space-y-4 overflow-y-auto p-6">

              {messages.map((msg, index) => (

                <div
                  key={index}
                  className={`flex ${
                    msg.sender === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >

                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm text-white ${
                      msg.sender === "user"
                        ? "rounded-br-sm bg-blue-600"
                        : "rounded-bl-sm bg-violet-600"
                    }`}
                  >

                    {msg.text}

                  </div>

                </div>

              ))}

            </div>

            {/* INPUT */}
            <div className="border-t dark:border-white/10 border-black/10 p-4">

              <div className="flex items-center gap-3">

                <input
                  type="text"
                  value={input}
                  onChange={(e) =>
                    setInput(e.target.value)
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSend()
                    }
                  }}
                  placeholder="Type a message..."
                  className="flex-1 rounded-2xl border dark:border-white/10 border-black/10 bg-black/20 px-4 py-3 text-sm text-white outline-none"
                />

                <button
                  onClick={handleSend}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 text-white"
                >

                  <Send size={18} />

                </button>

              </div>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </>
  )
}