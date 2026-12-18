import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Folder,
  FolderOpen,
  HardDrive,
  FileText,
  FileImage,
  Lock,
} from 'lucide-react';
import { CURRICULUM_LESSONS, LESSON_4 } from '../data/lesson4';
import { RobotMascot } from './RobotMascot';

interface ExploreLessonsViewProps {
  onStartChallenges: () => void;
  onOpenSandbox: () => void;
}

interface ConceptNode {
  id: string;
  label: string;
  role: string;
  path: string;
  explanation: string;
}

const CONCEPT_NODES: ConceptNode[] = [
  {
    id: 'drive',
    label: 'Ổ đĩa D:',
    role: 'Thư mục gốc (Ổ đĩa)',
    path: 'Ổ đĩa D:',
    explanation:
      'Đây là nơi bắt đầu của cây thư mục, chứa tất cả các thư mục và tệp tin bên trong.',
  },
  {
    id: 'hoctap',
    label: 'Học tập',
    role: 'Thư mục mẹ của Toán và Tin học',
    path: 'Ổ đĩa D: > Học tập',
    explanation:
      'Thư mục "Học tập" nằm trong Ổ đĩa D: và là thư mục mẹ chứa các thư mục môn học bên trong.',
  },
  {
    id: 'tinhoc',
    label: 'Tin học',
    role: 'Thư mục con của Học tập',
    path: 'Ổ đĩa D: > Học tập > Tin học',
    explanation:
      'Thư mục "Tin học" nằm bên trong "Học tập", giúp lưu riêng bài tập môn Tin học cho gọn gàng.',
  },
  {
    id: 'baitap',
    label: 'Bài tập 1.docx',
    role: 'Tệp văn bản',
    path: 'Ổ đĩa D: > Học tập > Tin học > Bài tập 1.docx',
    explanation:
      'Tệp tin nằm ở cuối nhánh cây thư mục. Đuôi ".docx" cho biết đây là tệp văn bản.',
  },
  {
    id: 'anh',
    label: 'Ảnh lớp học.png',
    role: 'Tệp hình ảnh',
    path: 'Ổ đĩa D: > Ảnh lớp học.png',
    explanation:
      'Tệp này đang nằm trực tiếp ngoài Ổ đĩa D:. Ta có thể kéo thả vào một thư mục phù hợp để dễ tìm hơn.',
  },
];

export const ExploreLessonsView: React.FC<ExploreLessonsViewProps> = ({
  onStartChallenges,
  onOpenSandbox,
}) => {
  const [selectedConceptId, setSelectedConceptId] = useState<string>('hoctap');

  const activeConcept =
    CONCEPT_NODES.find((c) => c.id === selectedConceptId) || CONCEPT_NODES[1];

  return (
    <div className="space-y-8">
      {/* Khối kiến thức trọng tâm Bài 4 */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <div className="text-xs font-semibold text-blue-700">
              {LESSON_4.textbook} · {LESSON_4.topic}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              {LESSON_4.numberLabel}: {LESSON_4.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-3xl">
              {LESSON_4.summary}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenSandbox}
              className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Mở Phòng thực hành ảo
            </button>
            <button
              type="button"
              onClick={onStartChallenges}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
            >
              <span>Làm 3 nhiệm vụ Bài 4</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Sơ đồ cây thư mục tương tác */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">
                Nhấp vào từng mục để khám phá cấu trúc cây thư mục
              </h2>
              <span className="text-xs text-slate-500">Sơ đồ tương tác</span>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
              <button
                type="button"
                onClick={() => setSelectedConceptId('drive')}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-sm font-semibold transition-colors cursor-pointer ${
                  selectedConceptId === 'drive'
                    ? 'bg-blue-600 text-white'
                    : 'hover:bg-blue-50 text-slate-800'
                }`}
              >
                <HardDrive
                  size={18}
                  className={
                    selectedConceptId === 'drive'
                      ? 'text-amber-300'
                      : 'text-blue-600'
                  }
                />
                <span>Ổ đĩa D:</span>
              </button>

              <div className="pl-6 border-l-2 border-blue-200 ml-4 space-y-2">
                <button
                  type="button"
                  onClick={() => setSelectedConceptId('hoctap')}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-sm font-semibold transition-colors cursor-pointer ${
                    selectedConceptId === 'hoctap'
                      ? 'bg-blue-600 text-white'
                      : 'hover:bg-blue-50 text-slate-800'
                  }`}
                >
                  <FolderOpen
                    size={18}
                    className={
                      selectedConceptId === 'hoctap'
                        ? 'text-amber-300'
                        : 'text-amber-500'
                    }
                  />
                  <span>Học tập</span>
                </button>

                <div className="pl-6 border-l-2 border-violet-200 ml-4 space-y-2">
                  <button
                    type="button"
                    onClick={() => setSelectedConceptId('tinhoc')}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-sm font-semibold transition-colors cursor-pointer ${
                      selectedConceptId === 'tinhoc'
                        ? 'bg-blue-600 text-white'
                        : 'hover:bg-blue-50 text-slate-800'
                    }`}
                  >
                    <Folder
                      size={18}
                      className={
                        selectedConceptId === 'tinhoc'
                          ? 'text-amber-300'
                          : 'text-amber-500'
                      }
                    />
                    <span>Tin học</span>
                  </button>

                  <div className="pl-6 border-l-2 border-amber-200 ml-4">
                    <button
                      type="button"
                      onClick={() => setSelectedConceptId('baitap')}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-sm font-semibold transition-colors cursor-pointer ${
                        selectedConceptId === 'baitap'
                          ? 'bg-blue-600 text-white'
                          : 'hover:bg-blue-50 text-slate-800'
                      }`}
                    >
                      <FileText
                        size={17}
                        className={
                          selectedConceptId === 'baitap'
                            ? 'text-amber-300'
                            : 'text-blue-600'
                        }
                      />
                      <span>Bài tập 1.docx</span>
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedConceptId('anh')}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-sm font-semibold transition-colors cursor-pointer ${
                    selectedConceptId === 'anh'
                      ? 'bg-blue-600 text-white'
                      : 'hover:bg-blue-50 text-slate-800'
                  }`}
                >
                  <FileImage
                    size={17}
                    className={
                      selectedConceptId === 'anh'
                        ? 'text-amber-300'
                        : 'text-violet-600'
                    }
                  />
                  <span>Ảnh lớp học.png</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-violet-50 border border-violet-200 rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <RobotMascot mood="guide" size="sm" />
                <div>
                  <div className="text-xs font-semibold text-violet-700">
                    Giải thích từ Robot Bít Bốp
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {activeConcept.label}
                  </h3>
                </div>
              </div>

              <div className="bg-white border border-violet-200 rounded-xl p-4 space-y-2.5">
                <div>
                  <div className="text-xs text-slate-500">Vai trò trong cây thư mục</div>
                  <div className="text-sm font-bold text-blue-700">
                    {activeConcept.role}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Đường dẫn</div>
                  <div className="text-xs font-mono bg-slate-100 px-2.5 py-1.5 rounded-lg text-slate-800 mt-1">
                    {activeConcept.path}
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed pt-1">
                  {activeConcept.explanation}
                </p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-950 leading-relaxed">
              <strong>Ghi nhớ nhanh:</strong> Cây thư mục giống như chiếc tủ nhiều ngăn. Đặt tên thư mục rõ ràng và xếp tệp theo môn học giúp em tìm bài trong vài giây!
            </div>
          </div>
        </div>
      </section>

      {/* Lộ trình các bài học Tin học 5 (Kiến trúc mở rộng) */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Lộ trình bài học Tin học 5 — Kết nối tri thức với cuộc sống
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Phiên bản hiện tại hoàn thiện đầy đủ bài mẫu Bài 4 – Cây thư mục. Các bài học khác được thiết kế theo cùng cấu trúc để sẵn sàng mở rộng.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CURRICULUM_LESSONS.map((lesson) => {
            const isReady = lesson.status === 'ready';
            return (
              <div
                key={lesson.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 ${
                  isReady
                    ? 'bg-white border-blue-300 shadow-xs'
                    : 'bg-slate-50/80 border-slate-200'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className={isReady ? 'text-blue-700' : 'text-slate-500'}>
                      {lesson.numberLabel}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 ${
                        isReady ? 'text-emerald-700' : 'text-slate-500'
                      }`}
                    >
                      {isReady ? (
                        <>
                          <CheckCircle2 size={14} />
                          <span>Đã sẵn sàng</span>
                        </>
                      ) : (
                        <>
                          <Lock size={13} />
                          <span>Sắp mở rộng</span>
                        </>
                      )}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {lesson.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {lesson.summary}
                  </p>
                </div>

                {isReady ? (
                  <button
                    type="button"
                    onClick={onStartChallenges}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
                  >
                    <BookOpen size={15} />
                    <span>Vào thực hành ngay</span>
                  </button>
                ) : (
                  <div className="text-xs text-slate-500 pt-1 border-t border-slate-200/80">
                    {lesson.topic}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
