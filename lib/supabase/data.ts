import { createClient } from '@supabase/supabase-js'

export interface Course {
  "순번": number;
  "학기"?: string;
  "대학(원)"?: string;
  "학과(부)"?: string;
  "학년"?: string;
  "이수구분"?: string;
  "이수영역"?: string;
  "학수번호"?: string;
  "교과목명"?: string;
  "교과목명(영문)"?: string;
  "담당교수"?: string;
  "소속"?: string;
  "강의실"?: string;
  "시간표(교시)"?: string;
  "시간표(시간)"?: string;
  "교시유형"?: string;
  "학점"?: string;
  "시수"?: string;
  "이론"?: string;
  "실습"?: string;
  "정원"?: string;
  "수강"?: string;
  "수강(남)"?: string;
  "수강(여)"?: string;
  "재수강"?: number;
  "수업구분"?: string;
  "수업유형"?: string;
  "집중이수제"?: string;
  "성적평가"?: string;
  "원어강의"?: string;
  "원어강의구분"?: string;
  "원어강사료지급"?: string;
  "캡스톤디자인"?: string;
  "수강대상"?: string;
  "수업방법"?: string;
  "비고"?: string;
}

export async function getAllCourses(): Promise<Course[]> {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
  
  let allData: Course[] = []
  let from = 0
  const limit = 1000
  let hasMore = true

  while (hasMore) {
    const to = from + limit - 1
    const { data, error } = await supabase
      .from('timetable')
      .select('*')
      .order('순번', { ascending: true })
      .range(from, to)

    if (error) {
      console.error('Error fetching courses with service role key:', error)
      throw error
    }

    if (data && data.length > 0) {
      allData = [...allData, ...data]
      if (data.length < limit) {
        hasMore = false
      } else {
        from += limit
      }
    } else {
      hasMore = false
    }
  }

  return allData
}
