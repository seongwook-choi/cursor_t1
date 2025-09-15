'use client'

import { useState, useEffect } from 'react'

interface User {
  id: number
  name: string
  email: string
  avatar: string
  role: string
}

export default function UserCard() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // API에서 사용자 정보 가져오기 시뮬레이션
    const fetchUser = async () => {
      setLoading(true)
      try {
        const response = await fetch('/api/user')
        const userData = await response.json()
        setUser(userData)
      } catch (error) {
        console.error('사용자 정보를 가져오는데 실패했습니다:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [])

  if (loading) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">사용자 정보</h2>
        <div className="animate-pulse">
          <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4"></div>
          <div className="h-4 bg-gray-300 rounded w-1/2 mx-auto mb-2"></div>
          <div className="h-4 bg-gray-300 rounded w-1/3 mx-auto"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">사용자 정보</h2>
      
      {user ? (
        <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm mx-auto">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
          />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {user.name}
          </h3>
          <p className="text-gray-600 mb-2">{user.email}</p>
          <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
            {user.role}
          </span>
        </div>
      ) : (
        <div className="text-gray-500">
          <p>사용자 정보를 불러올 수 없습니다.</p>
        </div>
      )}
      
      <div className="mt-6 text-sm text-gray-600">
        <p>이 정보는 API 라우트에서 가져온 데이터입니다.</p>
      </div>
    </div>
  )
}

