import { useEffect, useMemo, useState } from 'react';
import { HeaderStats } from './components/HeaderStats';
import { RoadmapPanel } from './components/RoadmapPanel';
import { DailyChecklistPanel } from './components/DailyChecklistPanel';
import { StudyHeatmap } from './components/StudyHeatmap';
import { SettingsModal } from './components/SettingsModal';
import { TopicStudyModal } from './components/TopicStudyModal';
import { getTopicGuide } from './data/guides';
import { createInitialState } from './data/presets';
import { AppState, DailyTask, Subject, Topic, TopicStatus } from './types';
import { computeStreak, getTodayKey } from './utils/dates';
import { loadState, saveState } from './utils/storage';

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [studyTarget, setStudyTarget] = useState<{
    subjectId: string;
    topicId: string;
  } | null>(null);

  const todayKey = getTodayKey();

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  const stats = useMemo(() => {
    let totalTopics = 0;
    let doneTopics = 0;
    let reviewTopics = 0;
    let remainingMinutes = 0;

    for (const s of state.subjects) {
      for (const t of s.topics) {
        totalTopics += 1;
        if (t.status === 'done') {
          doneTopics += 1;
        } else {
          remainingMinutes += t.estimatedMinutes;
          if (t.status === 'review') reviewTopics += 1;
        }
      }
    }

    const todayTasks = state.dailyTasks.filter((t) => t.date === todayKey);
    const todayCompleted = todayTasks.filter((t) => t.completed).length;
    const carryOverCount = state.dailyTasks.filter(
      (t) => t.date < todayKey && !t.completed
    ).length;
    const todayTopicIds = new Set(
      todayTasks.map((t) => t.topicId).filter((id): id is string => Boolean(id))
    );
    const streak = computeStreak(state.activityLog);

    return {
      totalTopics,
      doneTopics,
      reviewTopics,
      remainingMinutes,
      todayTasks,
      todayCompleted,
      carryOverCount,
      todayTopicIds,
      streak,
    };
  }, [state, todayKey]);

  const updateTopicStatus = (subjectId: string, topicId: string, nextStatus: TopicStatus) => {
    setState((prev) => {
      let deltaActivity = 0;

      const subjects = prev.subjects.map((subject) => {
        if (subject.id !== subjectId) return subject;
        return {
          ...subject,
          topics: subject.topics.map((topic) => {
            if (topic.id !== topicId) return topic;
            if (topic.status !== 'done' && nextStatus === 'done') {
              deltaActivity = 1;
              return { ...topic, status: 'done' as TopicStatus, completedAt: todayKey };
            }
            if (topic.status === 'done' && nextStatus !== 'done') {
              if (topic.completedAt === todayKey) deltaActivity = -1;
              return { ...topic, status: nextStatus, completedAt: undefined };
            }
            return { ...topic, status: nextStatus };
          }),
        };
      });

      const dailyTasks = prev.dailyTasks.map((task) => {
        if (task.date === todayKey && task.topicId === topicId) {
          return { ...task, completed: nextStatus === 'done' };
        }
        return task;
      });

      const activityLog = { ...prev.activityLog };
      if (deltaActivity !== 0) {
        const nextVal = Math.max(0, (activityLog[todayKey] ?? 0) + deltaActivity);
        if (nextVal === 0) delete activityLog[todayKey];
        else activityLog[todayKey] = nextVal;
      }

      return { ...prev, subjects, dailyTasks, activityLog };
    });
  };

  const updateTopicNote = (
    subjectId: string,
    topicId: string,
    notes: string,
    resourceUrl?: string,
    resourceLabel?: string
  ) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.map((s) =>
        s.id !== subjectId
          ? s
          : {
              ...s,
              topics: s.topics.map((t) =>
                t.id !== topicId ? t : { ...t, notes, resourceUrl, resourceLabel }
              ),
            }
      ),
    }));
  };

  const addTopicToToday = (subject: Subject, topic: Topic) => {
    setState((prev) => {
      const exists = prev.dailyTasks.some(
        (t) => t.date === todayKey && t.topicId === topic.id
      );
      if (exists) return prev;
      const newTask: DailyTask = {
        id: makeId('daily'),
        date: todayKey,
        title: topic.title,
        completed: topic.status === 'done',
        subjectId: subject.id,
        topicId: topic.id,
        subjectName: subject.name,
        subjectColor: subject.color,
        estimatedMinutes: topic.estimatedMinutes,
      };
      return { ...prev, dailyTasks: [...prev.dailyTasks, newTask] };
    });
  };

  const addCustomDailyTask = (title: string) => {
    setState((prev) => ({
      ...prev,
      dailyTasks: [
        ...prev.dailyTasks,
        {
          id: makeId('daily'),
          date: todayKey,
          title,
          completed: false,
        },
      ],
    }));
  };

  const toggleDailyTask = (taskId: string) => {
    const target = state.dailyTasks.find((t) => t.id === taskId);
    if (!target) return;

    if (target.subjectId && target.topicId) {
      updateTopicStatus(target.subjectId, target.topicId, target.completed ? 'todo' : 'done');
      return;
    }

    setState((prev) => {
      let delta = 0;
      const dailyTasks = prev.dailyTasks.map((t) => {
        if (t.id !== taskId) return t;
        delta = t.completed ? -1 : 1;
        return { ...t, completed: !t.completed };
      });
      const activityLog = { ...prev.activityLog };
      const nextVal = Math.max(0, (activityLog[todayKey] ?? 0) + delta);
      if (nextVal === 0) delete activityLog[todayKey];
      else activityLog[todayKey] = nextVal;
      return { ...prev, dailyTasks, activityLog };
    });
  };

  const deleteDailyTask = (taskId: string) => {
    setState((prev) => ({
      ...prev,
      dailyTasks: prev.dailyTasks.filter((t) => t.id !== taskId),
    }));
  };

  const autoFillToday = () => {
    setState((prev) => {
      const todayExisting = prev.dailyTasks.filter((t) => t.date === todayKey);
      const existingTopicIds = new Set(
        todayExisting.map((t) => t.topicId).filter((id): id is string => Boolean(id))
      );
      const needed = Math.max(1, prev.dailyGoal - todayExisting.length);

      // Gather review topics first, then round-robin todo topics across subjects for variety
      const candidates: Array<{ subject: Subject; topic: Topic }> = [];

      for (const subject of prev.subjects) {
        for (const topic of subject.topics) {
          if (topic.status === 'review' && !existingTopicIds.has(topic.id)) {
            candidates.push({ subject, topic });
          }
        }
      }

      const todoQueues = prev.subjects.map((subject) => ({
        subject,
        topics: subject.topics.filter(
          (t) => t.status === 'todo' && !existingTopicIds.has(t.id)
        ),
      }));

      let addedRound = true;
      let depth = 0;
      while (candidates.length < needed && addedRound) {
        addedRound = false;
        for (const q of todoQueues) {
          if (q.topics[depth]) {
            candidates.push({ subject: q.subject, topic: q.topics[depth] });
            addedRound = true;
            if (candidates.length >= needed) break;
          }
        }
        depth += 1;
      }

      const picks = candidates.slice(0, needed);
      if (picks.length === 0) return prev;

      const newTasks: DailyTask[] = picks.map(({ subject, topic }) => ({
        id: makeId('daily'),
        date: todayKey,
        title: topic.title,
        completed: false,
        subjectId: subject.id,
        topicId: topic.id,
        subjectName: subject.name,
        subjectColor: subject.color,
        estimatedMinutes: topic.estimatedMinutes,
      }));

      return { ...prev, dailyTasks: [...prev.dailyTasks, ...newTasks] };
    });
  };

  const carryOverTasks = () => {
    setState((prev) => {
      const todayTopicIds = new Set(
        prev.dailyTasks
          .filter((t) => t.date === todayKey && t.topicId)
          .map((t) => t.topicId)
      );
      const dailyTasks = prev.dailyTasks.map((t) => {
        if (t.date < todayKey && !t.completed) {
          if (t.topicId && todayTopicIds.has(t.topicId)) {
            return { ...t, completed: true };
          }
          return { ...t, date: todayKey };
        }
        return t;
      });
      return { ...prev, dailyTasks };
    });
  };

  const clearCompletedToday = () => {
    setState((prev) => ({
      ...prev,
      dailyTasks: prev.dailyTasks.filter((t) => !(t.date === todayKey && t.completed)),
    }));
  };

  const addSubject = (subjectInput: Omit<Subject, 'id' | 'topics'>) => {
    setState((prev) => ({
      ...prev,
      subjects: [
        {
          ...subjectInput,
          id: makeId('sub'),
          topics: [],
        },
        ...prev.subjects,
      ],
    }));
  };

  const deleteSubject = (subjectId: string) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.filter((s) => s.id !== subjectId),
      dailyTasks: prev.dailyTasks.filter((t) => t.subjectId !== subjectId),
    }));
  };

  const addTopic = (
    subjectId: string,
    topicInput: Omit<Topic, 'id' | 'status' | 'notes'>
  ) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.map((s) =>
        s.id !== subjectId
          ? s
          : {
              ...s,
              topics: [
                ...s.topics,
                {
                  ...topicInput,
                  id: makeId('topic'),
                  status: 'todo',
                  notes: '',
                },
              ],
            }
      ),
    }));
  };

  const deleteTopic = (subjectId: string, topicId: string) => {
    setState((prev) => ({
      ...prev,
      subjects: prev.subjects.map((s) =>
        s.id !== subjectId
          ? s
          : { ...s, topics: s.topics.filter((t) => t.id !== topicId) }
      ),
      dailyTasks: prev.dailyTasks.filter((t) => t.topicId !== topicId),
    }));
  };

  const activeStudy = useMemo(() => {
    if (!studyTarget) return null;
    const subject = state.subjects.find((s) => s.id === studyTarget.subjectId);
    if (!subject) return null;
    const topicIndex = subject.topics.findIndex((t) => t.id === studyTarget.topicId);
    if (topicIndex < 0) return null;
    return {
      subject,
      topic: subject.topics[topicIndex],
      topicIndex,
      guide: getTopicGuide(subject.topics[topicIndex].id),
    };
  }, [state.subjects, studyTarget]);

  return (
    <div className="app-shell">
      <div className="container">
        <HeaderStats
          targetDate={state.targetDate}
          dailyGoal={state.dailyGoal}
          todayCompleted={stats.todayCompleted}
          todayTotal={stats.todayTasks.length}
          doneTopics={stats.doneTopics}
          reviewTopics={stats.reviewTopics}
          totalTopics={stats.totalTopics}
          remainingMinutes={stats.remainingMinutes}
          streak={stats.streak}
          theme={state.theme}
          onToggleTheme={() =>
            setState((prev) => ({
              ...prev,
              theme: prev.theme === 'light' ? 'dark' : 'light',
            }))
          }
          onOpenSettings={() => setSettingsOpen(true)}
        />

        <main className="main-grid">
          <div className="main-left">
            <RoadmapPanel
              subjects={state.subjects}
              todayTopicIds={stats.todayTopicIds}
              onUpdateTopicStatus={updateTopicStatus}
              onUpdateTopicNote={updateTopicNote}
              onAddTopicToToday={addTopicToToday}
              onAddSubject={addSubject}
              onDeleteSubject={deleteSubject}
              onAddTopic={addTopic}
              onDeleteTopic={deleteTopic}
              onOpenStudyGuide={(subjectId, topicId) =>
                setStudyTarget({ subjectId, topicId })
              }
            />
          </div>

          <aside className="main-right">
            <DailyChecklistPanel
              todayKey={todayKey}
              todayTasks={stats.todayTasks}
              carryOverCount={stats.carryOverCount}
              dailyGoal={state.dailyGoal}
              onAddCustomTask={addCustomDailyTask}
              onToggleTask={toggleDailyTask}
              onDeleteTask={deleteDailyTask}
              onAutoFillToday={autoFillToday}
              onCarryOverTasks={carryOverTasks}
              onClearCompletedToday={clearCompletedToday}
              onOpenStudyGuide={(subjectId, topicId) =>
                setStudyTarget({ subjectId, topicId })
              }
            />
            <StudyHeatmap activityLog={state.activityLog} />
          </aside>
        </main>
      </div>

      {activeStudy && (
        <TopicStudyModal
          subject={activeStudy.subject}
          topic={activeStudy.topic}
          guide={activeStudy.guide}
          isInToday={stats.todayTopicIds.has(activeStudy.topic.id)}
          hasPrev={activeStudy.topicIndex > 0}
          hasNext={activeStudy.topicIndex < activeStudy.subject.topics.length - 1}
          onPrev={() => {
            const prevTopic = activeStudy.subject.topics[activeStudy.topicIndex - 1];
            if (prevTopic) {
              setStudyTarget({ subjectId: activeStudy.subject.id, topicId: prevTopic.id });
            }
          }}
          onNext={() => {
            const nextTopic = activeStudy.subject.topics[activeStudy.topicIndex + 1];
            if (nextTopic) {
              setStudyTarget({ subjectId: activeStudy.subject.id, topicId: nextTopic.id });
            }
          }}
          onClose={() => setStudyTarget(null)}
          onUpdateStatus={(status) =>
            updateTopicStatus(activeStudy.subject.id, activeStudy.topic.id, status)
          }
          onUpdateNote={(notes, url, label) =>
            updateTopicNote(activeStudy.subject.id, activeStudy.topic.id, notes, url, label)
          }
          onAddToToday={() => addTopicToToday(activeStudy.subject, activeStudy.topic)}
        />
      )}

      {settingsOpen && (
        <SettingsModal
          state={state}
          onClose={() => setSettingsOpen(false)}
          onUpdateSettings={(targetDate, dailyGoal) =>
            setState((prev) => ({ ...prev, targetDate, dailyGoal }))
          }
          onImportState={(nextState) => setState(nextState)}
          onResetState={() => setState(createInitialState())}
        />
      )}
    </div>
  );
}

export default App;
