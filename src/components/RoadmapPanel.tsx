import { useMemo, useState } from 'react';
import {
  BookOpen,
  CalendarPlus,
  Check,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  FileText,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { Subject, SubjectCategory, Topic, TopicStatus, TrackId } from '../types';
import { getTopicGuide } from '../data/guides';
import { formatMinutes } from '../utils/dates';

interface RoadmapPanelProps {
  subjects: Subject[];
  todayTopicIds: Set<string>;
  onUpdateTopicStatus: (subjectId: string, topicId: string, status: TopicStatus) => void;
  onUpdateTopicNote: (
    subjectId: string,
    topicId: string,
    notes: string,
    resourceUrl?: string,
    resourceLabel?: string
  ) => void;
  onAddTopicToToday: (subject: Subject, topic: Topic) => void;
  onAddSubject: (subject: Omit<Subject, 'id' | 'topics'>) => void;
  onDeleteSubject: (subjectId: string) => void;
  onAddTopic: (subjectId: string, topic: Omit<Topic, 'id' | 'status' | 'notes'>) => void;
  onDeleteTopic: (subjectId: string, topicId: string) => void;
  onOpenStudyGuide: (subjectId: string, topicId: string) => void;
}

const TRACK_LABELS: Record<'all' | TrackId, string> = {
  all: '전체 과목',
  year2: 'CS Core (필수)',
  year3: 'ULCS · 수학/통계',
  custom: '직접 추가',
};

const STATUS_LABELS: Record<'all' | TopicStatus, string> = {
  all: '전체 상태',
  todo: '미학습',
  review: '복습 필요',
  done: '완료',
};

const COLOR_PALETTE = [
  '#3B5BDB',
  '#0CA678',
  '#7950F2',
  '#E8590C',
  '#1098AD',
  '#D6336C',
  '#2F9E44',
  '#1C7ED6',
  '#F08C00',
];

export function RoadmapPanel({
  subjects,
  todayTopicIds,
  onUpdateTopicStatus,
  onUpdateTopicNote,
  onAddTopicToToday,
  onAddSubject,
  onDeleteSubject,
  onAddTopic,
  onDeleteTopic,
  onOpenStudyGuide,
}: RoadmapPanelProps) {
  const [selectedTrack, setSelectedTrack] = useState<'all' | TrackId>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | TopicStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSubjects, setExpandedSubjects] = useState<Set<string>>(() => {
    const first = subjects[0]?.id;
    return new Set(first ? [first] : []);
  });
  const [openNoteTopicId, setOpenNoteTopicId] = useState<string | null>(null);
  const [addingTopicFor, setAddingTopicFor] = useState<string | null>(null);
  const [showAddSubject, setShowAddSubject] = useState(false);

  // Add subject form state
  const [newSubjectName, setNewSubjectName] = useState('');
  const [newSubjectDesc, setNewSubjectDesc] = useState('');
  const [newSubjectTrack, setNewSubjectTrack] = useState<TrackId>('custom');
  const [newSubjectCategory, setNewSubjectCategory] = useState<SubjectCategory>('CS');
  const [newSubjectColor, setNewSubjectColor] = useState(COLOR_PALETTE[0]);

  // Add topic form state
  const [newTopicTitle, setNewTopicTitle] = useState('');
  const [newTopicDesc, setNewTopicDesc] = useState('');
  const [newTopicMinutes, setNewTopicMinutes] = useState(45);
  const [newTopicUrl, setNewTopicUrl] = useState('');

  const trackCounts = useMemo(() => {
    const counts: Record<'all' | TrackId, number> = {
      all: subjects.length,
      year2: 0,
      year3: 0,
      custom: 0,
    };
    for (const s of subjects) {
      counts[s.track] += 1;
    }
    return counts;
  }, [subjects]);

  const filteredSubjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return subjects
      .filter((s) => (selectedTrack === 'all' ? true : s.track === selectedTrack))
      .map((s) => {
        const subjectMatches =
          !q ||
          s.name.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q);
        const topics = s.topics.filter((t) => {
          const statusOk = statusFilter === 'all' ? true : t.status === statusFilter;
          const queryOk =
            !q ||
            subjectMatches ||
            t.title.toLowerCase().includes(q) ||
            t.description.toLowerCase().includes(q) ||
            t.notes.toLowerCase().includes(q);
          return statusOk && queryOk;
        });
        return { subject: s, visibleTopics: topics, subjectMatches };
      })
      .filter(({ visibleTopics, subjectMatches }) => {
        if (statusFilter !== 'all') return visibleTopics.length > 0;
        if (q) return visibleTopics.length > 0 || subjectMatches;
        return true;
      });
  }, [subjects, selectedTrack, statusFilter, searchQuery]);

  const toggleExpand = (id: string) => {
    setExpandedSubjects((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAllVisible = () => {
    const allIds = filteredSubjects.map((item) => item.subject.id);
    const allExpanded = allIds.every((id) => expandedSubjects.has(id));
    if (allExpanded) {
      setExpandedSubjects(new Set());
    } else {
      setExpandedSubjects(new Set(allIds));
    }
  };

  const handleCreateSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubjectName.trim()) return;
    onAddSubject({
      name: newSubjectName.trim(),
      description: newSubjectDesc.trim() || '직접 추가한 복학 예습 과목',
      track: newSubjectTrack,
      category: newSubjectCategory,
      color: newSubjectColor,
    });
    setNewSubjectName('');
    setNewSubjectDesc('');
    setShowAddSubject(false);
  };

  const handleCreateTopic = (e: React.FormEvent, subjectId: string) => {
    e.preventDefault();
    if (!newTopicTitle.trim()) return;
    const url = newTopicUrl.trim();
    onAddTopic(subjectId, {
      title: newTopicTitle.trim(),
      description: newTopicDesc.trim(),
      estimatedMinutes: Math.max(10, Number(newTopicMinutes) || 45),
      resourceUrl: url || undefined,
      resourceLabel: url ? '참고 자료' : undefined,
    });
    setNewTopicTitle('');
    setNewTopicDesc('');
    setNewTopicMinutes(45);
    setNewTopicUrl('');
    setAddingTopicFor(null);
  };

  const allVisibleExpanded =
    filteredSubjects.length > 0 &&
    filteredSubjects.every((item) => expandedSubjects.has(item.subject.id));

  return (
    <section className="panel roadmap-panel">
      <div className="panel-header">
        <div className="panel-title-group">
          <BookOpen size={19} className="panel-icon" />
          <h2>과목별 예습 로드맵</h2>
        </div>
        <div className="panel-header-actions">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={expandAllVisible}
          >
            {allVisibleExpanded ? '모두 접기' : '모두 펼치기'}
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => setShowAddSubject((v) => !v)}
          >
            <Plus size={15} />
            <span>과목 추가</span>
          </button>
        </div>
      </div>

      {showAddSubject && (
        <form className="inline-card-form" onSubmit={handleCreateSubject}>
          <div className="form-row-header">
            <h3>새 예습 과목 추가</h3>
            <button
              type="button"
              className="icon-btn-sm"
              onClick={() => setShowAddSubject(false)}
              aria-label="닫기"
            >
              <X size={16} />
            </button>
          </div>
          <div className="form-grid">
            <input
              type="text"
              placeholder="과목명 (예: EECS 445 머신러닝, EECS 388 컴퓨터 보안, EECS 489 네트워크)"
              value={newSubjectName}
              onChange={(e) => setNewSubjectName(e.target.value)}
              required
              autoFocus
            />
            <div className="form-inline-selects">
              <select
                value={newSubjectTrack}
                onChange={(e) => setNewSubjectTrack(e.target.value as TrackId)}
                aria-label="트랙 선택"
              >
                <option value="year2">CS Core (필수)</option>
                <option value="year3">ULCS · 수학/통계</option>
                <option value="custom">직접 추가</option>
              </select>
              <select
                value={newSubjectCategory}
                onChange={(e) => setNewSubjectCategory(e.target.value as SubjectCategory)}
                aria-label="분류 선택"
              >
                <option value="CS">CS / 코딩</option>
                <option value="Math">수학 / 이공계</option>
                <option value="General">기타</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="간단한 목표 설명 (선택)"
              value={newSubjectDesc}
              onChange={(e) => setNewSubjectDesc(e.target.value)}
            />
            <div className="color-picker-row">
              <span className="muted-label">색상</span>
              <div className="color-swatches">
                {COLOR_PALETTE.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`color-swatch ${newSubjectColor === c ? 'active' : ''}`}
                    style={{ backgroundColor: c }}
                    onClick={() => setNewSubjectColor(c)}
                    aria-label={`색상 ${c}`}
                  />
                ))}
              </div>
              <button type="submit" className="btn btn-primary btn-sm">
                과목 저장
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="filter-bar">
        <div className="track-tabs" role="tablist" aria-label="학년 트랙 필터">
          {(['all', 'year2', 'year3', 'custom'] as const).map((track) => {
            if (track === 'custom' && trackCounts.custom === 0) return null;
            return (
              <button
                key={track}
                type="button"
                role="tab"
                aria-selected={selectedTrack === track}
                className={`track-tab ${selectedTrack === track ? 'active' : ''}`}
                onClick={() => setSelectedTrack(track)}
              >
                <span>{TRACK_LABELS[track]}</span>
                <span className="tab-count">{trackCounts[track]}</span>
              </button>
            );
          })}
        </div>

        <div className="filter-controls">
          <div className="search-box">
            <Search size={15} />
            <input
              type="text"
              placeholder="과목, 토픽, 메모 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search"
                onClick={() => setSearchQuery('')}
                aria-label="검색어 지우기"
              >
                <X size={13} />
              </button>
            )}
          </div>

          <select
            className="status-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | TopicStatus)}
            aria-label="학습 상태 필터"
          >
            {(['all', 'todo', 'review', 'done'] as const).map((st) => (
              <option key={st} value={st}>
                {STATUS_LABELS[st]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="subject-list">
        {filteredSubjects.length === 0 ? (
          <div className="empty-state">
            <p>조건에 맞는 과목이나 토픽이 없습니다.</p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setSelectedTrack('all');
                setStatusFilter('all');
                setSearchQuery('');
              }}
            >
              필터 초기화
            </button>
          </div>
        ) : (
          filteredSubjects.map(({ subject, visibleTopics }) => {
            const isExpanded =
              expandedSubjects.has(subject.id) ||
              searchQuery.trim().length > 0 ||
              statusFilter !== 'all';
            const doneCount = subject.topics.filter((t) => t.status === 'done').length;
            const reviewCount = subject.topics.filter((t) => t.status === 'review').length;
            const totalCount = subject.topics.length;
            const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
            const remMinutes = subject.topics
              .filter((t) => t.status !== 'done')
              .reduce((acc, t) => acc + t.estimatedMinutes, 0);

            return (
              <article key={subject.id} className="subject-card">
                <div
                  className="subject-header"
                  onClick={() => toggleExpand(subject.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleExpand(subject.id);
                    }
                  }}
                >
                  <div className="subject-header-left">
                    <span className="chevron-icon">
                      {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                    </span>
                    <span
                      className="subject-dot"
                      style={{ backgroundColor: subject.color }}
                    />
                    <div className="subject-title-block">
                      <div className="subject-title-row">
                        <h3>{subject.name}</h3>
                        <span className="badge badge-track">
                          {subject.track === 'year2'
                            ? 'CS Core'
                            : subject.track === 'year3'
                            ? 'ULCS'
                            : '커스텀'}
                        </span>
                        <span className="badge badge-cat">{subject.category}</span>
                        {reviewCount > 0 && (
                          <span className="pill pill-review">복습 {reviewCount}</span>
                        )}
                      </div>
                      <p className="subject-desc">{subject.description}</p>
                    </div>
                  </div>

                  <div className="subject-header-right">
                    <div className="subject-progress-info">
                      <span className="subject-count">
                        {doneCount}/{totalCount} 완료 ({pct}%)
                      </span>
                      <span className="subject-time">
                        {remMinutes > 0 ? `약 ${formatMinutes(remMinutes)} 남음` : '예습 완료!'}
                      </span>
                    </div>
                    <div className="mini-progress-track">
                      <div
                        className="mini-progress-fill"
                        style={{ width: `${pct}%`, backgroundColor: subject.color }}
                      />
                    </div>
                  </div>
                </div>

                {isExpanded && (
                  <div className="subject-body">
                    <div className="topic-list">
                      {visibleTopics.map((topic) => {
                        const isInToday = todayTopicIds.has(topic.id);
                        const isNoteOpen = openNoteTopicId === topic.id;
                        const hasGuide = Boolean(getTopicGuide(topic.id));

                        return (
                          <div
                            key={topic.id}
                            className={`topic-item status-${topic.status}`}
                          >
                            <div className="topic-main-row">
                              <button
                                type="button"
                                className={`topic-check-btn ${topic.status}`}
                                onClick={() =>
                                  onUpdateTopicStatus(
                                    subject.id,
                                    topic.id,
                                    topic.status === 'done' ? 'todo' : 'done'
                                  )
                                }
                                title={
                                  topic.status === 'done'
                                    ? '미학습으로 되돌리기'
                                    : '완료로 표시'
                                }
                                aria-label={`${topic.title} 완료 전환`}
                              >
                                {topic.status === 'done' && <Check size={14} strokeWidth={3} />}
                                {topic.status === 'review' && <RotateCcw size={12} />}
                              </button>

                              <div className="topic-content">
                                <div className="topic-title-line">
                                  <button
                                    type="button"
                                    className="topic-title topic-title-btn"
                                    onClick={() => onOpenStudyGuide(subject.id, topic.id)}
                                    title="클릭해서 핵심 개념 · 퀴즈 · 추천 자료 열기"
                                  >
                                    {topic.title}
                                  </button>
                                  <span className="topic-minutes">
                                    {topic.estimatedMinutes}분
                                  </span>
                                  {topic.resourceUrl && (
                                    <a
                                      href={topic.resourceUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="resource-link"
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      <span>{topic.resourceLabel || '참고 자료'}</span>
                                      <ExternalLink size={12} />
                                    </a>
                                  )}
                                </div>
                                {topic.description && (
                                  <p className="topic-desc">{topic.description}</p>
                                )}
                                {topic.notes && !isNoteOpen && (
                                  <div className="topic-note-preview">
                                    <FileText size={12} />
                                    <span>{topic.notes}</span>
                                  </div>
                                )}
                              </div>

                              <div className="topic-actions">
                                <button
                                  type="button"
                                  className={`chip-btn ${hasGuide ? 'study-launch-btn' : ''}`}
                                  onClick={() => onOpenStudyGuide(subject.id, topic.id)}
                                  title="개념 정리 · 퀴즈 · 추천 자료 열기"
                                >
                                  <BookOpen size={13} />
                                  <span>{hasGuide ? '학습하기' : '자료'}</span>
                                </button>
                                <button
                                  type="button"
                                  className={`chip-btn ${
                                    topic.status === 'review' ? 'active-review' : ''
                                  }`}
                                  onClick={() =>
                                    onUpdateTopicStatus(
                                      subject.id,
                                      topic.id,
                                      topic.status === 'review' ? 'todo' : 'review'
                                    )
                                  }
                                  title="복습 필요 표시"
                                >
                                  <RotateCcw size={13} />
                                  <span>복습</span>
                                </button>

                                <button
                                  type="button"
                                  className={`chip-btn ${isInToday ? 'active-today' : ''}`}
                                  disabled={isInToday}
                                  onClick={() => onAddTopicToToday(subject, topic)}
                                  title="오늘 학습 체크리스트에 추가"
                                >
                                  <CalendarPlus size={13} />
                                  <span>{isInToday ? '오늘 담김' : '오늘 담기'}</span>
                                </button>

                                <button
                                  type="button"
                                  className={`chip-btn ${
                                    isNoteOpen || topic.notes ? 'active-note' : ''
                                  }`}
                                  onClick={() =>
                                    setOpenNoteTopicId(isNoteOpen ? null : topic.id)
                                  }
                                  title="학습 메모 / 링크 편집"
                                >
                                  <FileText size={13} />
                                  <span>메모</span>
                                </button>

                                <button
                                  type="button"
                                  className="icon-btn-sm danger-hover"
                                  onClick={() => {
                                    if (window.confirm(`"${topic.title}" 토픽을 삭제할까요?`)) {
                                      onDeleteTopic(subject.id, topic.id);
                                    }
                                  }}
                                  title="토픽 삭제"
                                  aria-label="토픽 삭제"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </div>

                            {isNoteOpen && (
                              <TopicNoteEditor
                                topic={topic}
                                onSave={(notes, url, label) => {
                                  onUpdateTopicNote(subject.id, topic.id, notes, url, label);
                                  setOpenNoteTopicId(null);
                                }}
                                onClose={() => setOpenNoteTopicId(null)}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {addingTopicFor === subject.id ? (
                      <form
                        className="add-topic-form"
                        onSubmit={(e) => handleCreateTopic(e, subject.id)}
                      >
                        <input
                          type="text"
                          placeholder="새 토픽 이름 (예: B-Tree vs B+Tree 비교)"
                          value={newTopicTitle}
                          onChange={(e) => setNewTopicTitle(e.target.value)}
                          required
                          autoFocus
                        />
                        <input
                          type="text"
                          placeholder="학습 포인트 / 목표 (선택)"
                          value={newTopicDesc}
                          onChange={(e) => setNewTopicDesc(e.target.value)}
                        />
                        <div className="add-topic-bottom">
                          <label className="minutes-input">
                            <span>예상 시간(분)</span>
                            <input
                              type="number"
                              min={10}
                              max={300}
                              step={5}
                              value={newTopicMinutes}
                              onChange={(e) => setNewTopicMinutes(Number(e.target.value))}
                            />
                          </label>
                          <input
                            type="url"
                            placeholder="참고 링크 URL (선택)"
                            value={newTopicUrl}
                            onChange={(e) => setNewTopicUrl(e.target.value)}
                          />
                          <div className="add-topic-btns">
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() => setAddingTopicFor(null)}
                            >
                              취소
                            </button>
                            <button type="submit" className="btn btn-primary btn-sm">
                              추가
                            </button>
                          </div>
                        </div>
                      </form>
                    ) : (
                      <div className="subject-footer">
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => setAddingTopicFor(subject.id)}
                        >
                          <Plus size={14} />
                          <span>토픽 추가</span>
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm danger-text"
                          onClick={() => {
                            if (
                              window.confirm(
                                `"${subject.name}" 과목과 포함된 모든 토픽을 삭제할까요?`
                              )
                            ) {
                              onDeleteSubject(subject.id);
                            }
                          }}
                        >
                          <Trash2 size={14} />
                          <span>과목 삭제</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}

interface TopicNoteEditorProps {
  topic: Topic;
  onSave: (notes: string, resourceUrl?: string, resourceLabel?: string) => void;
  onClose: () => void;
}

function TopicNoteEditor({ topic, onSave, onClose }: TopicNoteEditorProps) {
  const [notes, setNotes] = useState(topic.notes);
  const [url, setUrl] = useState(topic.resourceUrl ?? '');
  const [label, setLabel] = useState(topic.resourceLabel ?? '');

  return (
    <div className="note-editor">
      <textarea
        rows={3}
        placeholder="핵심 개념 정리, 헷갈리는 부분, 복습할 문제 번호 등을 자유롭게 적어두세요..."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        autoFocus
      />
      <div className="note-editor-footer">
        <div className="note-link-inputs">
          <input
            type="url"
            placeholder="참고 자료 링크 (선택)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <input
            type="text"
            placeholder="링크 이름 (예: 강의 노트)"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
          />
        </div>
        <div className="note-editor-btns">
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>
            닫기
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() =>
              onSave(
                notes.trim(),
                url.trim() || undefined,
                label.trim() || (url.trim() ? '참고 자료' : undefined)
              )
            }
          >
            메모 저장
          </button>
        </div>
      </div>
    </div>
  );
}
