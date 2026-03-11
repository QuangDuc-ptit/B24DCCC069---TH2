declare module QuestionBank {
  export type Difficulty = 'easy' | 'medium' | 'hard' | 'very-hard';
  export type DifficultyLabel = 'Dễ' | 'Trung bình' | 'Khó' | 'Rất khó';

  // Danh mục khối kiến thức (Knowledge blocks)
  export interface KnowledgeBlock {
    id: string;
    code: string; // Mã khối
    name: string; // Tên khối
    description?: string; // Mô tả
    createdAt: string;
    updatedAt: string;
  }

  // Danh mục môn học (Subjects)
  export interface Subject {
    id: string;
    code: string; // Mã môn
    name: string; // Tên môn
    credits: number; // Số tín chỉ
    description?: string;
    createdAt: string;
    updatedAt: string;
  }

  // Câu hỏi tự luận (Questions)
  export interface Question {
    id: string;
    code: string; // Mã câu hỏi
    subjectId: string; // Mã môn học
    knowledgeBlockId: string; // Mã khối kiến thức
    content: string; // Nội dung câu hỏi
    difficulty: Difficulty; // Mức độ khó (easy, medium, hard, very-hard)
    description?: string; // Mô tả thêm
    tags?: string[]; // Tags cho tìm kiếm
    createdAt: string;
    updatedAt: string;
  }

  // Item trong cấu trúc đề (Structure item)
  export interface ExamStructureItem {
    difficulty: Difficulty;
    knowledgeBlockId?: string; // optional - nếu không chỉ định thì lấy từ tất cả block
    count: number; // Số lượng câu
  }

  // Cấu trúc đề thi (Exam structure template)
  export interface ExamStructure {
    id: string;
    code: string; // Mã cấu trúc
    name: string; // Tên cấu trúc (VD: "Cấu trúc kỳ thi đợt 1")
    subjectId: string;
    description?: string;
    items: ExamStructureItem[]; // Danh sách yêu cầu
    createdAt: string;
    updatedAt: string;
  }

  // Đề thi (Exam - thực tế)
  export interface Exam {
    id: string;
    code: string; // Mã đề thi
    structureId: string; // ID cấu trúc được dùng
    subjectId: string;
    questions: Question[]; // Danh sách câu hỏi
    totalPoints?: number; // Tổng điểm
    description?: string;
    createdAt: string;
    updatedAt: string;
  }

  // Search options
  export interface SearchOptions {
    subjectId?: string;
    knowledgeBlockId?: string;
    difficulty?: Difficulty;
    code?: string;
    tags?: string[];
  }

  // Statistics
  export interface QuestionStats {
    totalQuestions: number;
    byDifficulty: Record<Difficulty, number>;
    byKnowledgeBlock: Record<string, number>;
  }
}
