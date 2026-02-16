import React from 'react'

export default function loading() {
  return (
    <div className="h-screen flex justify-center items-center">
        <div className='animate-spin rounded-full h-32 w-32 border-b'></div>
    </div>
  )
}
