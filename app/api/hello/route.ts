import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const name = searchParams.get('name') || 'World'

  return NextResponse.json({
    message: `안녕하세요, ${name}님!`,
    timestamp: new Date().toISOString(),
    method: 'GET'
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    return NextResponse.json({
      message: `POST 요청을 받았습니다: ${body.message || '메시지 없음'}`,
      receivedData: body,
      timestamp: new Date().toISOString(),
      method: 'POST'
    })
  } catch (error) {
    return NextResponse.json(
      { error: '잘못된 JSON 형식입니다.' },
      { status: 400 }
    )
  }
}

