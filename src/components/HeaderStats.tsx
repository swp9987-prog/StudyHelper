import {
  Calendar,
  CheckCircle2,
  Flame,
  GraduationCap,
  Moon,
  Settings,
  Sun,
  Target,
} from 'lucide-react';
import { formatMinutes, getDaysRemaining } from '../utils/dates';

interface HeaderStatsProps {
  targetDate: string;
  dailyGoal: number;
  todayCompleted: number;
  todayTotal: number;
  doneTopics: number;
  reviewTopics: number;
  totalTopics: number;
  remainingMinutes: number;
  streak: number;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenSettings: () => void;
}

export function HeaderStats({
  targetDate,
  dailyGoal,
  todayCompleted,
  todayTotal,
  doneTopics,
  reviewTopics,
  totalTopics,
  remainingMinutes,
  streak,
  theme,
  onToggleTheme,
  onOpenSettings,
}: HeaderStatsProps) {
  const daysRemaining = getDaysRemaining(targetDate);
  const overallPercent = totalTopics > 0 ? Math.round((doneTopics / totalTopics) * 100) : 0;
  const dailyPercent = dailyGoal > 0 ? Math.min(100, Math.round((todayCompleted / dailyGoal) * 100)) : 0;

  const dDayLabel =
    daysRemaining > 0
      ? `D-${daysRemaining}`
      : daysRemaining === 0
      ? 'D-Day!'
      : `개강 +${Math.abs(daysRemaining)}일`;

  return (
    <header className="app-header">
      <div className="top-bar">
        <div className="brand">
          <div className="brand-icon">
            <GraduationCap size={22} />
          </div>
          <div>
            <h1>StudyHelper</h1>
            <p className="brand-sub">University of Michigan CS (EECS) 복학 예습 로드맵 & 데일리 학습 트래커</p>
          </div>
        </div>

        <div className="top-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            title={theme === 'light' ? '다크 모드로 전환' : '라이트 모드로 전환'}
            aria-label="테마 전환"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onOpenSettings}
          >
            <Settings size={16} />
            <span>설정 · 백업</span>
          </button>
        </div>
      </div>

      <div className="kpi-grid">
        <button
          type="button"
          className="kpi-card kpi-clickable"
          onClick={onOpenSettings}
          title="클릭해서 개강일 수정"
        >
          <div className="kpi-label">
            <Calendar size={15} />
            <span>복학 개강일</span>
          </div>
          <div className="kpi-value accent-primary">{dDayLabel}</div>
          <div className="kpi-meta">{targetDate} 기준 · 클릭하여 변경</div>
        </button>

        <div className="kpi-card">
          <div className="kpi-label">
            <CheckCircle2 size={15} />
            <span>전체 예습 진행률</span>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-value">{overallPercent}%</span>
            <span className="kpi-fraction">
              {doneTopics} / {totalTopics} 토픽
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill primary" style={{ width: `${overallPercent}%` }} />
          </div>
          <div className="kpi-meta">남은 예상 학습: {formatMinutes(remainingMinutes)}</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">
            <Target size={15} />
            <span>오늘의 목표 달성</span>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-value">
              {todayCompleted} / {dailyGoal}
            </span>
            <span className="kpi-fraction">
              {todayTotal > 0 ? `계획 ${todayTotal}개` : '계획을 담아보세요'}
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill success" style={{ width: `${dailyPercent}%` }} />
          </div>
          <div className="kpi-meta">
            {todayCompleted >= dailyGoal
              ? '오늘 목표를 달성했어요!'
              : `목표까지 ${dailyGoal - todayCompleted}개 남음`}
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-label">
            <Flame size={15} />
            <span>연속 학습 스트릭</span>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-value accent-warm">{streak}일</span>
            {reviewTopics > 0 && (
              <span className="pill pill-review">복습 필요 {reviewTopics}</span>
            )}
          </div>
          <div className="kpi-meta">
            {streak > 0
              ? '꾸준함이 복학 자신감을 만듭니다'
              : '오늘 첫 토픽을 완료해 스트릭을 시작해 보세요'}
          </div>
        </div>
      </div>
    </header>
  );
}
