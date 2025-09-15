import { NextResponse } from 'next/server'

export async function GET() {
  // 실제 프로젝트에서는 데이터베이스에서 사용자 정보를 가져옵니다
  const user = {
    id: 1,
    name: '김개발',
    email: 'kim.dev@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    role: '프론트엔드 개발자'
  }

  // API 응답 지연 시뮬레이션
  await new Promise(resolve => setTimeout(resolve, 1000))

  return NextResponse.json(user)
}

