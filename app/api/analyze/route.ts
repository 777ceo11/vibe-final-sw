import { NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

export async function POST(req: Request) {
  try {
    const { stats, scope } = await req.json()

    const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY가 설정되지 않았습니다. .env.local 파일에 GEMINI_API_KEY=your_key를 추가해 주세요.' },
        { status: 400 }
      )
    }

    const genAI = new GoogleGenerativeAI(apiKey)
    // We will use gemini-1.5-flash which is widely supported in the free tier and highly reliable.
    const modelName = 'gemini-2.5-flash'
    const model = genAI.getGenerativeModel({ model: modelName })

    const prompt = `
당신은 인천대학교 학사정보시스템의 전문 교육 분석가입니다.
제공된 대학/학과 수준의 수업 통계 데이터를 기반으로 공식적이고 심층적인 학사 분석 보고서를 작성해 주세요.

## 분석 대상 범위
- 구분: ${scope}

## 통계 데이터 요약
- 총 강좌 수: ${stats.total}개
- 총 수강인원: ${stats.totalEnrolled}명
- 평균 수강율: ${stats.fillRate}%
- 원어강의 비율: ${stats.langRatio}%

### 상세 구성 분포
1. 이수구분 분포:
${JSON.stringify(stats.classificationCountData)}
2. 수업방법 분포:
${JSON.stringify(stats.methodData)}
3. 학점 구성 분포:
${JSON.stringify(stats.creditData)}
4. 요일별 분포:
${JSON.stringify(stats.dayChartData)}
5. 시간대별 분포:
${JSON.stringify(stats.timeChartData)}

## 보고서 작성 지침
아래의 목차 형식을 엄격하게 준수하여 마크다운(Markdown) 형태로 작성해 주세요:

제목: [분석 보고서] 2026학년도 1학기 인천대학교 ${scope} 교육과정 및 강좌 운영 현황 분석
상단 메타: 분석 대상: ${scope} / 일자: 2026년 6월 11일

1. 데이터 요약
- 전체 개설 규모, 총 수강량, 평균 수강 밀집도 및 글로벌 원어 비중에 대해 핵심 요약해 주세요.

2. 주요 특징 및 트렌드 분석
- 이수구분 및 학점 구성 특성 분석
- 수업방법(대면, 온라인 등) 운영 경향 분석
- 요일 및 시간대 분포에 따른 학생 수업 집중 현황 분석

3. 시사점 및 제언
- 학사 운영 효율성 및 교육 질 향상을 위한 구체적이고 전문적인 제언을 최소 3가지 작성해 주세요.
`

    const result = await model.generateContent(prompt)
    const reportText = result.response.text()

    return NextResponse.json({ report: reportText })
  } catch (error: any) {
    console.error('Gemini Analysis Error:', error)
    return NextResponse.json(
      { error: error.message || 'Gemini 분석 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
