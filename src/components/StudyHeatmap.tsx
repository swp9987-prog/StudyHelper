import { useEffect, useMemo, useState } from 'react';
import { Activity, Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { buildHeatmapWeeks } from '../utils/dates';

interface StudyHeatmapProps {
  activityLog: Record<string, number>;
}

const TIMER_PRESETS = [
  { label: '25분 집중', seconds: 25 * 60 },
  { label: '50분 딥워크', seconds: 50 * 60 },
  { label: '5분 휴식', seconds: 5 * 60 },
];

export function StudyHeatmap({ activityLog }: StudyHeatmapProps) {
  const weeks = useMemo(() => buildHeatmapWeeks(activityLog, 12), [activityLog]);
  const totalCompletions = useMemo(
    () => Object.values(activityLog).reduce((acc, n) => acc + n, 0),
    [activityLog]
  );

  // Compact Pomodoro focus timer
  const [presetIndex, setPresetIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(TIMER_PRESETS[0].seconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const selectPreset = (idx: number) => {
    setPresetIndex(idx);
    setRunning(false);
    setSecondsLeft(TIMER_PRESETS[idx].seconds);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  const getLevel = (count: number) => {
    if (count <= 0) return 0;
    if (count === 1) return 1;
    if (count === 2) return 2;
    if (count <= 4) return 3;
    return 4;
  };

  return (
    <>
      <section className="panel heatmap-panel">
        <div className="panel-header">
          <div className="panel-title-group">
            <Activity size={18} className="panel-icon" />
            <div>
              <h2>최근 12주 학습 잔디</h2>
              <p className="panel-subtitle">누적 {totalCompletions}개 학습 완료</p>
            </div>
          </div>
          <div className="heatmap-legend" aria-hidden="true">
            <span>적음</span>
            <span className="hm-cell level-0" />
            <span className="hm-cell level-1" />
            <span className="hm-cell level-2" />
            <span className="hm-cell level-3" />
            <span className="hm-cell level-4" />
            <span>많음</span>
          </div>
        </div>

        <div className="heatmap-grid" role="img" aria-label="최근 12주 일일 학습 완료 히트맵">
          {weeks.map((week, wIdx) => (
            <div key={wIdx} className="hm-col">
              {week.map((cell) => (
                <div
                  key={cell.date}
                  className={`hm-cell level-${getLevel(cell.count)} ${
                    cell.isToday ? 'today' : ''
                  }`}
                  title={`${cell.date}: ${cell.count}개 완료`}
                />
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="panel timer-panel">
        <div className="panel-header">
          <div className="panel-title-group">
            <Timer size={18} className="panel-icon" />
            <h2>집중 타이머</h2>
          </div>
          <div className="timer-presets">
            {TIMER_PRESETS.map((p, idx) => (
              <button
                key={p.label}
                type="button"
                className={`chip-btn ${presetIndex === idx ? 'active-today' : ''}`}
                onClick={() => selectPreset(idx)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="timer-body">
          <div className="timer-display">
            {mm}:{ss}
          </div>
          <div className="timer-controls">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setRunning((r) => !r)}
            >
              {running ? <Pause size={15} /> : <Play size={15} />}
              <span>{running ? '일시정지' : secondsLeft === 0 ? '다시 시작' : '시작'}</span>
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(TIMER_PRESETS[presetIndex].seconds);
              }}
            >
              <RotateCcw size={15} />
              <span>리셋</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
