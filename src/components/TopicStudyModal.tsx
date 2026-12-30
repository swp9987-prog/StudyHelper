import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CalendarPlus,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Code2,
  ExternalLink,
  FileText,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Table2,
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

type StudyTab = 'lesson' | 'examples' | 'quiz' | 'resources';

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
  const [activeTab, setActiveTab] = useState<StudyTab>(guide ? 'lesson' : 'resources');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [noteDraft, setNoteDraft] = useState(topic.notes);
  const [customUrl, setCustomUrl] = useState(topic.resourceUrl ?? '');
  const [customLabel, setCustomLabel] = useState(topic.resourceLabel ?? '');
  const [savedFeedback, setSavedFeedback] = useState(false);

  // Reset local interactive state when switching prev/next topic
  useEffect(() => {
    setAnswers({});
    setShowHint(false);
    setShowSolution(false);
    setNoteDraft(topic.notes);
    setCustomUrl(topic.resourceUrl ?? '');
    setCustomLabel(topic.resourceLabel ?? '');
    setSavedFeedback(false);
    setActiveTab(guide ? 'lesson' : 'resources');
  }, [topic.id, guide]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const quizCount = guide?.quizzes.length ?? 0;
  const exampleCount =
    (guide?.workedExamples.length ?? 0) + (guide?.codeExample ? 1 : 0);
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

          {/* Tabs + Status */}
          <div className="study-toolbar">
            <div className="study-tabs" role="tablist">
              {guide && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'lesson'}
                  className={`study-tab ${activeTab === 'lesson' ? 'active' : ''}`}
                  onClick={() => setActiveTab('lesson')}
                >
                  <BookOpen size={14} />
                  <span>상세 강의노트</span>
                  <span className="study-tab-badge">{guide.sections.length}</span>
                </button>
              )}
              {guide && exampleCount > 0 && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'examples'}
                  className={`study-tab ${activeTab === 'examples' ? 'active' : ''}`}
                  onClick={() => setActiveTab('examples')}
                >
                  <Code2 size={14} />
                  <span>풀이 예제 · 실전 코드</span>
                  <span className="study-tab-badge">{exampleCount}</span>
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
          {/* TAB 1: Detailed Lecture Notes */}
          {activeTab === 'lesson' && guide && (
            <div className="study-concept-stack">
              <div className="study-summary-box">
                <div className="study-box-label">
                  <Sparkles size={14} />
                  <span>왜 중요한가? (UMich 커리큘럼 맥락)</span>
                </div>
                <p>{guide.summary}</p>
              </div>

              <div className="lesson-sections">
                {guide.sections.map((sec) => (
                  <section key={sec.heading} className="lesson-section-card">
                    <h3 className="lesson-section-heading">{sec.heading}</h3>
                    <div className="lesson-section-body">
                      {sec.body.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>
                    {sec.bullets && sec.bullets.length > 0 && (
                      <ul className="lesson-bullets">
                        {sec.bullets.map((b, bIdx) => (
                          <li key={bIdx}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              {guide.comparisonTable && (
                <div className="study-section">
                  <div className="study-section-heading">
                    <Table2 size={16} />
                    <h3>{guide.comparisonTable.title}</h3>
                  </div>
                  <div className="comparison-table-wrap">
                    <table className="comparison-table">
                      <thead>
                        <tr>
                          {guide.comparisonTable.headers.map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {guide.comparisonTable.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className={cIdx === 0 ? 'cell-key' : ''}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {guide.pitfalls.length > 0 && (
                <div className="study-pitfalls-box">
                  <div className="study-box-label warning">
                    <AlertTriangle size={14} />
                    <span>UMich 시험 · 오토그레이더 자주 틀리는 함정</span>
                  </div>
                  <ul>
                    {guide.pitfalls.map((p, idx) => (
                      <li key={idx}>{p}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="study-next-cta">
                <span>개념을 익혔다면 단계별 풀이 예제와 실전 코드로 넘어가 보세요.</span>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setActiveTab('examples')}
                >
                  <Code2 size={14} />
                  <span>풀이 예제 · 실전 코드 보기</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: Worked Examples + Annotated UMich Project/Exam Code + Practice */}
          {activeTab === 'examples' && guide && (
            <div className="study-concept-stack">
              {guide.workedExamples.length > 0 && (
                <div className="study-section">
                  <div className="study-section-heading">
                    <GraduationCap size={16} />
                    <h3>단계별 풀이 예제 (Worked Examples)</h3>
                  </div>
                  <div className="worked-example-list">
                    {guide.workedExamples.map((ex, idx) => (
                      <article key={ex.title} className="worked-example-card">
                        <div className="worked-ex-header">
                          <span className="worked-ex-badge">예제 {idx + 1}</span>
                          <h4>{ex.title}</h4>
                        </div>
                        <div className="worked-ex-problem">
                          <strong>문제:</strong> {ex.problem}
                        </div>
                        <ol className="worked-ex-steps">
                          {ex.steps.map((step, sIdx) => (
                            <li key={sIdx}>{step}</li>
                          ))}
                        </ol>
                        <div className="worked-ex-answer">
                          <CheckCircle2 size={15} />
                          <span>
                            <strong>결론:</strong> {ex.answer}
                          </span>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {guide.codeExample && (
                <div className="study-section">
                  <div className="code-example-header">
                    <div className="study-section-heading">
                      <Code2 size={16} />
                      <h3>{guide.codeExample.title}</h3>
                    </div>
                    <span className="lang-pill">{guide.codeExample.language}</span>
                  </div>
                  <pre className="study-code-block">
                    <code>{guide.codeExample.code}</code>
                  </pre>
                  {guide.codeExample.walkthrough.length > 0 && (
                    <div className="code-walkthrough-box">
                      <h4>핵심 라인별 해설</h4>
                      <ol>
                        {guide.codeExample.walkthrough.map((w, wIdx) => (
                          <li key={wIdx}>{w}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              )}

              <div className="study-practice-box">
                <div className="study-box-label success">
                  <Lightbulb size={14} />
                  <span>직접 풀어보기 (미니 실습 과제)</span>
                </div>
                <p>{guide.practiceTask}</p>

                <div className="practice-toggles">
                  {guide.practiceHint && (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setShowHint((v) => !v)}
                    >
                      {showHint ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      <span>{showHint ? '힌트 숨기기' : '힌트 보기'}</span>
                    </button>
                  )}
                  {guide.practiceSolution && (
                    <button
                      type="button"
                      className="btn btn-soft btn-sm"
                      onClick={() => setShowSolution((v) => !v)}
                    >
                      {showSolution ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      <span>{showSolution ? '모범 답안 숨기기' : '모범 답안 확인'}</span>
                    </button>
                  )}
                </div>

                {showHint && guide.practiceHint && (
                  <div className="practice-reveal hint">
                    <strong>힌트:</strong> {guide.practiceHint}
                  </div>
                )}

                {showSolution && guide.practiceSolution && (
                  <div className="practice-reveal solution">
                    <strong>모범 답안:</strong>
                    <pre className="practice-solution-pre">{guide.practiceSolution}</pre>
                  </div>
                )}
              </div>

              {quizCount > 0 && (
                <div className="study-next-cta">
                  <span>실전 예제를 확인했으면 이제 자가 점검 퀴즈로 실력을 점검해 보세요.</span>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setActiveTab('quiz')}
                  >
                    <HelpCircle size={14} />
                    <span>자가 퀴즈 풀기 ({quizCount}문제)</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: Interactive Quizzes */}
          {activeTab === 'quiz' && guide && (
            <div className="study-quiz-stack">
              <div className="quiz-score-bar">
                <div>
                  <strong>
                    UMich 시험 스타일 자가 퀴즈 ({answeredCount}/{quizCount} 풀이 · 정답{' '}
                    {correctCount}개)
                  </strong>
                  <p className="quiz-score-sub">
                    보기를 선택하면 즉시 정답 여부와 상세 해설이 표시됩니다.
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
                          {isCorrect ? '정답입니다!' : '오답입니다 — 핵심 해설을 확인하세요.'}
                        </strong>
                        <p>{q.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}

              {allQuizzesCorrect && topic.status !== 'done' && (
                <div className="quiz-complete-banner">
                  <span>{quizCount}문제 모두 정답! 이 토픽을 완료로 기록할까요?</span>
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

          {/* TAB 4: Curated Resources + Personal Notes */}
          {activeTab === 'resources' && (
            <div className="study-resources-stack">
              {guide && guide.resources.length > 0 && (
                <div className="study-section">
                  <h3>추천 무료 학습 자료 & 공식 코스 링크</h3>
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
                  rows={6}
                  placeholder="직접 정리한 개념, 헷갈렸던 증명 단계, 프로젝트 디버깅 팁 등을 자유롭게 기록해 두세요..."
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
