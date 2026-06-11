import { getAllCourses } from '@/lib/supabase/data'
import DashboardClient from '@/components/dashboard-client'

export const dynamic = 'force-dynamic'

export default async function Home() {
  try {
    const courses = await getAllCourses()
    return <DashboardClient initialCourses={courses} />
  } catch (error) {
    console.error('Failed to load courses:', error)
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
          <h1 className="text-2xl font-bold text-rose-500 mb-2">데이터 로드 실패</h1>
          <p className="text-slate-400 text-sm mb-6">
            Supabase 데이터베이스에서 강의 정보를 불러오지 못했습니다. 환경 변수 설정 또는 데이터베이스 연결 상태를 확인해 주세요.
          </p>
          <div className="bg-slate-950 p-4 rounded-xl text-left font-mono text-xs text-rose-400/80 overflow-x-auto">
            {error instanceof Error ? error.message : String(error)}
          </div>
        </div>
      </div>
    )
  }
}

