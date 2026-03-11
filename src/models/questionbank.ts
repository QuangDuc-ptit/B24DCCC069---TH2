import { useState } from 'react';
import * as svc from '@/services/QuestionBank';

export default () => {
  const [subjects, setSubjects] = useState<QuestionBank.Subject[]>([]);
  const [knowledge, setKnowledge] = useState<QuestionBank.KnowledgeBlock[]>([]);
  const [questions, setQuestions] = useState<QuestionBank.Question[]>([]);
  const [structures, setStructures] = useState<QuestionBank.ExamStructure[]>([]);
  const [exams, setExams] = useState<QuestionBank.Exam[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadAll = () => {
    try {
      setLoading(true);
      setError(null);
      setSubjects(svc.listSubjects());
      setKnowledge(svc.listKnowledgeBlocks());
      setQuestions(svc.listQuestions());
      setStructures(svc.listStructures());
      setExams(svc.listExams());
    } catch (e: any) {
      setError(e?.message || 'Error loading data');
    } finally {
      setLoading(false);
    }
  };

  // ============= SUBJECTS =============
  const addOrUpdateSubject = (s: any) => {
    try {
      setError(null);
      const rec = svc.saveSubject(s);
      loadAll();
      return rec;
    } catch (e: any) {
      setError(e?.message);
      throw e;
    }
  };

  const removeSubject = (id: string) => {
    try {
      setError(null);
      svc.deleteSubject(id);
      loadAll();
    } catch (e: any) {
      setError(e?.message);
      throw e;
    }
  };

  const getSubjectDetail = (id: string) => svc.getSubject(id);
  const searchSubjectsByKeyword = (keyword: string) => svc.searchSubjects(keyword);

  // ============= KNOWLEDGE BLOCKS =============
  const addOrUpdateKnowledge = (k: any) => {
    try {
      setError(null);
      const rec = svc.saveKnowledgeBlock(k);
      loadAll();
      return rec;
    } catch (e: any) {
      setError(e?.message);
      throw e;
    }
  };

  const removeKnowledge = (id: string) => {
    try {
      setError(null);
      svc.deleteKnowledgeBlock(id);
      loadAll();
    } catch (e: any) {
      setError(e?.message);
      throw e;
    }
  };

  const getKnowledgeDetail = (id: string) => svc.getKnowledgeBlock(id);
  const searchKnowledgesByKeyword = (keyword: string) => svc.searchKnowledgeBlocks(keyword);

  // ============= QUESTIONS =============
  const addOrUpdateQuestion = (q: any) => {
    try {
      setError(null);
      const rec = svc.saveQuestion(q);
      loadAll();
      return rec;
    } catch (e: any) {
      setError(e?.message);
      throw e;
    }
  };

  const removeQuestion = (id: string) => {
    try {
      setError(null);
      svc.deleteQuestion(id);
      loadAll();
    } catch (e: any) {
      setError(e?.message);
      throw e;
    }
  };

  const searchQuestions = (opts: any) => svc.searchQuestions(opts);
  const getQuestionDetail = (id: string) => svc.getQuestion(id);
  const getQuestionStats = (subjectId: string) => svc.getQuestionStats(subjectId);
  const getQuestionsBySubjectAndDifficulty = (subjectId: string, difficulty: QuestionBank.Difficulty, kbId?: string) =>
    svc.getQuestionsBySubjectAndDifficulty(subjectId, difficulty, kbId);

  // ============= STRUCTURES =============
  const addOrUpdateStructure = (s: any) => {
    try {
      setError(null);
      const rec = svc.saveStructure(s);
      loadAll();
      return rec;
    } catch (e: any) {
      setError(e?.message);
      throw e;
    }
  };

  const removeStructure = (id: string) => {
    try {
      setError(null);
      svc.deleteStructure(id);
      loadAll();
    } catch (e: any) {
      setError(e?.message);
      throw e;
    }
  };

  const getStructureDetail = (id: string) => svc.getStructure(id);

  // ============= EXAMS =============
  const createExam = (structureId: string) => {
    try {
      setError(null);
      const exam = svc.generateExamFromStructure(structureId);
      loadAll();
      return exam;
    } catch (e: any) {
      setError(e?.message);
      throw e;
    }
  };

  const getExamDetail = (id: string) => svc.getExam(id);
  const removeExam = (id: string) => {
    try {
      setError(null);
      svc.deleteExam(id);
      loadAll();
    } catch (e: any) {
      setError(e?.message);
      throw e;
    }
  };

  const getExamsBySubject = (subjectId: string) => svc.listExamsBySubject(subjectId);
  const getExamsByStructure = (structureId: string) => svc.listExamsByStructure(structureId);

  // ============= UTILITIES =============
  const getDifficultyLabel = (difficulty: QuestionBank.Difficulty) => svc.getDifficultyLabel(difficulty);
  const exportData = () => svc.exportData();
  const importData = (data: any) => {
    svc.importData(data);
    loadAll();
  };
  const clearAllData = () => {
    if (window.confirm('Bạn chắc chắn muốn xóa tất cả dữ liệu?')) {
      svc.clearAllData();
      loadAll();
    }
  };

  return {
    // State
    subjects,
    knowledge,
    questions,
    structures,
    exams,
    loading,
    error,

    // Load
    loadAll,

    // Subjects
    addOrUpdateSubject,
    removeSubject,
    getSubjectDetail,
    searchSubjectsByKeyword,

    // Knowledge
    addOrUpdateKnowledge,
    removeKnowledge,
    getKnowledgeDetail,
    searchKnowledgesByKeyword,

    // Questions
    addOrUpdateQuestion,
    removeQuestion,
    searchQuestions,
    getQuestionDetail,
    getQuestionStats,
    getQuestionsBySubjectAndDifficulty,

    // Structures
    addOrUpdateStructure,
    removeStructure,
    getStructureDetail,

    // Exams
    createExam,
    getExamDetail,
    removeExam,
    getExamsBySubject,
    getExamsByStructure,

    // Utilities
    getDifficultyLabel,
    exportData,
    importData,
    clearAllData,
  };
};
