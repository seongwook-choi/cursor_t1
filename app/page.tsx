'use client'

import { useState } from 'react'
import Counter from '@/components/Counter'
import TodoList from '@/components/TodoList'
import UserCard from '@/components/UserCard'

export default function Home() {
  const [activeTab, setActiveTab] = useState('counter')

  return (
    <div className="p-4">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
        Next.js Cursor AI 샘플 프로젝트
      </h1>
      
      <div className="mb-6">
        <p className="text-lg text-gray-600 text-center mb-6">
          Next.js 14 App Router와 Cursor AI를 활용한 다양한 기능들을 체험해보세요!
        </p>
        
        {/* 탭 네비게이션 */}
        <div className="flex justify-center space-x-4 mb-8">
          <button
            onClick={() => setActiveTab('counter')}
            className={`px-4 py-2 rounded-lg ${
              activeTab === 'counter' 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            카운터
          </button>
          <button
            onClick={() => setActiveTab('todo')}
            className={`px-4 py-2 rounded-lg ${
              activeTab === 'todo' 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            할 일 목록
          </button>
          <button
            onClick={() => setActiveTab('user')}
            className={`px-4 py-2 rounded-lg ${
              activeTab === 'user' 
                ? 'bg-blue-500 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            사용자 정보
          </button>
        </div>
      </div>

      {/* 탭 컨텐츠 */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        {activeTab === 'counter' && <Counter />}
        {activeTab === 'todo' && <TodoList />}
        {activeTab === 'user' && <UserCard />}
      </div>

      {/* 기능 소개 */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-3 text-blue-600">🚀 Next.js 14</h3>
          <p className="text-gray-600">
            최신 App Router를 사용한 서버 컴포넌트와 클라이언트 컴포넌트의 효율적인 활용
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-3 text-green-600">⚡ TypeScript</h3>
          <p className="text-gray-600">
            타입 안전성을 보장하는 TypeScript로 더 안정적인 개발 환경 제공
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-3 text-purple-600">🎨 Tailwind CSS</h3>
          <p className="text-gray-600">
            유틸리티 퍼스트 CSS 프레임워크로 빠르고 일관된 스타일링
          </p>
        </div>
      </div>
    </div>
  )
}
