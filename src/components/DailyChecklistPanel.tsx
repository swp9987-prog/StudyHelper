import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckSquare,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { DailyTask } from '../types';
import { formatMinutes } from '../utils/dates';

interface DailyChecklistPanelProps {
  todayKey: string;
  todayTasks: DailyTask[];
  carryOverCount: number;
  dailyGoal: number;
  onAddCustomTask: (title: string) => void;
  onToggleTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onAutoFillToday: () => void;
  onCarryOverTasks: () => void;
  onClearCompletedToday: () => void;
  onOpenStudyGuide: (subjectId: string, topicId: string) => void;
}

export function DailyChecklistPanel({
  todayKey,
  todayTasks,
  carryOverCount,
  dailyGoal,
  onAddCustomTask,
  onToggleTask,
  onDeleteTask,
  onAutoFillToday,
  onCarryOverTasks,
  onClearCompletedToday,
  onOpenStudyGuide,
}: DailyChecklistPanelProps) {
  const [input, setInput] = useState('');

  const completedCount = todayTasks.filter((t) => t.completed).length;
  const totalMinutes = todayTasks
    .filter((t) => !t.completed)
    .reduce((acc, t) => acc + (t.estimatedMinutes ?? 30), 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onAddCustomTask(input.trim());
    setInput('');
  };

  return (
    <section className="panel daily-panel">
      <div className="panel-header">
        <div className="panel-title-group">
          <CheckSquare size={19} className="panel-icon" />
          <div>
            <h2>오늘의 학습 체크리스트</h2>
            <p className="panel-subtitle">
              {todayKey} · 완료 {completedCount}/{todayTasks.length}
              {totalMinutes > 0 && ` · 남은 예상 ${formatMinutes(totalMinutes)}`}
            </p>
          </div>
        </div>
        <button
          type="button"
          className="btn btn-soft btn-sm"
          onClick={onAutoFillToday}
          title="복습 필요/미학습 토픽 중 오늘 목표치만큼 자동으로 채웁니다"
        >
          <Sparkles size={14} />
          <span>자동 추천</span>
        </button>
      </div>

      {carryOverCount > 0 && (
        <div className="carryover-banner">
          <span>이전 날짜에 미완료된 할 일이 {carryOverCount}개 있습니다.</span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onCarryOverTasks}
          >
            <span>오늘로 가져오기</span>
            <ArrowRight size={13} />
          </button>
        </div>
      )}

      <form className="daily-add-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="오늘 할 공부 직접 추가 (예: 백준 실버 2문제 풀기)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="btn btn-primary btn-sm" aria-label="할 일 추가">
          <Plus size={16} />
        </button>
      </form>

      {todayTasks.length === 0 ? (
        <div className="daily-empty">
          <p>오늘 계획된 학습이 아직 없습니다.</p>
          <p className="daily-empty-hint">
            왼쪽 로드맵에서 <strong>오늘 담기</strong>를 누르거나, 상단{' '}
            <strong>자동 추천</strong>으로 오늘 목표({dailyGoal}개)를 채워보세요.
          </p>
        </div>
      ) : (
        <ul className="daily-list">
          {todayTasks.map((task) => (
            <li
              key={task.id}
              className={`daily-item ${task.completed ? 'completed' : ''}`}
            >
              <button
                type="button"
                className={`daily-check ${task.completed ? 'checked' : ''}`}
                onClick={() => onToggleTask(task.id)}
                aria-label={`${task.title} 완료 전환`}
              >
                {task.completed && <Check size={13} strokeWidth={3} />}
              </button>

              <div className="daily-item-body">
                {task.subjectId && task.topicId ? (
                  <button
                    type="button"
                    className="daily-item-title daily-item-title-btn"
                    onClick={() => onOpenStudyGuide(task.subjectId!, task.topicId!)}
                    title="학습 가이드 열기"
                  >
                    {task.title}
                  </button>
                ) : (
                  <span className="daily-item-title">{task.title}</span>
                )}
                <div className="daily-item-meta">
                  {task.subjectName && (
                    <span className="daily-subject-tag">
                      <span
                        className="tiny-dot"
                        style={{ backgroundColor: task.subjectColor || '#3B5BDB' }}
                      />
                      {task.subjectName}
                    </span>
                  )}
                  {task.estimatedMinutes && (
                    <span className="daily-time">{task.estimatedMinutes}분</span>
                  )}
                </div>
              </div>

              {task.subjectId && task.topicId && (
                <button
                  type="button"
                  className="icon-btn-sm daily-study-btn"
                  onClick={() => onOpenStudyGuide(task.subjectId!, task.topicId!)}
                  aria-label="학습 가이드 열기"
                  title="개념 정리 · 퀴즈 열기"
                >
                  <BookOpen size={14} />
                </button>
              )}

              <button
                type="button"
                className="icon-btn-sm danger-hover"
                onClick={() => onDeleteTask(task.id)}
                aria-label="삭제"
                title="오늘 목록에서 제거"
              >
                <Trash2 size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {completedCount > 0 && (
        <div className="daily-footer">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onClearCompletedToday}
          >
            완료된 항목 정리 ({completedCount})
          </button>
        </div>
      )}
    </section>
  );
}
