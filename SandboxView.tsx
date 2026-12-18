import React from 'react';
import { ArrowLeft, ArrowRight, FolderTree, RotateCcw } from 'lucide-react';
import { SANDBOX_INITIAL_NODES } from '../data/lesson4';
import { FSNode } from '../types/curriculum';
import { FileTreeSimulator } from './FileTreeSimulator';
import { RobotMascot } from './RobotMascot';

interface SandboxViewProps {
  nodes: FSNode[];
  onChangeNodes: (nextNodes: FSNode[]) => void;
  onResetSandbox: () => void;
  onStartChallenges: () => void;
  onBackHome?: () => void;
}

export const SandboxView: React.FC<SandboxViewProps> = ({
  nodes,
  onChangeNodes,
  onResetSandbox,
  onStartChallenges,
  onBackHome,
}) => {
  function handleLoadCleanDrive() {
    onChangeNodes([
      {
        id: 'd-drive',
        name: 'Ổ đĩa D:',
        type: 'drive',
        parentId: null,
        locked: true,
        moveLocked: true,
      },
    ]);
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <RobotMascot mood="happy" size="sm" />
          <div>
            <div className="text-xs font-semibold text-violet-700">
              Không gian tự do · Không giới hạn thao tác
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-0.5">
              Phòng thực hành ảo — Cây thư mục
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Em hãy tự do thử tạo thư mục, tạo tệp giả lập, kéo thả, đổi tên và tìm kiếm tệp tin trước khi bước vào 3 nhiệm vụ tính kết quả.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {onBackHome && (
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-bold hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft size={16} />
              <span>Quay về trang chủ</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleLoadCleanDrive}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
          >
            <FolderTree size={16} />
            <span>Làm trống Ổ đĩa D:</span>
          </button>

          <button
            type="button"
            onClick={onResetSandbox}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw size={15} />
            <span>Khôi phục mẫu ban đầu</span>
          </button>

          <button
            type="button"
            onClick={onStartChallenges}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 cursor-pointer"
          >
            <span>Vào 3 nhiệm vụ Bài 4</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Bảng gợi ý các thao tác luyện tập nhanh */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
        <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 text-blue-950">
          <strong>1. Tạo & Đổi tên:</strong> Chọn một thư mục rồi bấm <em>+ Tạo thư mục</em> hoặc chọn mục bất kỳ để bấm <em>Đổi tên</em>.
        </div>
        <div className="bg-violet-50 border border-violet-200 rounded-xl px-4 py-3 text-violet-950">
          <strong>2. Kéo thả tệp:</strong> Giữ chuột kéo tệp tin ở khung giữa và thả vào thư mục ở cây bên trái.
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-amber-950">
          <strong>3. Tìm tệp nhanh:</strong> Gõ tên như <em>"Tranh"</em> hay <em>".docx"</em> vào ô tìm kiếm để nhảy tới vị trí tệp.
        </div>
      </div>

      <FileTreeSimulator
        nodes={nodes.length > 0 ? nodes : SANDBOX_INITIAL_NODES}
        initialFolderId="d-drive"
        onChangeNodes={onChangeNodes}
      />
    </div>
  );
};
