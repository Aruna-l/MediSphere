import React, { useState } from 'react'

const ChatBot = () => {

  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])

  const sendMessage = (text) => {

    let reply = ''

    if (text === 'Book Appointment') {
      reply = 'You can book appointments from the Doctors page.'
    }
    else if (text === 'Find Doctors') {
      reply = 'Browse doctors by speciality and availability.'
    }
    else if (text === 'Emergency Help') {
      reply = 'Please contact emergency healthcare services immediately.'
    }
    else {
      reply = 'Our healthcare assistant is here to help you.'
    }

    setMessages([...messages,
      { user: text },
      { bot: reply }
    ])
  }

  return (
    <div>

      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className='fixed bottom-6 right-6 bg-primary text-white w-14 h-14 rounded-full shadow-lg text-2xl z-50'
      >
        💬
      </button>

      {/* Chat Box */}
      {open && (
        <div className='fixed bottom-24 right-6 w-80 bg-white shadow-2xl rounded-2xl p-4 z-50 border'>

          <h2 className='text-lg font-semibold mb-4 text-primary'>
            MediSphere Assistant
          </h2>

          <div className='h-64 overflow-y-auto flex flex-col gap-3 mb-4'>

            {messages.map((msg, index) => (
              <div key={index}>
                {msg.user && (
                  <p className='bg-primary text-white p-2 rounded-lg text-sm ml-auto w-fit'>
                    {msg.user}
                  </p>
                )}

                {msg.bot && (
                  <p className='bg-gray-100 p-2 rounded-lg text-sm w-fit'>
                    {msg.bot}
                  </p>
                )}
              </div>
            ))}

          </div>

          <div className='flex flex-wrap gap-2'>

            <button
              onClick={() => sendMessage('Book Appointment')}
              className='bg-slate-100 px-3 py-1 rounded-full text-sm'
            >
              Book Appointment
            </button>

            <button
              onClick={() => sendMessage('Find Doctors')}
              className='bg-slate-100 px-3 py-1 rounded-full text-sm'
            >
              Find Doctors
            </button>

            <button
              onClick={() => sendMessage('Emergency Help')}
              className='bg-slate-100 px-3 py-1 rounded-full text-sm'
            >
              Emergency
            </button>

          </div>

        </div>
      )}

    </div>
  )
}

export default ChatBot