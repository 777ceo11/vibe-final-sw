'use client'

import React, { useState, useMemo, useEffect } from 'react'
import { 
  Search, 
  BookOpen, 
  Users, 
  TrendingUp, 
  Globe, 
  ChevronDown, 
  Info,
  ChevronLeft,
  ChevronRight,
  X,
  ExternalLink,
  Loader2,
  Download,
  Sun,
  Moon,
  ThumbsUp,
  SlidersHorizontal
} from 'lucide-react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import CountUp from 'react-countup'
import { motion, AnimatePresence } from 'framer-motion'
import { Course } from '@/lib/supabase/data'

interface DashboardClientProps {
  initialCourses: Course[]
}

function MatrixRain() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const letters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const alphabet = letters.split('')

    const fontSize = 14
    const columns = canvas.width / fontSize

    const rainDrops: number[] = []
    for (let x = 0; x < columns; x++) {
      rainDrops[x] = 1
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.fillStyle = '#00FF00'
      ctx.font = fontSize + 'px monospace'

      for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet[Math.floor(Math.random() * alphabet.length)]
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize)

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          rainDrops[i] = 0
        }
        rainDrops[i]++
      }
    }

    const interval = setInterval(draw, 30)

    return () => {
      clearInterval(interval)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  )
}

const COLLEGE_ORDER = [
  '대학전체',
  '기초교육원',
  '인문대학',
  '자연과학대학',
  '사회과학대학',
  '글로벌정경대학',
  '공과대학',
  '정기술대학',
  '경영대학',
  '예술체육대학',
  '사범대학',
  '도시과학대학',
  '생명과학기술대학',
  '융합자유전공대학',
  '동북아국제통상물류학부',
  '법학부'
]

export default function DashboardClient({ initialCourses }: DashboardClientProps) {
  // --- States ---
  const [selectedCollege, setSelectedCollege] = useState('대학전체')
  const [selectedDept, setSelectedDept] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [isInitialLoading, setIsInitialLoading] = useState(true)
  
  // Advanced Filter states
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedClassifications, setSelectedClassifications] = useState<string[]>([])
  const [selectedDays, setSelectedDays] = useState<string[]>([])
  const [selectedCredits, setSelectedCredits] = useState<string[]>([])
  const [maxFillRate, setMaxFillRate] = useState<number>(120)

  // Table Pagination & Sorting
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [sortField, setSortField] = useState<string>('순번')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')
  
  // Selected course details modal
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)

  // AI Analysis states
  const [isAiModalOpen, setIsAiModalOpen] = useState(false)
  const [aiReport, setAiReport] = useState<string | null>(null)
  const [isAiLoading, setIsAiLoading] = useState(false)
  const [aiError, setAiError] = useState<string | null>(null)

  // --- Initial Mount / Theme & Skeleton Simulation ---
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setTheme('dark')
      document.documentElement.classList.add('dark')
    } else {
      setTheme('light')
      document.documentElement.classList.remove('dark')
    }

    const timer = setTimeout(() => {
      setIsInitialLoading(false)
    }, 1200)

    return () => clearTimeout(timer)
  }, [])

  // Geek Mode State
  const [isGeekMode, setIsGeekMode] = useState(false)

  // Geek Mode Mouse Trail and Click Confetti
  useEffect(() => {
    if (!isGeekMode) return

    let confettiModule: any = null
    import('canvas-confetti').then((module) => {
      confettiModule = module.default || module
    })

    let lastTime = 0
    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now()
      if (now - lastTime < 50) return // Throttle
      lastTime = now

      if (confettiModule) {
        confettiModule({
          particleCount: 1,
          startVelocity: 5,
          ticks: 20,
          spread: 360,
          origin: {
            x: e.clientX / window.innerWidth,
            y: e.clientY / window.innerHeight,
          },
          colors: ['#00ff00', '#00ff33', '#33ff00'],
          disableForced3d: true
        })
      }
    }

    const handleClick = (e: MouseEvent) => {
      if (confettiModule) {
        confettiModule({
          particleCount: 80,
          spread: 80,
          origin: {
            x: e.clientX / window.innerWidth,
            y: e.clientY / window.innerHeight,
          },
          colors: ['#00ff00', '#00ff66', '#33ff33', '#11ff00'],
        })
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('click', handleClick)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('click', handleClick)
    }
  }, [isGeekMode])

  const handleToggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark')
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      setTheme('light')
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }

  const handleToggleGeekMode = () => {
    setIsGeekMode(prev => !prev)
  }

  // --- Dynamic Option Lists ---
  const collegeToDeptsMap = useMemo(() => {
    const map: Record<string, Set<string>> = {}
    
    COLLEGE_ORDER.forEach(col => {
      map[col] = new Set<string>()
    })

    initialCourses.forEach(c => {
      const dbCollege = c['대학(원)'] || ''
      const dbDept = c['학과(부)'] || ''
      if (!dbDept) return

      let matchedKey = ''
      if (dbCollege === '교양' || dbCollege.includes('기초교육')) {
        matchedKey = '기초교육원'
      } else if (dbCollege.includes('정보기술') || dbCollege.includes('정기술')) {
        matchedKey = COLLEGE_ORDER.find(k => k.includes('기술')) || '정기술대학'
      } else {
        matchedKey = COLLEGE_ORDER.find(k => dbCollege.includes(k)) || ''
      }

      if (matchedKey) {
        map[matchedKey].add(dbDept)
      } else {
        if (!map[dbCollege]) {
          map[dbCollege] = new Set<string>()
        }
        map[dbCollege].add(dbDept)
      }
    })

    const result: Record<string, string[]> = {}
    Object.entries(map).forEach(([key, set]) => {
      result[key] = Array.from(set).sort()
    })
    return result
  }, [initialCourses])

  const collegesList = useMemo(() => {
    const list = [...COLLEGE_ORDER]
    Object.keys(collegeToDeptsMap).forEach(col => {
      if (!list.includes(col) && col !== '대학전체') {
        list.push(col)
      }
    })
    return list
  }, [collegeToDeptsMap])

  // --- Filter and Search logic ---
  const filteredCourses = useMemo(() => {
    return initialCourses.filter(course => {
      // 1. College filter
      if (selectedCollege && selectedCollege !== '대학전체') {
        const dbCollege = course['대학(원)'] || ''
        let match = false
        if (selectedCollege === '기초교육원') {
          match = dbCollege === '교양' || dbCollege.includes('기초교육')
        } else if (selectedCollege.includes('기술')) {
          match = dbCollege.includes('정보기술') || dbCollege.includes('정기술')
        } else {
          match = dbCollege.includes(selectedCollege)
        }
        if (!match) return false
      }

      // 2. Department filter
      if (selectedDept && course['학과(부)'] !== selectedDept) return false

      // 3. Search text
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase()
        const matchTitle = course['교과목명']?.toLowerCase().includes(searchLower)
        const matchProf = course['담당교수']?.toLowerCase().includes(searchLower)
        const matchCode = course['학수번호']?.toLowerCase().includes(searchLower)
        if (!matchTitle && !matchProf && !matchCode) return false
      }

      return true
    })
  }, [initialCourses, selectedCollege, selectedDept, searchTerm])

  // --- KPI Stats ---
  const stats = useMemo(() => {
    const total = filteredCourses.length
    
    let totalCapacity = 0
    let totalEnrolled = 0
    let foreignLangCount = 0
    let sumIndividualRates = 0
    let validCoursesForRate = 0

    filteredCourses.forEach(c => {
      const cap = parseInt(c['정원'] || '0', 10)
      const enroll = parseInt(c['수강'] || '0', 10)
      const lang = c['원어강의'] || ''

      if (!isNaN(cap)) totalCapacity += cap
      if (!isNaN(enroll)) totalEnrolled += enroll
      if (cap > 0) {
        sumIndividualRates += (enroll / cap) * 100
        validCoursesForRate++
      }
      if (lang === 'Y') {
        foreignLangCount += 1
      }
    })

    const fillRate = validCoursesForRate > 0 ? (sumIndividualRates / validCoursesForRate).toFixed(1) : '0.0'
    const langRatio = total > 0 ? ((foreignLangCount / total) * 100).toFixed(1) : '0.0'

    return {
      total,
      totalEnrolled,
      fillRate,
      langRatio
    }
  }, [filteredCourses])

  // --- Chart 1: 이수구분별 강좌 수 (Horizontal Bar) ---
  const classificationCountData = useMemo(() => {
    const counts: Record<string, number> = {}
    filteredCourses.forEach(c => {
      const type = c['이수구분'] || '기타'
      counts[type] = (counts[type] || 0) + 1
    })

    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6)
  }, [filteredCourses])

  // --- Chart 2: 이수구분별 평균 수강인원 (Horizontal Bar) ---
  const classificationAvgEnrolledData = useMemo(() => {
    const sums: Record<string, number> = {}
    const counts: Record<string, number> = {}
    
    filteredCourses.forEach(c => {
      const type = c['이수구분'] || '기타'
      const enroll = parseInt(c['수강'] || '0', 10)
      if (!isNaN(enroll)) {
        sums[type] = (sums[type] || 0) + enroll
        counts[type] = (counts[type] || 0) + 1
      }
    })

    return Object.keys(counts)
      .map(name => ({
        name,
        avg: parseFloat((sums[name] / counts[name]).toFixed(1))
      }))
      .sort((a, b) => b.avg - a.avg)
      .slice(0, 7)
  }, [filteredCourses])

  // --- Chart 3: 수업방법 유형 분포 (Doughnut) ---
  const methodData = useMemo(() => {
    const counts: Record<string, number> = {}
    filteredCourses.forEach(c => {
      const method = c['수업방법'] || '대면수업'
      counts[method] = (counts[method] || 0) + 1
    })

    const sorted = Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
    
    const total = sorted.reduce((sum, curr) => sum + curr.value, 0)
    return sorted.map(item => ({
      ...item,
      percentage: total > 0 ? parseFloat(((item.value / total) * 100).toFixed(1)) : 0
    })).slice(0, 5)
  }, [filteredCourses])

  // --- Chart 4: 학점 구성 비율 (Doughnut) ---
  const creditData = useMemo(() => {
    const counts: Record<string, number> = {}
    filteredCourses.forEach(c => {
      const credit = c['학점'] ? `${c['학점']}학점` : '기타'
      counts[credit] = (counts[credit] || 0) + 1
    })

    const sorted = Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)

    const total = sorted.reduce((sum, curr) => sum + curr.value, 0)
    return sorted.map(item => ({
      ...item,
      percentage: total > 0 ? parseFloat(((item.value / total) * 100).toFixed(1)) : 0
    })).slice(0, 5)
  }, [filteredCourses])

  // --- Chart 5: 요일별 수업 강좌 수 (Horizontal Bar) ---
  const dayChartData = useMemo(() => {
    const counts: Record<string, number> = { '월': 0, '화': 0, '수': 0, '목': 0, '금': 0, '토': 0 }
    filteredCourses.forEach(c => {
      const timetable = c['시간표(교시)'] || ''
      const daysFound = new Set<string>()
      if (timetable.includes('월')) daysFound.add('월')
      if (timetable.includes('화')) daysFound.add('화')
      if (timetable.includes('수')) daysFound.add('수')
      if (timetable.includes('목')) daysFound.add('목')
      if (timetable.includes('금')) daysFound.add('금')
      if (timetable.includes('토')) daysFound.add('토')
      daysFound.forEach(d => {
        counts[d] += 1
      })
    })

    return ['월', '화', '수', '목', '금', '토'].map(name => ({
      name,
      count: counts[name]
    }))
  }, [filteredCourses])

  // --- Chart 6: 수업 시간별 강좌 수 (Horizontal Bar) ---
  const timeChartData = useMemo(() => {
    const counts: Record<string, number> = {
      '오전 9-12시': 0,
      '12-15시': 0,
      '15-18시': 0,
      '18시 이후': 0
    }

    filteredCourses.forEach(c => {
      const timeStr = c['시간표(시간)'] || ''
      const match = timeStr.match(/(\d{2}):\d{2}/)
      if (match) {
        const hour = parseInt(match[1], 10)
        if (hour >= 9 && hour < 12) {
          counts['오전 9-12시'] += 1
        } else if (hour >= 12 && hour < 15) {
          counts['12-15시'] += 1
        } else if (hour >= 15 && hour < 18) {
          counts['15-18시'] += 1
        } else if (hour >= 18) {
          counts['18시 이후'] += 1
        }
      }
    })

    return Object.entries(counts).map(([name, count]) => ({
      name,
      count
    }))
  }, [filteredCourses])

  // --- Summary Table: 대학(원)별 강좌 분석 요약 ---
  const collegeSummary = useMemo(() => {
    const groups: Record<string, { name: string; count: number; enrolled: number; capacity: number }> = {}
    
    filteredCourses.forEach(c => {
      const col = c['대학(원)'] || '기타'
      const enroll = parseInt(c['수강'] || '0', 10)
      const cap = parseInt(c['정원'] || '0', 10)
      
      if (!groups[col]) {
        groups[col] = { name: col, count: 0, enrolled: 0, capacity: 0 }
      }
      
      groups[col].count += 1
      if (!isNaN(enroll)) groups[col].enrolled += enroll
      if (!isNaN(cap)) groups[col].capacity += cap
    })

    return Object.values(groups)
      .map(g => ({
        name: g.name,
        count: g.count,
        enrolled: g.enrolled,
        fillRate: g.capacity > 0 ? parseFloat(((g.enrolled / g.capacity) * 100).toFixed(1)) : 0.0
      }))
      .sort((a, b) => b.count - a.count)
  }, [filteredCourses])

  // --- [NEW] 꿀강의 추천 위젯 계산 ---
  const recommendedCourses = useMemo(() => {
    return filteredCourses
      .map(c => {
        const cap = parseInt(c['정원'] || '0', 10)
        const enroll = parseInt(c['수강'] || '0', 10)
        const credit = parseFloat(c['학점'] || '0')
        const fillRateVal = cap > 0 ? enroll / cap : 0
        const score = (1 - fillRateVal) * credit
        return {
          course: c,
          score,
          fillRatePercent: cap > 0 ? Math.round(fillRateVal * 100) : 0
        }
      })
      .filter(item => {
        const cap = parseInt(item.course['정원'] || '0', 10)
        return cap > 0 && item.course['학점']
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
  }, [filteredCourses])

  // --- [NEW] Multi-select & Slider Filters AND combination logic for Table 6 ---
  const tableFilteredCourses = useMemo(() => {
    return filteredCourses.filter(course => {
      // 1. Text Search (교과목명, 담당교수 실시간 검색)
      if (searchQuery) {
        const q = searchQuery.toLowerCase()
        const matchTitle = course['교과목명']?.toLowerCase().includes(q)
        const matchProf = course['담당교수']?.toLowerCase().includes(q)
        if (!matchTitle && !matchProf) return false
      }

      // 2. 이수구분 다중선택 필터
      if (selectedClassifications.length > 0) {
        const cls = course['이수구분'] || ''
        if (!selectedClassifications.includes(cls)) return false
      }

      // 3. 요일 다중선택 필터
      if (selectedDays.length > 0) {
        const timetable = course['시간표(교시)'] || ''
        const hasSelectedDay = selectedDays.some(day => timetable.includes(day))
        if (!hasSelectedDay) return false
      }

      // 4. 학점 다중선택 필터
      if (selectedCredits.length > 0) {
        const credit = course['학점'] ? `${course['학점']}` : ''
        if (!selectedCredits.includes(credit)) return false
      }

      // 5. 수강율 범위 슬라이더
      const cap = parseInt(course['정원'] || '0', 10)
      const enroll = parseInt(course['수강'] || '0', 10)
      const percent = cap > 0 ? Math.round((enroll / cap) * 100) : 0
      if (percent > maxFillRate) return false

      return true
    })
  }, [filteredCourses, searchQuery, selectedClassifications, selectedDays, selectedCredits, maxFillRate])

  // Dynamic filter lists for current scope
  const uniqueClassifications = useMemo(() => {
    const set = new Set<string>()
    filteredCourses.forEach(c => {
      if (c['이수구분']) set.add(c['이수구분'])
    })
    return Array.from(set).sort()
  }, [filteredCourses])

  const uniqueCredits = useMemo(() => {
    const set = new Set<string>()
    filteredCourses.forEach(c => {
      if (c['학점']) set.add(`${c['학점']}`)
    })
    return Array.from(set).sort()
  }, [filteredCourses])

  // Toggle helpers for multi-selects
  const handleToggleClassification = (val: string) => {
    setSelectedClassifications(prev => 
      prev.includes(val) ? prev.filter(x => x !== val) : [...prev, val]
    )
    setCurrentPage(1)
  }

  const handleToggleDay = (val: string) => {
    setSelectedDays(prev => 
      prev.includes(val) ? prev.filter(x => x !== val) : [...prev, val]
    )
    setCurrentPage(1)
  }

  const handleToggleCredit = (val: string) => {
    setSelectedCredits(prev => 
      prev.includes(val) ? prev.filter(x => x !== val) : [...prev, val]
    )
    setCurrentPage(1)
  }

  // --- Sorting & Paginating Detail Table ---
  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
    setCurrentPage(1)
  }

  const sortedCourses = useMemo(() => {
    const sorted = [...tableFilteredCourses]
    sorted.sort((a: any, b: any) => {
      let valA = a[sortField]
      let valB = b[sortField]

      if (['순번', '재수강'].includes(sortField)) {
        return sortDirection === 'asc' ? (valA || 0) - (valB || 0) : (valB || 0) - (valA || 0)
      }
      
      if (['정원', '수강', '학점'].includes(sortField)) {
        const numA = parseFloat(valA || '0')
        const numB = parseFloat(valB || '0')
        return sortDirection === 'asc' ? numA - numB : numB - numA
      }

      valA = String(valA || '')
      valB = String(valB || '')
      return sortDirection === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA)
    })
    return sorted
  }, [tableFilteredCourses, sortField, sortDirection])

  const totalPages = Math.ceil(sortedCourses.length / itemsPerPage)
  
  const paginatedCourses = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return sortedCourses.slice(start, start + itemsPerPage)
  }, [sortedCourses, currentPage, itemsPerPage])

  const breadcrumbs = useMemo(() => {
    const parts = ['🏠 홈']
    parts.push(selectedCollege && selectedCollege !== '대학전체' ? selectedCollege : '대학전체')
    parts.push(selectedDept ? selectedDept : '전체 학과')
    return parts.join(' > ')
  }, [selectedCollege, selectedDept])

  const scopeName = useMemo(() => {
    return selectedDept || (selectedCollege === '대학전체' ? '대학전체' : selectedCollege)
  }, [selectedCollege, selectedDept])

  // --- Trigger Gemini Analysis ---
  const handleTriggerAiAnalysis = async () => {
    setIsAiModalOpen(true)
    setIsAiLoading(true)
    setAiError(null)
    setAiReport(null)

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          scope: scopeName,
          stats: {
            total: stats.total,
            totalEnrolled: stats.totalEnrolled,
            fillRate: stats.fillRate,
            langRatio: stats.langRatio,
            classificationCountData,
            methodData,
            creditData,
            dayChartData,
            timeChartData
          }
        })
      })

      if (!response.ok) {
        const errData = await response.json()
        throw new Error(errData.error || '분석 요청에 실패했습니다.')
      }

      const data = await response.json()
      setAiReport(data.report)
    } catch (err: any) {
      setAiError(err.message || '오류가 발생했습니다.')
    } finally {
      setIsAiLoading(false)
    }
  }

  // --- Download Report Markdown ---
  const handleDownloadReport = () => {
    if (!aiReport) return
    const blob = new Blob([aiReport], { type: 'text/markdown;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', `[분석보고서]_인천대_2026-1_${scopeName.replace(/[^a-zA-Z0-9가-힣]/g, '_')}.md`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // Helper function to render text containing markdown-like **bold** markers
  const parseBoldText = (line: string) => {
    const parts = line.split('**')
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        return <strong key={index} className="font-extrabold text-slate-900 dark:text-slate-50">{part}</strong>
      }
      return part
    })
  }

  // Custom client-side markdown parser
  const renderMarkdown = (text: string) => {
    if (!text) return null
    return text.split('\n').map((line, idx) => {
      if (line.startsWith('### ')) {
        return <h4 key={idx} className="text-xs font-bold text-slate-800 dark:text-slate-100 mt-4 mb-1.5">{line.replace('### ', '')}</h4>
      }
      if (line.startsWith('## ')) {
        return <h3 key={idx} className="text-sm font-extrabold text-slate-900 dark:text-slate-50 mt-6 mb-3 border-b pb-1 border-slate-100 dark:border-slate-850">{line.replace('## ', '')}</h3>
      }
      if (line.startsWith('# ')) {
        return <h2 key={idx} className="text-base font-black text-slate-950 dark:text-white mt-8 mb-4">{line.replace('# ', '')}</h2>
      }
      
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        const cleanLine = line.trim().replace(/^[-*]\s+/, '')
        return (
          <li key={idx} className="ml-4 list-disc text-xs text-slate-650 dark:text-slate-350 leading-relaxed mb-1.5">
            {parseBoldText(cleanLine)}
          </li>
        )
      }

      if (line.trim() === '') {
        return <div key={idx} className="h-2" />
      }

      return (
        <p key={idx} className="text-xs text-slate-650 dark:text-slate-350 leading-relaxed mb-2.5">
          {parseBoldText(line)}
        </p>
      )
    })
  }

  return (
    <div className={`flex h-screen text-slate-800 dark:text-slate-200 font-sans overflow-hidden transition-colors duration-300 ${isGeekMode ? 'geek-mode bg-black' : 'bg-[#F5F6FA] dark:bg-slate-900'}`}>
      {isGeekMode && <MatrixRain />}
      {isGeekMode && (
        <style dangerouslySetInnerHTML={{ __html: `
          /* Geek Mode Global Overrides */
          .geek-mode, .geek-mode * {
            font-family: monospace !important;
            color: #00FF00 !important;
            background-color: rgba(0, 0, 0, 0.05) !important;
            border-color: #00FF00 !important;
            box-shadow: none !important;
            text-shadow: 0 0 5px rgba(0, 255, 0, 0.5) !important;
          }
          .geek-mode .recharts-default-tooltip {
            background-color: #000000 !important;
            border: 1px solid #00FF00 !important;
          }
          .geek-mode input, .geek-mode select, .geek-mode button {
            background-color: #000000 !important;
            border: 1px solid #00FF00 !important;
          }
          .geek-mode input::placeholder {
            color: rgba(0, 255, 0, 0.4) !important;
          }
          .geek-mode header, .geek-mode aside, .geek-mode main, .geek-mode footer, .geek-mode section {
            background-color: rgba(0, 0, 0, 0.3) !important;
            border-color: #00FF00 !important;
            backdrop-filter: blur(2px);
          }
          .geek-mode tr:hover, .geek-mode button:hover, .geek-mode .hover\\:bg-slate-50\\/40:hover {
            background-color: rgba(0, 255, 0, 0.15) !important;
          }
          .geek-mode .bg-indigo-600 {
            background-color: #00FF00 !important;
            color: #000000 !important;
          }
          .geek-mode .text-indigo-600, .geek-mode .text-indigo-400, .geek-mode .text-amber-500, .geek-mode .text-rose-500 {
            color: #00FF00 !important;
          }
          .geek-mode .bg-white, .geek-mode .bg-slate-50, .geek-mode .bg-slate-100 {
            background-color: rgba(0, 0, 0, 0.2) !important;
          }
          .geek-mode svg {
            stroke: #00FF00 !important;
          }
        `}} />
      )}
      
      {/* 1. Left Sidebar */}
      <aside className="w-[280px] bg-white dark:bg-slate-950 border-r border-slate-100 dark:border-slate-900 flex flex-col h-full shrink-0 shadow-sm z-10 transition-colors">
        {/* Sidebar Header */}
        <div className="p-6 border-b border-slate-50 dark:border-slate-900 shrink-0">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
            Incheon National
            <span className="block text-slate-800 dark:text-slate-300">University</span>
          </h2>
          <span className="text-[11px] text-slate-400 dark:text-slate-500 font-semibold tracking-wider uppercase block mt-1">
            2026-1 Course Dashboard
          </span>
        </div>

        {/* Sidebar Nav */}
        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1 scrollbar-thin">
          {collegesList.map((college) => {
            const depts = collegeToDeptsMap[college] || []
            const isSelectedCollege = selectedCollege === college
            const isExternalLink = college === '기초교육원'

            return (
              <div key={college} className="space-y-0.5 relative">
                <button
                  onClick={() => {
                    setSelectedCollege(college)
                    setSelectedDept('')
                    setCurrentPage(1)
                  }}
                  className={`w-full flex items-center justify-between text-left px-3 py-2.5 rounded-xl text-xs font-bold transition-all relative z-10 ${
                    isSelectedCollege
                      ? 'text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-500 dark:text-slate-450 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-slate-800 dark:hover:text-slate-100'
                  }`}
                >
                  <span className="truncate flex items-center gap-1.5">
                    {college === '대학전체' ? '전체 대시보드' : college}
                    {isExternalLink && <ExternalLink className="w-3 h-3 text-slate-400" />}
                  </span>
                  {depts.length > 0 && college !== '대학전체' && (
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isSelectedCollege ? 'text-indigo-500' : 'text-slate-400'}`} />
                  )}

                  {/* Sidebar Selection Smooth highlight */}
                  {isSelectedCollege && (
                    <motion.div 
                      layoutId="activeCollegeHighlight" 
                      className="absolute inset-0 bg-indigo-50 dark:bg-indigo-950/30 rounded-xl -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>

                {depts.length > 0 && college !== '대학전체' && (
                  <div className="pl-6 pr-2 py-1 space-y-1 border-l border-slate-100 dark:border-slate-900 ml-4">
                    {depts.map((dept) => {
                      const isSelectedDept = selectedDept === dept && isSelectedCollege
                      return (
                        <button
                          key={dept}
                          onClick={() => {
                            setSelectedCollege(college)
                            setSelectedDept(dept)
                            setCurrentPage(1)
                          }}
                          className={`w-full text-left block py-1.5 px-2 rounded-lg text-[11px] font-semibold transition-colors truncate ${
                            isSelectedDept
                              ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-55/40 dark:bg-indigo-950/20'
                              : 'text-slate-400 dark:text-slate-500 hover:text-slate-800 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-900'
                          }`}
                        >
                          {dept}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </nav>
      </aside>

      {/* 2. Main Dashboard Panel */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* Top Header Bar */}
        <header className="bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900 py-4 px-8 shrink-0 flex items-center justify-between z-10 shadow-sm transition-colors">
          <div>
            <div className="text-[11px] text-slate-400 dark:text-slate-500 font-semibold mb-1 tracking-wide">
              {breadcrumbs}
            </div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              {selectedDept || (selectedCollege === '대학전체' ? '전체 교과목 대시보드' : `${selectedCollege} 대시보드`)}
            </h1>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
              {selectedCollege === '대학전체' ? '전체' : selectedCollege} | {stats.total.toLocaleString()}개 강좌
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handleToggleGeekMode}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all border cursor-pointer ${
                isGeekMode
                  ? 'bg-black text-[#00FF00] border-[#00FF00] shadow-[0_0_8px_#00FF00]'
                  : 'bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-350 border-slate-200 dark:border-slate-800'
              }`}
              title="긱 모드 전환"
            >
              <span>🤓</span> Geek Mode
            </button>

            <button
              onClick={handleToggleTheme}
              className="p-2.5 rounded-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-300 transition-all cursor-pointer"
              title={theme === 'light' ? '다크모드 전환' : '라이트모드 전환'}
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <button 
              onClick={handleTriggerAiAnalysis}
              className="relative group overflow-hidden rounded-full p-[1.5px] focus:outline-none transition-transform hover:scale-105 active:scale-95 shadow-md cursor-pointer"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full" />
              <div className="px-5 py-2 rounded-full bg-white dark:bg-slate-950 relative text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:bg-slate-50 dark:group-hover:bg-slate-900 flex items-center gap-1.5 transition-colors">
                <span className="text-indigo-500">✨</span> AI 강의 분석
              </div>
            </button>
          </div>
        </header>

        {/* Dashboard Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-thin">
          
          {/* (1) KPI 카드 4개 */}
          {isInitialLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-900 rounded-2xl p-6 shadow-sm flex items-center justify-between">
                  <div className="space-y-2.5 w-2/3">
                    <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-1/2" />
                    <div className="h-7 bg-slate-200 dark:bg-slate-850 rounded w-3/4" />
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-slate-200 dark:bg-slate-850" />
                </div>
              ))}
            </div>
          ) : (
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <motion.div whileHover={{ y: -4, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)' }} className="bg-white dark:bg-slate-950 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-900 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 block mb-1">총 강좌 수</span>
                  <div className="flex flex-col">
                    <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                      <CountUp start={0} end={stats.total} duration={1.5} separator="," />
                    </span>
                    {isGeekMode && (
                      <span className="text-[10px] text-emerald-500 opacity-85 mt-1 font-mono tracking-tight">
                        &gt; loading_data... ████ 100%
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400"><BookOpen className="w-5 h-5" /></div>
              </motion.div>

              <motion.div whileHover={{ y: -4, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)' }} className="bg-white dark:bg-slate-950 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-900 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 block mb-1">총 수강인원</span>
                  <div className="flex flex-col">
                    <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                      <CountUp start={0} end={stats.totalEnrolled} duration={1.5} separator="," />
                    </span>
                    {isGeekMode && (
                      <span className="text-[10px] text-emerald-500 opacity-85 mt-1 font-mono tracking-tight">
                        &gt; loading_data... ████ 100%
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400"><Users className="w-5 h-5" /></div>
              </motion.div>

              <motion.div whileHover={{ y: -4, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)' }} className="bg-white dark:bg-slate-950 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-900 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 block mb-1">평균 수강율</span>
                  <div className="flex flex-col">
                    <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                      <CountUp start={0} end={parseFloat(stats.fillRate)} decimals={1} duration={1.5} suffix="%" />
                    </span>
                    {isGeekMode && (
                      <span className="text-[10px] text-emerald-500 opacity-85 mt-1 font-mono tracking-tight">
                        &gt; loading_data... ████ 100%
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400"><TrendingUp className="w-5 h-5" /></div>
              </motion.div>

              <motion.div whileHover={{ y: -4, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)' }} className="bg-white dark:bg-slate-950 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-900 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 block mb-1">원어강의 비율</span>
                  <div className="flex flex-col">
                    <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                      <CountUp start={0} end={parseFloat(stats.langRatio)} decimals={1} duration={1.5} suffix="%" />
                    </span>
                    {isGeekMode && (
                      <span className="text-[10px] text-emerald-500 opacity-85 mt-1 font-mono tracking-tight">
                        &gt; loading_data... ████ 100%
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400"><Globe className="w-5 h-5" /></div>
              </motion.div>
            </section>
          )}

          {/* (2) 가로 막대 차트 2개 */}
          {isInitialLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-pulse">
              {[1, 2].map((i) => (
                <div key={i} className="bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-900 rounded-2xl p-6 h-72 flex flex-col justify-between">
                  <div className="h-4 bg-slate-200 dark:bg-slate-850 rounded w-1/3" />
                  <div className="h-52 bg-slate-200 dark:bg-slate-850 rounded w-full" />
                </div>
              ))}
            </div>
          ) : (
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-slate-950 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-900 flex flex-col transition-colors">
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-2 h-2 rounded-full bg-slate-900 dark:bg-white" />
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">이수구분별 강좌 수</h3>
                </div>
                <div className="h-64 w-full flex-1 min-h-[240px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={classificationCountData} layout="vertical" margin={{ top: 0, right: 30, left: 30, bottom: 0 }}>
                      <XAxis type="number" stroke={theme === 'dark' ? '#475569' : '#cbd5e1'} fontSize={10} tickLine={false} axisLine={false} />
                      <YAxis type="category" dataKey="name" stroke={theme === 'dark' ? '#94a3b8' : '#475569'} fontSize={10} tickLine={false} axisLine={false} width={80} />
                      <Tooltip cursor={{ fill: theme === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(108, 92, 231, 0.04)' }} contentStyle={{ backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff', borderColor: theme === 'dark' ? '#1e293b' : '#f1f5f9', borderRadius: '12px', color: theme === 'dark' ? '#f8fafc' : '#1e293b', fontSize: '11px' }} />
                      <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={12}>
                        {classificationCountData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? '#F5B400' : theme === 'dark' ? '#5a4ecb' : '#C7C2FA'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-950 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-900 flex flex-col transition-colors">
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-2 h-2 rounded-full bg-slate-900 dark:bg-white" />
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">이수구분별 평균 수강인원</h3>
                </div>
                <div className="h-64 w-full flex-1 min-h-[240px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={classificationAvgEnrolledData} layout="vertical" margin={{ top: 0, right: 30, left: 30, bottom: 0 }}>
                      <XAxis type="number" stroke={theme === 'dark' ? '#475569' : '#cbd5e1'} fontSize={10} tickLine={false} axisLine={false} />
                      <YAxis type="category" dataKey="name" stroke={theme === 'dark' ? '#94a3b8' : '#475569'} fontSize={10} tickLine={false} axisLine={false} width={80} />
                      <Tooltip cursor={{ fill: theme === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(108, 92, 231, 0.04)' }} contentStyle={{ backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff', borderColor: theme === 'dark' ? '#1e293b' : '#f1f5f9', borderRadius: '12px', color: theme === 'dark' ? '#f8fafc' : '#1e293b', fontSize: '11px' }} />
                      <Bar dataKey="avg" radius={[0, 6, 6, 0]} barSize={12}>
                        {classificationAvgEnrolledData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? '#F5B400' : theme === 'dark' ? '#5a4ecb' : '#C7C2FA'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </section>
          )}

          {/* (3) 도넛 차트 2개 */}
          {isInitialLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-pulse">
              {[1, 2].map((i) => (
                <div key={i} className="bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-900 rounded-2xl p-6 h-72 flex flex-col justify-between">
                  <div className="h-4 bg-slate-200 dark:bg-slate-850 rounded w-1/3" />
                  <div className="h-52 bg-slate-200 dark:bg-slate-850 rounded w-full" />
                </div>
              ))}
            </div>
          ) : (
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-slate-950 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-900 flex flex-col transition-colors">
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-2 h-2 rounded-full bg-slate-900 dark:bg-white" />
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">수업방법 유형 분포</h3>
                </div>
                <div className="h-64 w-full flex-1 flex flex-col sm:flex-row items-center justify-center min-h-[240px]">
                  <div className="relative w-full sm:w-1/2 h-full flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={methodData} cx="50%" cy="50%" innerRadius={55} outerRadius={75} paddingAngle={3} dataKey="value">
                          {methodData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? '#6C5CE7' : index === 1 ? '#00CEC9' : index === 2 ? '#FDCB6E' : index === 3 ? '#FF7675' : '#a855f7'} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff', borderColor: theme === 'dark' ? '#1e293b' : '#f1f5f9', borderRadius: '12px', color: theme === 'dark' ? '#f8fafc' : '#1e293b', fontSize: '11px' }} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute flex flex-col items-center">
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold">TOTAL</span>
                      <span className="text-lg font-extrabold text-slate-800 dark:text-white">{stats.total.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="w-full sm:w-1/2 space-y-2.5 px-6">
                    {methodData.map((entry, idx) => (
                      <div key={entry.name} className="flex items-center justify-between text-xs font-semibold">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: idx === 0 ? '#6C5CE7' : idx === 1 ? '#00CEC9' : idx === 2 ? '#FDCB6E' : idx === 3 ? '#FF7675' : '#a855f7' }} />
                          <span className="text-slate-650 dark:text-slate-400 truncate">{entry.name}</span>
                        </div>
                        <span className="text-slate-800 dark:text-slate-200">{entry.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-950 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-900 flex flex-col transition-colors">
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-2 h-2 rounded-full bg-slate-900 dark:bg-white" />
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">학점 구성 비율</h3>
                </div>
                <div className="h-64 w-full flex-1 flex flex-col sm:flex-row items-center justify-center min-h-[240px]">
                  <div className="relative w-full sm:w-1/2 h-full flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={creditData} cx="50%" cy="50%" innerRadius={55} outerRadius={75} paddingAngle={3} dataKey="value">
                          {creditData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? '#6C5CE7' : index === 1 ? '#00CEC9' : index === 2 ? '#FDCB6E' : index === 3 ? '#FF7675' : '#a855f7'} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff', borderColor: theme === 'dark' ? '#1e293b' : '#f1f5f9', borderRadius: '12px', color: theme === 'dark' ? '#f8fafc' : '#1e293b', fontSize: '11px' }} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute flex flex-col items-center">
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold">COURSES</span>
                      <span className="text-lg font-extrabold text-slate-800 dark:text-white">{stats.total.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="w-full sm:w-1/2 space-y-2.5 px-6">
                    {creditData.map((entry, idx) => (
                      <div key={entry.name} className="flex items-center justify-between text-xs font-semibold">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: idx === 0 ? '#6C5CE7' : idx === 1 ? '#00CEC9' : idx === 2 ? '#FDCB6E' : idx === 3 ? '#FF7675' : '#a855f7' }} />
                          <span className="text-slate-650 dark:text-slate-400 truncate">{entry.name}</span>
                        </div>
                        <span className="text-slate-800 dark:text-slate-200">{entry.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* (4) 요일별 / 시간별 강좌 수 가로 막대 차트 */}
          {isInitialLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-pulse">
              {[1, 2].map((i) => (
                <div key={i} className="bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-900 rounded-2xl p-6 h-72 flex flex-col justify-between">
                  <div className="h-4 bg-slate-200 dark:bg-slate-850 rounded w-1/3" />
                  <div className="h-52 bg-slate-200 dark:bg-slate-850 rounded w-full" />
                </div>
              ))}
            </div>
          ) : (
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-slate-950 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-900 flex flex-col transition-colors">
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-2 h-2 rounded-full bg-slate-900 dark:bg-white" />
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">요일별 수업 강좌 수</h3>
                </div>
                <div className="h-64 w-full flex-1 min-h-[240px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={dayChartData} layout="vertical" margin={{ top: 0, right: 30, left: 30, bottom: 0 }}>
                      <XAxis type="number" stroke={theme === 'dark' ? '#475569' : '#cbd5e1'} fontSize={10} tickLine={false} axisLine={false} />
                      <YAxis type="category" dataKey="name" stroke={theme === 'dark' ? '#94a3b8' : '#475569'} fontSize={10} tickLine={false} axisLine={false} width={40} />
                      <Tooltip cursor={{ fill: theme === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(108, 92, 231, 0.04)' }} contentStyle={{ backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff', borderColor: theme === 'dark' ? '#1e293b' : '#f1f5f9', borderRadius: '12px', color: theme === 'dark' ? '#f8fafc' : '#1e293b', fontSize: '11px' }} />
                      <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={12}>
                        {dayChartData.map((entry, index) => {
                          const isMax = entry.count === Math.max(...dayChartData.map(d => d.count))
                          return (
                            <Cell key={`cell-${index}`} fill={isMax ? '#F5B400' : theme === 'dark' ? '#5a4ecb' : '#C7C2FA'} />
                          )
                        })}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-950 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-900 flex flex-col transition-colors">
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-2 h-2 rounded-full bg-slate-900 dark:bg-white" />
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">수업 시간별 강좌 수</h3>
                </div>
                <div className="h-64 w-full flex-1 min-h-[240px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={timeChartData} layout="vertical" margin={{ top: 0, right: 30, left: 35, bottom: 0 }}>
                      <XAxis type="number" stroke={theme === 'dark' ? '#475569' : '#cbd5e1'} fontSize={10} tickLine={false} axisLine={false} />
                      <YAxis type="category" dataKey="name" stroke={theme === 'dark' ? '#94a3b8' : '#475569'} fontSize={10} tickLine={false} axisLine={false} width={80} />
                      <Tooltip cursor={{ fill: theme === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(108, 92, 231, 0.04)' }} contentStyle={{ backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff', borderColor: theme === 'dark' ? '#1e293b' : '#f1f5f9', borderRadius: '12px', color: theme === 'dark' ? '#f8fafc' : '#1e293b', fontSize: '11px' }} />
                      <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={12}>
                        {timeChartData.map((entry, index) => {
                          const isMax = entry.count === Math.max(...timeChartData.map(d => d.count))
                          return (
                            <Cell key={`cell-${index}`} fill={isMax ? '#F5B400' : theme === 'dark' ? '#5a4ecb' : '#C7C2FA'} />
                          )
                        })}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </section>
          )}

          {/* (5) 대학(원)별 강좌 분석 요약 테이블 */}
          {isInitialLoading ? (
            <div className="bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-900 rounded-2xl p-6 h-64 flex flex-col justify-between animate-pulse">
              <div className="h-4 bg-slate-200 dark:bg-slate-850 rounded w-1/4" />
              <div className="h-44 bg-slate-200 dark:bg-slate-850 rounded w-full" />
            </div>
          ) : (
            <section className="bg-white dark:bg-slate-950 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-900 overflow-hidden transition-colors">
              <div className="p-6 border-b border-slate-100 dark:border-slate-900">
                <h3 className="font-bold text-slate-900 dark:text-white text-base">대학(원)별 강좌 분석 요약</h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">개설 대학(원)별 강좌 규모 및 평균 수강 현황 요약</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50/70 dark:bg-slate-900/40 text-slate-500 font-semibold border-b border-slate-100 dark:border-slate-900">
                      <th className="py-3 px-6 text-center w-16">순위</th>
                      <th className="py-3 px-4">대학(원)</th>
                      <th className="py-3 px-4 text-right">강좌 수</th>
                      <th className="py-3 px-4 text-right">수강인원 합계</th>
                      <th className="py-3 px-6 text-right">평균 수강율(%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-900">
                    {collegeSummary.map((row, index) => (
                      <tr key={row.name} className="hover:bg-slate-50/40 dark:hover:bg-slate-900/40 transition-colors">
                        <td className="py-3 px-6 text-center text-slate-455 dark:text-slate-550 font-bold">{index + 1}</td>
                        <td className="py-3 px-4 font-bold text-slate-800 dark:text-slate-200">{row.name}</td>
                        <td className="py-3 px-4 text-right text-slate-600 dark:text-slate-400">{row.count.toLocaleString()}개</td>
                        <td className="py-3 px-4 text-right text-slate-600 dark:text-slate-400">{row.enrolled.toLocaleString()}명</td>
                        <td className="py-3 px-6 text-right font-extrabold text-indigo-650 dark:text-indigo-400">{row.fillRate}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* [NEW] (1) 꿀강의 추천 위젯 */}
          {isInitialLoading ? (
            <div className="bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-900 rounded-2xl p-6 h-64 flex flex-col justify-between animate-pulse">
              <div className="h-4 bg-slate-200 dark:bg-slate-850 rounded w-1/4" />
              <div className="h-44 bg-slate-200 dark:bg-slate-850 rounded w-full" />
            </div>
          ) : (
            <section className="bg-white dark:bg-slate-950 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-900 p-6 transition-colors space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-900 pb-3">
                <ThumbsUp className="w-5 h-5 text-amber-500" />
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">🍯 이번 학기 꿀강의 추천 (Top 6)</h3>
                  <p className="text-xs text-slate-450 dark:text-slate-500">정량평가 점수 = (1 - 수강율) * 학점 기준 상위 강좌 추천 리스트</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendedCourses.map((item, idx) => (
                  <motion.div 
                    key={item.course['순번']} 
                    whileHover={{ y: -3, boxShadow: '0 8px 20px -6px rgba(0,0,0,0.06)' }}
                    className="p-4 bg-slate-50/50 dark:bg-slate-900/40 border border-slate-150 dark:border-slate-850 rounded-xl flex flex-col justify-between space-y-3 relative overflow-hidden"
                  >
                    <div className="absolute top-3 right-3 bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-black px-2 py-0.5 rounded-full">
                      RANK {idx + 1}
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold block mb-1">{item.course['이수구분']}</span>
                      <h4 className="font-bold text-slate-800 dark:text-slate-100 text-xs truncate pr-14">{item.course['교과목명']}</h4>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-semibold">담당교수: {item.course['담당교수'] || '미지정'}</p>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-200/50 dark:border-slate-850/50 pt-2.5 text-[10px] font-bold text-slate-500 dark:text-slate-450">
                      <span>학점: <strong className="text-slate-700 dark:text-slate-300">{item.course['학점']}학점</strong></span>
                      <span>수강/정원: <strong className="text-slate-700 dark:text-slate-300">{item.course['수강']}/{item.course['정원']}명</strong></span>
                      <span>수강율: <strong className="text-indigo-600 dark:text-indigo-400">{item.fillRatePercent}%</strong></span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          )}

          {/* [NEW] (2) 검색/필터 바 (상세 강좌 테이블 6 바로 위에 배치) */}
          {!isInitialLoading && (
            <section className="bg-white dark:bg-slate-950 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-900 p-6 transition-colors space-y-5">
              <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-900 pb-3">
                <SlidersHorizontal className="w-5 h-5 text-indigo-500" />
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">상세 교과목 통합 필터 바</h3>
              </div>

              <div className="space-y-4">
                
                {/* 1. Real-time Search input */}
                <div className="relative">
                  <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 mb-1.5">실시간 강의/교수명 검색</label>
                  <div className="relative">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="교과목명 또는 담당교수명을 입력해 주세요 (예: 한국사, 홍길동)"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value)
                        setCurrentPage(1)
                      }}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-850 dark:text-slate-200 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Left Column: Chips Filters */}
                  <div className="space-y-4">
                    {/* 이수구분 다중선택 */}
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 mb-1.5">이수구분 다중선택</span>
                      <div className="flex flex-wrap gap-1.5">
                        {uniqueClassifications.map(cls => {
                          const isSelected = selectedClassifications.includes(cls)
                          return (
                            <button
                              key={cls}
                              onClick={() => handleToggleClassification(cls)}
                              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all border ${
                                isSelected 
                                  ? 'bg-indigo-600 border-indigo-650 text-white shadow-sm'
                                  : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                              }`}
                            >
                              {cls}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* 요일 다중선택 */}
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 mb-1.5">요일 다중선택</span>
                      <div className="flex flex-wrap gap-1.5">
                        {['월', '화', '수', '목', '금', '토'].map(day => {
                          const isSelected = selectedDays.includes(day)
                          return (
                            <button
                              key={day}
                              onClick={() => handleToggleDay(day)}
                              className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all border ${
                                isSelected 
                                  ? 'bg-indigo-600 border-indigo-650 text-white shadow-sm'
                                  : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                              }`}
                            >
                              {day}요일
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* 학점 다중선택 */}
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 mb-1.5">학점 다중선택</span>
                      <div className="flex flex-wrap gap-1.5">
                        {uniqueCredits.map(credit => {
                          const isSelected = selectedCredits.includes(credit)
                          return (
                            <button
                              key={credit}
                              onClick={() => handleToggleCredit(credit)}
                              className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all border ${
                                isSelected 
                                  ? 'bg-indigo-600 border-indigo-650 text-white shadow-sm'
                                  : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                              }`}
                            >
                              {credit}학점
                            </button>
                          )
                        })}
                      </div>
                    </div>

                  </div>

                  {/* Right Column: Fill Rate Slider */}
                  <div className="bg-slate-50/50 dark:bg-slate-900/20 border border-slate-150 dark:border-slate-850 p-4 rounded-xl flex flex-col justify-center space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-slate-500 dark:text-slate-450">수강율 상한 범위 필터</span>
                      <span className="text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2.5 py-0.5 rounded-full">
                        0% ~ {maxFillRate}% 이하
                      </span>
                    </div>

                    <input
                      type="range"
                      min="0"
                      max="120"
                      value={maxFillRate}
                      onChange={(e) => {
                        setMaxFillRate(Number(e.target.value))
                        setCurrentPage(1)
                      }}
                      className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />

                    <div className="flex items-center justify-between text-[9px] font-bold text-slate-400">
                      <span>0% (수강 인원 없음)</span>
                      <span>100% (정원 충족)</span>
                      <span>120% (초과 수강 허용)</span>
                    </div>
                  </div>

                </div>

                {/* Filter Summary reset */}
                {(selectedClassifications.length > 0 || selectedDays.length > 0 || selectedCredits.length > 0 || searchQuery || maxFillRate < 120) && (
                  <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-900 pt-3 text-[10px] font-bold">
                    <span className="text-indigo-600 dark:text-indigo-400">
                      상세 조건 필터링 동작 중 (교과목 {tableFilteredCourses.length.toLocaleString()}건 발견)
                    </span>
                    <button
                      onClick={() => {
                        setSearchQuery('')
                        setSelectedClassifications([])
                        setSelectedDays([])
                        setSelectedCredits([])
                        setMaxFillRate(120)
                        setCurrentPage(1)
                      }}
                      className="text-rose-500 hover:text-rose-600 transition-colors"
                    >
                      조건 초기화
                    </button>
                  </div>
                )}

              </div>
            </section>
          )}

          {/* (6) 상세 강좌 정보 테이블 */}
          {isInitialLoading ? (
            <div className="bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-900 rounded-2xl p-6 shadow-sm h-96 flex flex-col justify-between animate-pulse">
              <div className="h-4 bg-slate-200 dark:bg-slate-850 rounded w-1/4" />
              <div className="h-72 bg-slate-200 dark:bg-slate-850 rounded w-full" />
            </div>
          ) : (
            <section className="bg-white dark:bg-slate-950 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-900 overflow-hidden transition-colors">
              <div className="p-6 border-b border-slate-100 dark:border-slate-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">상세 강좌 정보</h3>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">상세 조건 필터 결과에 따른 세부 교과목 내역</p>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                  <span className="text-xs text-slate-400 dark:text-slate-500">행 개수</span>
                  <select
                    value={itemsPerPage}
                    onChange={(e) => {
                      setItemsPerPage(Number(e.target.value))
                      setCurrentPage(1)
                    }}
                    className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-2 py-1.5 text-xs text-slate-700 dark:text-slate-350 outline-none focus:border-indigo-500"
                  >
                    <option value={10}>10개</option>
                    <option value={20}>20개</option>
                    <option value={50}>50개</option>
                  </select>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50/70 dark:bg-slate-900/40 text-slate-500 font-semibold border-b border-slate-100 dark:border-slate-900">
                      <th onClick={() => handleSort('교과목명')} className="py-3.5 px-6 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer select-none">
                        교과목명 {sortField === '교과목명' && (sortDirection === 'asc' ? '▲' : '▼')}
                      </th>
                      <th onClick={() => handleSort('이수구분')} className="py-3.5 px-4 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer select-none">
                        이수구분 {sortField === '이수구분' && (sortDirection === 'asc' ? '▲' : '▼')}
                      </th>
                      <th onClick={() => handleSort('학점')} className="py-3.5 px-4 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer select-none text-center">
                        학점 {sortField === '학점' && (sortDirection === 'asc' ? '▲' : '▼')}
                      </th>
                      <th onClick={() => handleSort('담당교수')} className="py-3.5 px-4 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer select-none">
                        담당교수 {sortField === '담당교수' && (sortDirection === 'asc' ? '▲' : '▼')}
                      </th>
                      <th onClick={() => handleSort('시간표(교시)')} className="py-3.5 px-4 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer select-none">
                        시간표(교시) {sortField === '시간표(교시)' && (sortDirection === 'asc' ? '▲' : '▼')}
                      </th>
                      <th onClick={() => handleSort('수강')} className="py-3.5 px-4 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer select-none text-center">
                        수강/정원 {sortField === '수강' && (sortDirection === 'asc' ? '▲' : '▼')}
                      </th>
                      <th className="py-3.5 px-6 text-center">수강율</th>
                      <th className="py-3.5 px-4 text-center">상세</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-900">
                    {paginatedCourses.length > 0 ? (
                      paginatedCourses.map((course) => {
                        const cap = parseInt(course['정원'] || '0', 10)
                        const enroll = parseInt(course['수강'] || '0', 10)
                        const percent = cap > 0 ? Math.round((enroll / cap) * 100) : 0
                        
                        return (
                          <tr key={course['순번']} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/50 transition-colors group">
                            <td className="py-3.5 px-6 font-bold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate max-w-[200px]">
                              {course['교과목명']}
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="px-2 py-0.5 rounded-lg font-bold text-[10px] bg-slate-100 dark:bg-slate-900 text-slate-655 dark:text-slate-400 border border-transparent dark:border-slate-850">
                                {course['이수구분']}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-center text-slate-700 dark:text-slate-300 font-semibold">{course['학점']}</td>
                            <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400 font-semibold">{course['담당교수'] || '미지정'}</td>
                            <td className="py-3.5 px-4 text-slate-550 dark:text-slate-500 font-mono">{course['시간표(교시)'] || '-'}</td>
                            <td className="py-3.5 px-4 text-center text-slate-700 dark:text-slate-300 font-semibold">{enroll} / {cap}명</td>
                            <td className="py-3.5 px-6 text-center font-extrabold text-slate-900 dark:text-white">{percent}%</td>
                            <td className="py-3.5 px-4 text-center">
                              <button 
                                onClick={() => setSelectedCourse(course)}
                                className="p-1 rounded-lg bg-slate-50 dark:bg-slate-900 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 border border-slate-200 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-900 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all cursor-pointer"
                              >
                                <Info className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        )
                      })
                    ) : (
                      <tr>
                        <td colSpan={8} className="py-8 text-center text-slate-450 dark:text-slate-550 font-medium">
                          조건에 일치하는 교과목 데이터가 없습니다.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between p-6 border-t border-slate-100 dark:border-slate-900">
                  <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                    총 {sortedCourses.length.toLocaleString()}개 중 {(currentPage - 1) * itemsPerPage + 1}~{Math.min(sortedCourses.length, currentPage * itemsPerPage)}번째 표시
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-850 disabled:opacity-40 disabled:hover:bg-slate-50 dark:disabled:hover:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 cursor-pointer"
                    >
                      이전
                    </button>

                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum = currentPage - 2 + i
                      if (currentPage <= 2) pageNum = i + 1
                      if (currentPage >= totalPages - 1) pageNum = totalPages - 4 + i
                      if (pageNum < 1 || pageNum > totalPages) return null

                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all border cursor-pointer ${
                            currentPage === pageNum
                              ? 'bg-indigo-600 border-indigo-650 text-white shadow-sm'
                              : 'bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-350'
                          }`}
                        >
                          {pageNum}
                        </button>
                      )
                    })}

                    <span className="px-2 text-slate-450 dark:text-slate-550 text-xs">...</span>
                    <button
                      onClick={() => setCurrentPage(totalPages)}
                      className="px-3 py-1.5 rounded-lg text-[11px] font-bold border bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-850 text-slate-650 dark:text-slate-350 cursor-pointer"
                    >
                      {totalPages}
                    </button>

                    <button
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                      className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-850 disabled:opacity-40 disabled:hover:bg-slate-50 dark:disabled:hover:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 cursor-pointer"
                    >
                      다음
                    </button>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Footer Section */}
          <footer className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 pb-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 dark:text-slate-500 gap-4">
            <div className="flex items-center gap-1.5 font-bold text-slate-500 dark:text-slate-400">
              <span>📖</span> Incheon National University Course Dashboard
            </div>
            <div className="flex flex-col items-center md:items-end gap-2.5">
              <div className="flex items-center gap-3.5 text-slate-500 dark:text-slate-400 font-bold">
                <a href="https://www.inu.ac.kr" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">인천대학교 홈페이지</a>
                <span className="w-1 h-1 bg-slate-300 dark:bg-slate-800 rounded-full" />
                <a href="https://portal.inu.ac.kr" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">INU 포털</a>
                <span className="w-1 h-1 bg-slate-300 dark:bg-slate-800 rounded-full" />
                <a href="https://cyber.inu.ac.kr" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">이러닝</a>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-1.5 text-[10px] text-slate-400 dark:text-slate-500 font-semibold">
                <span className="bg-slate-200/60 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-655 dark:text-slate-350 font-bold">[경영학부 202102958 정성원]</span>
                <span>© 2026 Incheon National University</span>
              </div>
            </div>
          </footer>

        </div>
      </main>

      {/* Course Detail Modal Drawer */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setSelectedCourse(null)} className="absolute inset-0 bg-slate-955/40 backdrop-blur-sm" />
          <div className="relative w-full max-w-lg bg-white dark:bg-slate-950 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 text-slate-800 dark:text-slate-200">
            <div className="bg-slate-50 dark:bg-slate-900/60 px-6 py-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-850">
              <div>
                <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/30 px-2 py-0.5 rounded-md">{selectedCourse['이수구분']}</span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">{selectedCourse['교과목명']}</h3>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">{selectedCourse['교과목명(영문)'] || 'No English Title'}</p>
              </div>
              <button onClick={() => setSelectedCourse(null)} className="p-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-850 border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-6 max-h-[70vh] overflow-y-auto space-y-4 text-xs font-semibold">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl"><span className="block text-[10px] text-slate-400 dark:text-slate-500 mb-0.5 font-bold">학수번호</span><span className="text-slate-800 dark:text-slate-200 font-mono">{selectedCourse['학수번호'] || '-'}</span></div>
                <div className="bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl"><span className="block text-[10px] text-slate-400 dark:text-slate-500 mb-0.5 font-bold">학년</span><span className="text-slate-800 dark:text-slate-200">{selectedCourse['학년'] || '-'}</span></div>
                <div className="bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl col-span-2"><span className="block text-[10px] text-slate-400 dark:text-slate-500 mb-0.5 font-bold">담당교수 / 소속</span><span className="text-slate-800 dark:text-slate-200">{selectedCourse['담당교수'] || '미지정'} ({selectedCourse['소속'] || '-'})</span></div>
                <div className="bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl col-span-2"><span className="block text-[10px] text-slate-400 dark:text-slate-500 mb-0.5 font-bold">개설학과 / 단과대학</span><span className="text-slate-800 dark:text-slate-200">{selectedCourse['학과(부)'] || '-'} ({selectedCourse['대학(원)'] || '-'})</span></div>
                <div className="bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl"><span className="block text-[10px] text-slate-400 dark:text-slate-500 mb-0.5 font-bold">학점 / 시수</span><span className="text-slate-800 dark:text-slate-200">{selectedCourse['학점'] || '0'}학점 / {selectedCourse['시수'] || '0'}시간 (이론 {selectedCourse['이론'] || '0'} / 실습 {selectedCourse['실습'] || '0'})</span></div>
                <div className="bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl"><span className="block text-[10px] text-slate-400 dark:text-slate-500 mb-0.5 font-bold">수강 신청현황</span><span className="text-slate-800 dark:text-slate-200">{selectedCourse['수강'] || '0'}명 / 정원 {selectedCourse['정원'] || '0'}명</span></div>
                <div className="bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl col-span-2"><span className="block text-[10px] text-slate-400 dark:text-slate-500 mb-0.5 font-bold">강의 시간 / 강의실</span><span className="text-slate-800 dark:text-slate-200">{selectedCourse['시간표(교시)'] || '-'} ({selectedCourse['시간표(시간)'] || '정보 없음'}) / [{selectedCourse['강의실'] || '정보 없음'}]</span></div>
                <div className="bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl"><span className="block text-[10px] text-slate-400 dark:text-slate-500 mb-0.5 font-bold">성적 평가 방식</span><span className="text-slate-800 dark:text-slate-200">{selectedCourse['성적평가'] || '-'}</span></div>
                <div className="bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl"><span className="block text-[10px] text-slate-400 dark:text-slate-500 mb-0.5 font-bold">원어 강의 여부</span><span className="text-slate-800 dark:text-slate-200">{selectedCourse['원어강의'] || '비원어'}</span></div>
              </div>
              {selectedCourse['비고'] && (
                <div className="bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900 p-3 rounded-xl mt-3">
                  <span className="block text-[10px] text-amber-600 dark:text-amber-400 mb-1 font-bold">비고 (안내사항)</span>
                  <p className="text-[11px] text-slate-750 dark:text-slate-350 font-normal leading-relaxed whitespace-pre-wrap">{selectedCourse['비고']}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* AI Analysis Modal */}
      {isAiModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => { if (!isAiLoading) setIsAiModalOpen(false) }} className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm" />
          <div className="relative w-full max-w-2xl bg-white dark:bg-slate-950 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 text-slate-800 dark:text-slate-200">
            <div className="bg-slate-50 dark:bg-slate-900 px-6 py-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-850">
              <div className="flex items-center gap-2">
                <span className="text-indigo-600 dark:text-indigo-400 text-base">✨</span>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">AI 강의 분석 보고서 ({scopeName})</h3>
              </div>
              <button disabled={isAiLoading} onClick={() => setIsAiModalOpen(false)} className="p-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-850 border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-655 dark:hover:text-slate-200 transition-colors disabled:opacity-50 cursor-pointer"><X className="w-4.5 h-4.5" /></button>
            </div>
            <div className="p-8 max-h-[65vh] overflow-y-auto min-h-[300px] flex flex-col">
              {isAiLoading && (
                <div className="flex-1 flex flex-col items-center justify-center py-12 space-y-4">
                  <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
                  <p className="text-xs text-slate-500 font-bold animate-pulse">Gemini 3.1 Flash-Lite 모델이 통계를 분석 중입니다...</p>
                </div>
              )}
              {aiError && (
                <div className="flex-1 flex flex-col items-center justify-center py-12 text-center space-y-4">
                  <div className="text-rose-500 bg-rose-50 p-4 rounded-full font-bold text-xl">⚠️</div>
                  <p className="text-xs text-slate-500 font-bold max-w-sm leading-relaxed">{aiError}</p>
                  <button onClick={handleTriggerAiAnalysis} className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-md cursor-pointer">다시 시도</button>
                </div>
              )}
              {aiReport && (
                <div className="flex-1 overflow-y-auto pr-2">
                  <div className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">{renderMarkdown(aiReport)}</div>
                </div>
              )}
            </div>
            {aiReport && (
              <div className="bg-slate-50 dark:bg-slate-900 px-6 py-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-850">
                <button onClick={handleDownloadReport} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold transition-all shadow-md cursor-pointer"><Download className="w-3.5 h-3.5" />보고서 다운로드 (.md)</button>
                <button onClick={() => setIsAiModalOpen(false)} className="px-4 py-2 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-850 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold transition-all cursor-pointer">닫기</button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  )
}
