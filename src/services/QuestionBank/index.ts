import { v4 as uuid } from 'uuid';

const LS_PREFIX = 'qb_';
const KEYS = {
  subjects: `${LS_PREFIX}subjects`,
  knowledge: `${LS_PREFIX}knowledge`,
  questions: `${LS_PREFIX}questions`,
  structures: `${LS_PREFIX}structures`,
  exams: `${LS_PREFIX}exams`,
};

// ==================== Storage Helpers ====================
const read = (key: string) => {
  const raw = localStorage.getItem(key);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
};

const write = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// ==================== SUBJECTS (Môn học) ====================
export const listSubjects = (): QuestionBank.Subject[] => read(KEYS.subjects);

export const getSubject = (id: string): QuestionBank.Subject | undefined =>
  listSubjects().find((x) => x.id === id);

export const saveSubject = (s: Omit<QuestionBank.Subject, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }) => {
  const all = listSubjects();
  const id = s.id || uuid();
  const now = new Date().toISOString();
  const existing = all.find((x) => x.id === id);
  const rec: QuestionBank.Subject = {
    ...s,
    id,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  } as any;
  const idx = all.findIndex((x) => x.id === id);
  if (idx === -1) all.push(rec);
  else all[idx] = rec;
  write(KEYS.subjects, all);
  return rec;
};

export const deleteSubject = (id: string) => {
  const all = listSubjects().filter((x) => x.id !== id);
  write(KEYS.subjects, all);
};

export const searchSubjects = (keyword: string): QuestionBank.Subject[] => {
  const q = keyword.toLowerCase();
  return listSubjects().filter((s) => s.code.toLowerCase().includes(q) || s.name.toLowerCase().includes(q));
};

// ==================== KNOWLEDGE BLOCKS (Khối kiến thức) ====================
export const listKnowledgeBlocks = (): QuestionBank.KnowledgeBlock[] => read(KEYS.knowledge);

export const getKnowledgeBlock = (id: string): QuestionBank.KnowledgeBlock | undefined =>
  listKnowledgeBlocks().find((x) => x.id === id);

export const saveKnowledgeBlock = (
  k: Omit<QuestionBank.KnowledgeBlock, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
) => {
  const all = listKnowledgeBlocks();
  const id = k.id || uuid();
  const now = new Date().toISOString();
  const existing = all.find((x) => x.id === id);
  const rec: QuestionBank.KnowledgeBlock = {
    ...k,
    id,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  } as any;
  const idx = all.findIndex((x) => x.id === id);
  if (idx === -1) all.push(rec);
  else all[idx] = rec;
  write(KEYS.knowledge, all);
  return rec;
};

export const deleteKnowledgeBlock = (id: string) => {
  const all = listKnowledgeBlocks().filter((x) => x.id !== id);
  write(KEYS.knowledge, all);
};

export const searchKnowledgeBlocks = (keyword: string): QuestionBank.KnowledgeBlock[] => {
  const q = keyword.toLowerCase();
  return listKnowledgeBlocks().filter(
    (k) => k.code.toLowerCase().includes(q) || k.name.toLowerCase().includes(q)
  );
};

// ==================== QUESTIONS (Câu hỏi) ====================
export const listQuestions = (): QuestionBank.Question[] => read(KEYS.questions);

export const getQuestion = (id: string): QuestionBank.Question | undefined =>
  listQuestions().find((x) => x.id === id);

export const saveQuestion = (
  q: Omit<QuestionBank.Question, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
) => {
  const all = listQuestions();
  const id = q.id || uuid();
  const now = new Date().toISOString();
  const existing = all.find((x) => x.id === id);
  const rec: QuestionBank.Question = {
    ...q,
    id,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  } as any;
  const idx = all.findIndex((x) => x.id === id);
  if (idx === -1) all.push(rec);
  else all[idx] = rec;
  write(KEYS.questions, all);
  return rec;
};

export const deleteQuestion = (id: string) => {
  const all = listQuestions().filter((x) => x.id !== id);
  write(KEYS.questions, all);
};

// Search helper
export const searchQuestions = (opts: QuestionBank.SearchOptions): QuestionBank.Question[] => {
  let q = listQuestions();
  if (opts.subjectId) q = q.filter((x) => x.subjectId === opts.subjectId);
  if (opts.knowledgeBlockId) q = q.filter((x) => x.knowledgeBlockId === opts.knowledgeBlockId);
  if (opts.difficulty) q = q.filter((x) => x.difficulty === opts.difficulty);
  if (opts.code) {
    const keyword = opts.code.toLowerCase();
    q = q.filter((x) => x.code.toLowerCase().includes(keyword));
  }
  if (opts.tags && opts.tags.length > 0) {
    q = q.filter((x) => x.tags && opts.tags!.some((t) => x.tags!.includes(t)));
  }
  return q;
};

export const getQuestionsBySubjectAndDifficulty = (
  subjectId: string,
  difficulty: QuestionBank.Difficulty,
  knowledgeBlockId?: string
): QuestionBank.Question[] => {
  let q = listQuestions().filter((x) => x.subjectId === subjectId && x.difficulty === difficulty);
  if (knowledgeBlockId) q = q.filter((x) => x.knowledgeBlockId === knowledgeBlockId);
  return q;
};

export const getQuestionStats = (subjectId: string): QuestionBank.QuestionStats => {
  const qs = listQuestions().filter((q) => q.subjectId === subjectId);
  const byDifficulty: Record<QuestionBank.Difficulty, number> = {
    easy: 0,
    medium: 0,
    hard: 0,
    'very-hard': 0,
  };
  const byKnowledgeBlock: Record<string, number> = {};

  qs.forEach((q) => {
    byDifficulty[q.difficulty]++;
    byKnowledgeBlock[q.knowledgeBlockId] = (byKnowledgeBlock[q.knowledgeBlockId] || 0) + 1;
  });

  return { totalQuestions: qs.length, byDifficulty, byKnowledgeBlock };
};

// ==================== EXAM STRUCTURES (Cấu trúc đề thi) ====================
export const listStructures = (): QuestionBank.ExamStructure[] => read(KEYS.structures);

export const getStructure = (id: string): QuestionBank.ExamStructure | undefined =>
  listStructures().find((x) => x.id === id);

export const saveStructure = (
  s: Omit<QuestionBank.ExamStructure, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
) => {
  const all = listStructures();
  const id = s.id || uuid();
  const now = new Date().toISOString();
  const existing = all.find((x) => x.id === id);
  const rec: QuestionBank.ExamStructure = {
    ...s,
    id,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  } as any;
  const idx = all.findIndex((x) => x.id === id);
  if (idx === -1) all.push(rec);
  else all[idx] = rec;
  write(KEYS.structures, all);
  return rec;
};

export const deleteStructure = (id: string) => {
  const all = listStructures().filter((x) => x.id !== id);
  write(KEYS.structures, all);
};

// ==================== EXAMS (Đề thi) ====================
export const listExams = (): QuestionBank.Exam[] => read(KEYS.exams);

export const getExam = (id: string): QuestionBank.Exam | undefined =>
  listExams().find((x) => x.id === id);

export const saveExam = (
  e: Omit<QuestionBank.Exam, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
) => {
  const all = listExams();
  const id = e.id || uuid();
  const now = new Date().toISOString();
  const existing = all.find((x) => x.id === id);
  const rec: QuestionBank.Exam = {
    ...e,
    id,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  } as any;
  const idx = all.findIndex((x) => x.id === id);
  if (idx === -1) all.push(rec);
  else all[idx] = rec;
  write(KEYS.exams, all);
  return rec;
};

export const deleteExam = (id: string) => {
  const all = listExams().filter((x) => x.id !== id);
  write(KEYS.exams, all);
};

export const listExamsBySubject = (subjectId: string): QuestionBank.Exam[] =>
  listExams().filter((e) => e.subjectId === subjectId);

export const listExamsByStructure = (structureId: string): QuestionBank.Exam[] =>
  listExams().filter((e) => e.structureId === structureId);

// ==================== EXAM GENERATION ====================
export const generateExamFromStructure = (structureId: string): QuestionBank.Exam => {
  const structure = getStructure(structureId);
  if (!structure) throw new Error('Không tìm thấy cấu trúc đề thi');

  const questions = listQuestions().filter((q) => q.subjectId === structure.subjectId);
  const selected: QuestionBank.Question[] = [];
  const errors: string[] = [];

  for (const item of structure.items) {
    // Filter candidates by difficulty and optionally knowledgeBlock
    let candidates = questions.filter((q) => q.difficulty === item.difficulty);
    if (item.knowledgeBlockId) {
      candidates = candidates.filter((q) => q.knowledgeBlockId === item.knowledgeBlockId);
    }

    // Exclude already selected
    const remaining = candidates.filter((c) => !selected.some((s) => s.id === c.id));

    if (remaining.length < item.count) {
      const diffLabel = getDifficultyLabel(item.difficulty);
      const blockName = item.knowledgeBlockId
        ? `(${getKnowledgeBlock(item.knowledgeBlockId)?.name || 'Unknown'})`
        : '(Tất cả khối)';
      errors.push(
        `Độ khó ${diffLabel} ${blockName}: cần ${item.count} câu, chỉ có ${remaining.length} câu`
      );
    }

    if (errors.length === 0) {
      // Pick random subset
      for (let i = 0; i < item.count && remaining.length > 0; i++) {
        const idx = Math.floor(Math.random() * remaining.length);
        selected.push(remaining.splice(idx, 1)[0]);
      }
    }
  }

  if (errors.length > 0) {
    throw new Error('Không đủ câu hỏi:\n' + errors.join('\n'));
  }

  const exam = saveExam({
    code: generateExamCode(),
    structureId: structure.id,
    subjectId: structure.subjectId,
    questions: selected,
  });
  return exam;
};

// ==================== UTILITIES ====================
export const getDifficultyLabel = (difficulty: QuestionBank.Difficulty): QuestionBank.DifficultyLabel => {
  const map: Record<QuestionBank.Difficulty, QuestionBank.DifficultyLabel> = {
    easy: 'Dễ',
    medium: 'Trung bình',
    hard: 'Khó',
    'very-hard': 'Rất khó',
  };
  return map[difficulty];
};

export const generateExamCode = (): string => {
  const now = new Date();
  const timestamp = now.getTime().toString().slice(-8);
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, '0');
  return `ĐỀ-${timestamp}-${random}`;
};

// ==================== EXPORT/IMPORT ====================
export const exportData = () => {
  return {
    subjects: listSubjects(),
    knowledgeBlocks: listKnowledgeBlocks(),
    questions: listQuestions(),
    structures: listStructures(),
    exams: listExams(),
    exportedAt: new Date().toISOString(),
  };
};

export const importData = (data: any) => {
  if (data.subjects) write(KEYS.subjects, data.subjects);
  if (data.knowledgeBlocks) write(KEYS.knowledge, data.knowledgeBlocks);
  if (data.questions) write(KEYS.questions, data.questions);
  if (data.structures) write(KEYS.structures, data.structures);
  if (data.exams) write(KEYS.exams, data.exams);
};

// ==================== RESET/CLEAR ====================
export const clearAllData = () => {
  Object.values(KEYS).forEach((key) => localStorage.removeItem(key));
};

