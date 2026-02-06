'use client'
import { useEffect, useState } from "react"
import { io } from "socket.io-client"

const socket = io("http://localhost:3001")

export default function ChatRoom({conversationId}){
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");

    useEffect(() => {
        socket.emit("join", conversationId);

        socket.on("message", (msg) => {
            setMessages((prev) => [...prev, msg])
        })

        return () => {
            socket.off("message")
        }
    }, [conversationId])

    useEffect(() => {
    fetch(`/api/messages?id=${conversationId}`)
        .then(res => res.json())
        .then(setMessages)
    }, [conversationId])


    const sendMessage = () => {
        socket.emit("message", {
            conversationId,
            content: input,
        })
        setInput("")
    }

    return(
        <div>
            <div>
                {messages.map((message, index) => (
                    <div key={index}>
                        {message.content}
                    </div>
                ))}
            </div>

            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />
            <button onClick={sendMessage}>send</button>
        </div>
    )

}