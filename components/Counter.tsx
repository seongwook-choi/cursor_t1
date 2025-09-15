'use client'

import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  const increment = () => setCount(count + 1)
  const decrement = () => setCount(count - 1)
  const reset = () => setCount(0)

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">카운터 예제</h2>
      <div className="mb-6">
        <div className="text-6xl font-bold text-blue-600 mb-4">
          {count}
        </div>
        <p className="text-gray-600">
          버튼을 클릭하여 숫자를 증가시키거나 감소시켜보세요!
        </p>
      </div>
      
      <div className="space-x-4">
        <button
          onClick={decrement}
          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
        >
          -1
        </button>
        <button
          onClick={reset}
          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
        >
          리셋
        </button>
        <button
          onClick={increment}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          +1
        </button>
      </div>
    </div>
  )
}
