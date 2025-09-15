import { NextRequest, NextResponse } from 'next/server'

// 간단한 인메모리 저장소 (실제 프로젝트에서는 데이터베이스 사용)
let todos = [
  { id: 1, text: 'Next.js 프로젝트 설정하기', completed: true },
  { id: 2, text: '컴포넌트 만들기', completed: true },
  { id: 3, text: 'API 라우트 구현하기', completed: false },
]

export async function GET() {
  return NextResponse.json(todos)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { text } = body

    if (!text) {
      return NextResponse.json(
        { error: '할 일 내용이 필요합니다.' },
        { status: 400 }
      )
    }

    const newTodo = {
      id: Date.now(),
      text,
      completed: false
    }

    todos.push(newTodo)

    return NextResponse.json(newTodo, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: '잘못된 요청입니다.' },
      { status: 400 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, completed } = body

    const todoIndex = todos.findIndex(todo => todo.id === id)
    
    if (todoIndex === -1) {
      return NextResponse.json(
        { error: '할 일을 찾을 수 없습니다.' },
        { status: 404 }
      )
    }

    todos[todoIndex].completed = completed

    return NextResponse.json(todos[todoIndex])
  } catch (error) {
    return NextResponse.json(
      { error: '잘못된 요청입니다.' },
      { status: 400 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = parseInt(searchParams.get('id') || '0')

    const todoIndex = todos.findIndex(todo => todo.id === id)
    
    if (todoIndex === -1) {
      return NextResponse.json(
        { error: '할 일을 찾을 수 없습니다.' },
        { status: 404 }
      )
    }

    const deletedTodo = todos.splice(todoIndex, 1)[0]

    return NextResponse.json(deletedTodo)
  } catch (error) {
    return NextResponse.json(
      { error: '잘못된 요청입니다.' },
      { status: 400 }
    )
  }
}

