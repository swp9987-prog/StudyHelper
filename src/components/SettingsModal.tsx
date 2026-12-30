import { useRef, useState } from 'react';
import { Download, RotateCcw, Upload, X } from 'lucide-react';
import { AppState } from '../types';
import { exportStateJson, parseImportedState } from '../utils/storage';

interface SettingsModalProps {
  state: AppState;
  onClose: () => void;
  onUpdateSettings: (targetDate: string, dailyGoal: number) => void;
  onImportState: (nextState: AppState) => void;
  onResetState: () => void;
}

export function SettingsModal({
  state,
  onClose,
  onUpdateSettings,
  onImportState,
  onResetState,
}: SettingsModalProps) {
  const [targetDate, setTargetDate] = useState(state.targetDate);
  const [dailyGoal, setDailyGoal] = useState(state.dailyGoal);
  const [importError, setImportError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(targetDate, Math.max(1, Math.min(20, Number(dailyGoal) || 3)));
    onClose();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result ?? '');
      const parsed = parseImportedState(text);
      if (!parsed) {
        setImportError('올바른 StudyHelper 백업 JSON 파일이 아닙니다.');
        return;
      }
      setImportError('');
      onImportState(parsed);
      onClose();
    };
    reader.readAsText(file);
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>학습 설정 및 데이터 백업</h2>
          <button
            type="button"
            className="icon-btn-sm"
            onClick={onClose}
            aria-label="닫기"
          >
            <X size={18} />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSave}>
          <label className="field-group">
            <span>복학 개강일 (D-Day 기준)</span>
            <input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              required
            />
          </label>

          <label className="field-group">
            <span>하루 학습 목표 개수</span>
            <input
              type="number"
              min={1}
              max={20}
              value={dailyGoal}
              onChange={(e) => setDailyGoal(Number(e.target.value))}
              required
            />
            <small>오늘의 체크리스트 자동 추천 시에도 이 개수에 맞춰 채워집니다.</small>
          </label>

          <div className="modal-section-divider" />

          <div className="backup-section">
            <h3>데이터 백업 / 복원</h3>
            <p className="backup-desc">
              모든 진행 상황과 메모는 브라우저에 자동 저장됩니다. 기기를 옮기거나 안전하게 보관하려면 JSON으로 내보내세요.
            </p>
            <div className="backup-actions">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => exportStateJson(state)}
              >
                <Download size={15} />
                <span>JSON 백업 다운로드</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={15} />
                <span>JSON 불러오기</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                style={{ display: 'none' }}
                onChange={handleFileChange}
              />
            </div>
            {importError && <p className="error-text">{importError}</p>}
          </div>

          <div className="modal-section-divider" />

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-ghost btn-sm danger-text"
              onClick={() => {
                if (
                  window.confirm(
                    '모든 진행률, 메모, 체크리스트를 초기 2·3학년 기본 프리셋으로 되돌릴까요?'
                  )
                ) {
                  onResetState();
                  onClose();
                }
              }}
            >
              <RotateCcw size={14} />
              <span>기본 프리셋 초기화</span>
            </button>

            <div className="modal-footer-right">
              <button type="button" className="btn btn-ghost" onClick={onClose}>
                취소
              </button>
              <button type="submit" className="btn btn-primary">
                저장하기
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
