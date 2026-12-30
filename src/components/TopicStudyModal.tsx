import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CalendarPlus,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  FileText,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import { ResourceType, Subject, Topic, TopicStatus, TopicStudyGuide } from '../types';

interface TopicStudyModalProps {
  subject: Subject;
  topic: Topic;
  guide?: TopicStudyGuide;
  isInToday: boolean;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onUpdateStatus: (status: TopicStatus) => void;
  onUpdateNote: (notes: string, resourceUrl?: string, resourceLabel?: string) => void;
  onAddToToday: () => void;
}

type StudyTab = 'concept' | 'quiz' | 'resources';

const RESOURCE_TYPE_LABELS: Record<ResourceType, string> = {
  doc: '공식/문서',
  video: '강의/영상',
  interactive: '시각화/실습',
  practice: '문제 풀이',
  book: '무료 교재',
};

export function TopicStudyModal({
  subject,
  topic,
  guide,
  isInToday,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  onClose,
  onUpdateStatus,
  onUpdateNote,
  onAddToToday,
}: TopicStudyModalProps) {
  const [activeTab, setActiveTab] = useState<StudyTab>(guide ? 'concept' : 'resources');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [noteDraft, setNoteDraft] = useState(topic.notes);
  const [customUrl, setCustomUrl] = useState(topic.resourceUrl ?? '');
  const [customLabel, setCustomLabel] = useState(topic.resourceLabel ?? '');
  const [savedFeedback, setSavedFeedback] = useState(false);

  // Reset local interactive state when switching prev/next topic
  useEffect(() => {
    setAnswers({});
    setNoteDraft(topic.notes);
    setCustomUrl(topic.resourceUrl ?? '');
    setCustomLabel(topic.resourceLabel ?? '');
    setSavedFeedback(false);
    setActiveTab(guide ? 'concept' : 'resources');
  }, [topic.id, guide]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const quizCount = guide?.quizzes.length ?? 0;
  const answeredCount = Object.keys(answers).length;
  const correctCount = guide
    ? guide.quizzes.reduce(
        (acc, q, idx) => (answers[idx] === q.answerIndex ? acc + 1 : acc),
        0
      )
    : 0;
  const allQuizzesCorrect = quizCount > 0 && correctCount === quizCount;

  const handleSaveNote = () => {
    onUpdateNote(
      noteDraft.trim(),
      customUrl.trim() || undefined,
      customLabel.trim() || (customUrl.trim() ? '참고 자료' : undefined)
    );
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 1800);
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="modal-card study-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="study-modal-header">
          <div className="study-header-top">
            <div className="study-course-badge">
              <span
                className="subject-dot"
                style={{ backgroundColor: subject.color }}
              />
              <span>{subject.name}</span>
              <span className="study-time-pill">{topic.estimatedMinutes}분</span>
            </div>
            <button
              type="button"
              className="icon-btn-sm"
              onClick={onClose}
              aria-label="학습 가이드 닫기"
            >
              <X size={18} />
            </button>
          </div>

          <h2 className="study-topic-title">{topic.title}</h2>
          {topic.description && (
            <p className="study-topic-subtitle">{topic.description}</p>
          )}

          {/* Status bar + Tabs */}
          <div className="study-toolbar">
            <div className="study-tabs" role="tablist">
              {guide && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'concept'}
                  className={`study-tab ${activeTab === 'concept' ? 'active' : ''}`}
                  onClick={() => setActiveTab('concept')}
                >
                  <BookOpen size={14} />
                  <span>개념 정리</span>
                </button>
              )}
              {guide && quizCount > 0 && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'quiz'}
                  className={`study-tab ${activeTab === 'quiz' ? 'active' : ''}`}
                  onClick={() => setActiveTab('quiz')}
                >
                  <HelpCircle size={14} />
                  <span>자가 퀴즈</span>
                  <span className="study-tab-badge">
                    {answeredCount > 0 ? `${correctCount}/${quizCount}` : quizCount}
                  </span>
                </button>
              )}
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'resources'}
                className={`study-tab ${activeTab === 'resources' ? 'active' : ''}`}
                onClick={() => setActiveTab('resources')}
              >
                <ExternalLink size={14} />
                <span>추천 자료 · 메모</span>
                {guide && guide.resources.length > 0 && (
                  <span className="study-tab-badge">{guide.resources.length}</span>
                )}
              </button>
            </div>

            <div className="study-status-group" aria-label="이해도 상태 변경">
              {(['todo', 'review', 'done'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  className={`status-pill-btn ${st} ${topic.status === st ? 'active' : ''}`}
                  onClick={() => onUpdateStatus(st)}
                >
                  {st === 'todo' && '미학습'}
                  {st === 'review' && '복습 필요'}
                  {st === 'done' && (
                    <>
                      <Check size={12} strokeWidth={3} />
                      <span>완료</span>
                    </>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="study-modal-body">
          {activeTab === 'concept' && guide && (
            <div className="study-concept-stack">
              <div className="study-summary-box">
                <div className="study-box-label">
                  <Sparkles size={14} />
                  <span>핵심 한눈에 보기</span>
                </div>
                <p>{guide.summary}</p>
              </div>

              <div className="study-section">
                <h3>핵심 개념 포인트</h3>
                <div className="keypoint-list">
                  {guide.keyPoints.map((kp, i) => (
                    <div key={kp.title} className="keypoint-card">
                      <span className="keypoint-num">{i + 1}</span>
                      <div>
                        <h4>{kp.title}</h4>
                        <p>{kp.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {guide.codeOrExample && (
                <div className="study-section">
                  <div className="study-section-heading">
                    <Code2 size={15} />
                    <h3>{guide.codeOrExample.title}</h3>
                  </div>
                  <pre className="study-code-block">
                    <code>{guide.codeOrExample.content}</code>
                  </pre>
                </div>
              )}

              {guide.pitfalls && guide.pitfalls.length > 0 && (
                <div className="study-pitfalls-box">
                  <div className="study-box-label warning">
                    <AlertTriangle size={14} />
                    <span>시험 · 프로젝트 자주 틀리는 포인트</span>
                  </div>
                  <ul>
                    {guide.pitfalls.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="study-practice-box">
                <div className="study-box-label success">
                  <Lightbulb size={14} />
                  <span>직접 해보기 (미니 실습)</span>
                </div>
                <p>{guide.practiceTask}</p>
              </div>

              {quizCount > 0 && (
                <div className="study-next-cta">
                  <span>개념을 다 읽으셨나요? 자가 점검 퀴즈로 이해도를 확인해 보세요.</span>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setActiveTab('quiz')}
                  >
                    <HelpCircle size={14} />
                    <span>퀴즈 풀러 가기 ({quizCount}문제)</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'quiz' && guide && (
            <div className="study-quiz-stack">
              <div className="quiz-score-bar">
                <div>
                  <strong>
                    자가 점검 퀴즈 ({answeredCount}/{quizCount} 풀이 완료 · 정답{' '}
                    {correctCount}개)
                  </strong>
                  <p className="quiz-score-sub">
                    보기를 선택하면 즉시 정답과 해설이 표시됩니다.
                  </p>
                </div>
                {answeredCount > 0 && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setAnswers({})}
                  >
                    <RotateCcw size={13} />
                    <span>다시 풀기</span>
                  </button>
                )}
              </div>

              {guide.quizzes.map((q, qIdx) => {
                const selected = answers[qIdx];
                const isAnswered = selected !== undefined;
                const isCorrect = selected === q.answerIndex;

                return (
                  <div key={q.question} className="quiz-card">
                    <div className="quiz-question">
                      <span className="quiz-q-num">Q{qIdx + 1}</span>
                      <p>{q.question}</p>
                    </div>

                    <div className="quiz-options">
                      {q.options.map((opt, oIdx) => {
                        let stateClass = '';
                        if (isAnswered) {
                          if (oIdx === q.answerIndex) stateClass = 'correct';
                          else if (oIdx === selected) stateClass = 'wrong';
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            className={`quiz-option-btn ${stateClass}`}
                            disabled={isAnswered}
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                            }
                          >
                            <span className="quiz-opt-letter">
                              {String.fromCharCode(65 + oIdx)}
                            </span>
                            <span className="quiz-opt-text">{opt}</span>
                            {isAnswered && oIdx === q.answerIndex && (
                              <CheckCircle2 size={16} className="quiz-icon-ok" />
                            )}
                            {isAnswered &&
                              oIdx === selected &&
                              oIdx !== q.answerIndex && (
                                <XCircle size={16} className="quiz-icon-no" />
                              )}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div
                        className={`quiz-explanation ${
                          isCorrect ? 'is-correct' : 'is-wrong'
                        }`}
                      >
                        <strong>
                          {isCorrect ? '정답입니다!' : '아쉽네요! 핵심 해설을 확인해 보세요.'}
                        </strong>
                        <p>{q.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}

              {allQuizzesCorrect && topic.status !== 'done' && (
                <div className="quiz-complete-banner">
                  <span>모든 퀴즈를 맞혔어요! 이 토픽을 완료로 기록할까요?</span>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onUpdateStatus('done')}
                  >
                    <Check size={14} strokeWidth={3} />
                    <span>학습 완료 표시</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'resources' && (
            <div className="study-resources-stack">
              {guide && guide.resources.length > 0 && (
                <div className="study-section">
                  <h3>추천 무료 학습 자료</h3>
                  <div className="resource-card-list">
                    {guide.resources.map((res) => (
                      <a
                        key={res.url + res.label}
                        href={res.url}
                        target="_blank"
                        rel="noreferrer"
                        className="resource-card"
                      >
                        <div className="resource-card-main">
                          <span className={`res-type-badge type-${res.type}`}>
                            {RESOURCE_TYPE_LABELS[res.type]}
                          </span>
                          <span className="resource-card-title">{res.label}</span>
                        </div>
                        <ExternalLink size={15} className="resource-card-icon" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div className="study-section">
                <div className="study-section-heading">
                  <FileText size={15} />
                  <h3>내 학습 메모 & 개인 참고 링크</h3>
                </div>
                <textarea
                  className="study-note-textarea"
                  rows={5}
                  placeholder="이 토픽을 공부하며 정리한 핵심 개념, 헷갈렸던 문제, 나중에 다시 볼 코드 패턴을 기록해 두세요..."
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                />
                <div className="study-custom-link-row">
                  <input
                    type="url"
                    placeholder="개인 참고 링크 URL (선택)"
                    value={customUrl}
                    onChange={(e) => setCustomUrl(e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="링크 표시 이름 (선택)"
                    value={customLabel}
                    onChange={(e) => setCustomLabel(e.target.value)}
                  />
                </div>
                <div className="study-note-actions">
                  {savedFeedback && (
                    <span className="saved-toast">메모가 저장되었습니다!</span>
                  )}
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={handleSaveNote}
                  >
                    메모 저장
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="study-modal-footer">
          <div className="study-nav-btns">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={!hasPrev}
              onClick={onPrev}
            >
              <ChevronLeft size={14} />
              <span>이전 토픽</span>
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={!hasNext}
              onClick={onNext}
            >
              <span>다음 토픽</span>
              <ChevronRight size={14} />
            </button>
          </div>

          <div className="study-footer-right">
            <button
              type="button"
              className={`btn btn-sm ${isInToday ? 'btn-soft' : 'btn-secondary'}`}
              disabled={isInToday}
              onClick={onAddToToday}
            >
              <CalendarPlus size={14} />
              <span>{isInToday ? '오늘 계획에 담김' : '오늘 계획에 담기'}</span>
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>
              닫기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
