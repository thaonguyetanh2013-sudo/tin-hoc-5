import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  FileAudio,
  FileImage,
  FileSpreadsheet,
  FileText,
  Folder,
  FolderInput,
  FolderOpen,
  FolderPlus,
  HardDrive,
  Lock,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { FileKind, FSNode } from '../types/curriculum';

export interface SimulatorActionEvent {
  kind:
    | 'create-folder'
    | 'create-file'
    | 'rename'
    | 'move'
    | 'delete'
    | 'search-jump'
    | 'error';
  valid: boolean;
  message: string;
}

interface FileTreeSimulatorProps {
  nodes: FSNode[];
  onChangeNodes: (nextNodes: FSNode[]) => void;
  initialFolderId?: string;
  readOnly?: boolean;
  onActionLog?: (message: string) => void;
  onActionEvent?: (event: SimulatorActionEvent) => void;
}

type ActiveModal =
  | null
  | { type: 'create-folder' }
  | { type: 'create-file' }
  | { type: 'rename'; targetId: string }
  | { type: 'move'; targetId: string };

const FILE_KIND_OPTIONS: { kind: FileKind; label: string; ext: string }[] = [
  { kind: 'docx', label: 'Văn bản', ext: '.docx' },
  { kind: 'pptx', label: 'Trình chiếu', ext: '.pptx' },
  { kind: 'png', label: 'Hình ảnh', ext: '.png' },
  { kind: 'mp3', label: 'Âm thanh', ext: '.mp3' },
];

function getNodePath(nodes: FSNode[], nodeId: string | null): FSNode[] {
  if (!nodeId) return [];
  const path: FSNode[] = [];
  let current = nodes.find((n) => n.id === nodeId);
  let guard = 0;
  while (current && guard < 25) {
    path.unshift(current);
    current = current.parentId
      ? nodes.find((n) => n.id === current!.parentId)
      : undefined;
    guard += 1;
  }
  return path;
}

function isDescendant(
  nodes: FSNode[],
  potentialAncestorId: string,
  nodeId: string
): boolean {
  let current = nodes.find((n) => n.id === nodeId);
  let guard = 0;
  while (current && guard < 25) {
    if (current.id === potentialAncestorId) return true;
    current = current.parentId
      ? nodes.find((n) => n.id === current!.parentId)
      : undefined;
    guard += 1;
  }
  return false;
}

function collectDescendantIds(nodes: FSNode[], rootId: string): Set<string> {
  const result = new Set<string>([rootId]);
  let added = true;
  while (added) {
    added = false;
    for (const node of nodes) {
      if (node.parentId && result.has(node.parentId) && !result.has(node.id)) {
        result.add(node.id);
        added = true;
      }
    }
  }
  return result;
}

function sanitizeBaseName(raw: string): string {
  return raw.trim().replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, ' ');
}

function getFileIcon(kind?: FileKind, size = 18) {
  switch (kind) {
    case 'docx':
      return <FileText size={size} className="text-blue-600 shrink-0" />;
    case 'pptx':
      return <FileSpreadsheet size={size} className="text-amber-600 shrink-0" />;
    case 'png':
      return <FileImage size={size} className="text-violet-600 shrink-0" />;
    case 'mp3':
      return <FileAudio size={size} className="text-emerald-600 shrink-0" />;
    default:
      return <FileText size={size} className="text-slate-600 shrink-0" />;
  }
}

function getFileTypeLabel(kind?: FileKind): string {
  switch (kind) {
    case 'docx':
      return 'Tệp văn bản';
    case 'pptx':
      return 'Tệp trình chiếu';
    case 'png':
      return 'Tệp hình ảnh';
    case 'mp3':
      return 'Tệp âm thanh';
    default:
      return 'Tệp tin';
  }
}

export const FileTreeSimulator: React.FC<FileTreeSimulatorProps> = ({
  nodes,
  onChangeNodes,
  initialFolderId = 'd-drive',
  readOnly = false,
  onActionLog,
  onActionEvent,
}) => {
  const [currentFolderId, setCurrentFolderId] = useState<string>(initialFolderId);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(nodes.filter((n) => n.type !== 'file').map((n) => n.id))
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [draggedNodeId, setDraggedNodeId] = useState<string | null>(null);
  const [dropTargetId, setDropTargetId] = useState<string | null>(null);
  const [feedbackNotice, setFeedbackNotice] = useState<{
    type: 'info' | 'error';
    text: string;
  } | null>(null);

  const [modal, setModal] = useState<ActiveModal>(null);
  const [inputName, setInputName] = useState('');
  const [selectedFileKind, setSelectedFileKind] = useState<FileKind>('docx');
  const [moveDestId, setMoveDestId] = useState<string>('d-drive');

  // Ensure currentFolderId remains valid when switching tasks or resetting
  useEffect(() => {
    const exists = nodes.some(
      (n) => n.id === currentFolderId && n.type !== 'file'
    );
    if (!exists) {
      const fallbackDrive =
        nodes.find((n) => n.id === initialFolderId) ||
        nodes.find((n) => n.type !== 'file');
      if (fallbackDrive) {
        setCurrentFolderId(fallbackDrive.id);
      }
    }
    setExpandedIds((prev) => {
      const next = new Set(prev);
      nodes.forEach((n) => {
        if (n.type === 'drive') next.add(n.id);
      });
      return next;
    });
  }, [nodes, currentFolderId, initialFolderId]);

  const currentFolder = useMemo(
    () => nodes.find((n) => n.id === currentFolderId) || nodes[0],
    [nodes, currentFolderId]
  );

  const breadcrumbPath = useMemo(
    () => getNodePath(nodes, currentFolder?.id || null),
    [nodes, currentFolder]
  );

  const currentChildren = useMemo(() => {
    if (!currentFolder) return [];
    return nodes
      .filter((n) => n.parentId === currentFolder.id)
      .sort((a, b) => {
        if (a.type !== b.type) {
          return a.type === 'folder' ? -1 : 1;
        }
        return a.name.localeCompare(b.name, 'vi');
      });
  }, [nodes, currentFolder]);

  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedNodeId) || null,
    [nodes, selectedNodeId]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return nodes
      .filter((n) => n.type !== 'drive' && n.name.toLowerCase().includes(q))
      .map((n) => ({
        node: n,
        pathText: getNodePath(nodes, n.parentId)
          .map((p) => p.name)
          .join(' > '),
      }));
  }, [nodes, searchQuery]);

  const allFoldersForMove = useMemo(() => {
    if (!modal || modal.type !== 'move') return [];
    const movingNode = nodes.find((n) => n.id === modal.targetId);
    if (!movingNode) return [];
    return nodes.filter((n) => {
      if (n.type === 'file') return false;
      if (n.id === movingNode.id) return false;
      if (
        movingNode.type === 'folder' &&
        isDescendant(nodes, movingNode.id, n.id)
      ) {
        return false;
      }
      return true;
    });
  }, [modal, nodes]);

  function notify(
    type: 'info' | 'error',
    text: string,
    kind: SimulatorActionEvent['kind'] = 'error'
  ) {
    setFeedbackNotice({ type, text });
    if (type === 'info' && onActionLog) {
      onActionLog(text);
    }
    if (onActionEvent) {
      onActionEvent({
        kind: type === 'error' ? 'error' : kind,
        valid: type === 'info',
        message: text,
      });
    }
  }

  function toggleExpand(folderId: string) {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(folderId)) {
        next.delete(folderId);
      } else {
        next.add(folderId);
      }
      return next;
    });
  }

  function openFolder(folderId: string) {
    setCurrentFolderId(folderId);
    setSelectedNodeId(null);
    setExpandedIds((prev) => new Set(prev).add(folderId));
  }

  function handleJumpToSearchResult(target: FSNode) {
    const ancestors = getNodePath(nodes, target.parentId);
    setExpandedIds((prev) => {
      const next = new Set(prev);
      ancestors.forEach((a) => next.add(a.id));
      if (target.type === 'folder') next.add(target.id);
      return next;
    });

    if (target.type === 'folder') {
      setCurrentFolderId(target.id);
      setSelectedNodeId(target.id);
    } else if (target.parentId) {
      setCurrentFolderId(target.parentId);
      setSelectedNodeId(target.id);
    }
    notify('info', `Đã mở vị trí của "${target.name}".`, 'search-jump');
  }

  function moveNodeToFolder(sourceId: string, destinationFolderId: string) {
    if (readOnly) return;
    const source = nodes.find((n) => n.id === sourceId);
    const dest = nodes.find((n) => n.id === destinationFolderId);
    if (!source || !dest || dest.type === 'file') return;

    if (source.moveLocked) {
      notify(
        'error',
        `"${source.name}" là mục hệ thống cố định nên không cần di chuyển.`
      );
      return;
    }

    if (source.parentId === dest.id) {
      return;
    }

    if (source.id === dest.id || isDescendant(nodes, source.id, dest.id)) {
      notify(
        'error',
        'Không thể chuyển một thư mục vào bên trong chính nó.'
      );
      return;
    }

    const duplicate = nodes.some(
      (n) =>
        n.parentId === dest.id &&
        n.id !== source.id &&
        n.name.toLowerCase() === source.name.toLowerCase()
    );
    if (duplicate) {
      notify(
        'error',
        `Trong "${dest.name}" đã có một mục tên "${source.name}" rồi.`
      );
      return;
    }

    const updated = nodes.map((n) =>
      n.id === source.id ? { ...n, parentId: dest.id } : n
    );
    onChangeNodes(updated);
    setExpandedIds((prev) => new Set(prev).add(dest.id));
    setSelectedNodeId(source.id);
    notify('info', `Đã chuyển "${source.name}" vào "${dest.name}".`, 'move');
  }

  function openCreateFolderModal() {
    setInputName('');
    setFeedbackNotice(null);
    setModal({ type: 'create-folder' });
  }

  function openCreateFileModal() {
    setInputName('');
    setSelectedFileKind('docx');
    setFeedbackNotice(null);
    setModal({ type: 'create-file' });
  }

  function openRenameModal(node: FSNode) {
    if (node.locked) {
      notify(
        'error',
        `"${node.name}" là mục hệ thống cố định, không được đổi tên.`
      );
      return;
    }
    if (node.type === 'file' && node.fileKind) {
      const suffix = `.${node.fileKind}`;
      const base = node.name.toLowerCase().endsWith(suffix)
        ? node.name.slice(0, -suffix.length)
        : node.name;
      setInputName(base);
      setSelectedFileKind(node.fileKind);
    } else {
      setInputName(node.name);
    }
    setFeedbackNotice(null);
    setModal({ type: 'rename', targetId: node.id });
  }

  function openMoveModal(node: FSNode) {
    if (node.moveLocked) {
      notify(
        'error',
        `"${node.name}" là mục hệ thống cố định, không thể di chuyển.`
      );
      return;
    }
    setMoveDestId(node.parentId || 'd-drive');
    setModal({ type: 'move', targetId: node.id });
  }

  function handleDeleteNode(node: FSNode) {
    if (node.locked) {
      notify(
        'error',
        `"${node.name}" là mục sẵn có của bài học, không thể xóa.`
      );
      return;
    }
    const idsToRemove =
      node.type === 'folder'
        ? collectDescendantIds(nodes, node.id)
        : new Set([node.id]);

    const nextNodes = nodes.filter((n) => !idsToRemove.has(n.id));
    if (idsToRemove.has(currentFolderId)) {
      setCurrentFolderId(node.parentId || 'd-drive');
    }
    if (selectedNodeId && idsToRemove.has(selectedNodeId)) {
      setSelectedNodeId(null);
    }
    onChangeNodes(nextNodes);
    notify('info', `Đã xóa "${node.name}".`, 'delete');
  }

  function handleSubmitModal(e: React.FormEvent) {
    e.preventDefault();
    if (!modal || !currentFolder) return;

    if (modal.type === 'create-folder') {
      const cleanName = sanitizeBaseName(inputName);
      if (!cleanName) {
        notify('error', 'Em hãy nhập tên thư mục trước khi tạo.');
        return;
      }
      const duplicate = nodes.some(
        (n) =>
          n.parentId === currentFolder.id &&
          n.name.toLowerCase() === cleanName.toLowerCase()
      );
      if (duplicate) {
        notify(
          'error',
          `Thư mục "${currentFolder.name}" đã có mục tên "${cleanName}".`
        );
        return;
      }
      const newFolder: FSNode = {
        id: `folder-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: cleanName,
        type: 'folder',
        parentId: currentFolder.id,
      };
      onChangeNodes([...nodes, newFolder]);
      setExpandedIds((prev) => new Set(prev).add(currentFolder.id));
      setSelectedNodeId(newFolder.id);
      setModal(null);
      notify(
        'info',
        `Đã tạo thư mục "${cleanName}" trong "${currentFolder.name}".`,
        'create-folder'
      );
      return;
    }

    if (modal.type === 'create-file') {
      let cleanBase = sanitizeBaseName(inputName);
      if (!cleanBase) {
        notify('error', 'Em hãy nhập tên tệp giả lập.');
        return;
      }
      const ext = `.${selectedFileKind}`;
      if (cleanBase.toLowerCase().endsWith(ext)) {
        cleanBase = cleanBase.slice(0, -ext.length).trim();
      }
      if (!cleanBase) {
        notify('error', 'Tên tệp không được để trống.');
        return;
      }
      const fullName = `${cleanBase}${ext}`;
      const duplicate = nodes.some(
        (n) =>
          n.parentId === currentFolder.id &&
          n.name.toLowerCase() === fullName.toLowerCase()
      );
      if (duplicate) {
        notify(
          'error',
          `Trong "${currentFolder.name}" đã có tệp "${fullName}".`
        );
        return;
      }
      const newFile: FSNode = {
        id: `file-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: fullName,
        type: 'file',
        fileKind: selectedFileKind,
        parentId: currentFolder.id,
      };
      onChangeNodes([...nodes, newFile]);
      setExpandedIds((prev) => new Set(prev).add(currentFolder.id));
      setSelectedNodeId(newFile.id);
      setModal(null);
      notify(
        'info',
        `Đã tạo tệp "${fullName}" trong "${currentFolder.name}".`,
        'create-file'
      );
      return;
    }

    if (modal.type === 'rename') {
      const target = nodes.find((n) => n.id === modal.targetId);
      if (!target) {
        setModal(null);
        return;
      }
      let cleanBase = sanitizeBaseName(inputName);
      if (!cleanBase) {
        notify('error', 'Tên mới không được để trống.');
        return;
      }
      let nextName = cleanBase;
      if (target.type === 'file' && target.fileKind) {
        const ext = `.${target.fileKind}`;
        if (cleanBase.toLowerCase().endsWith(ext)) {
          cleanBase = cleanBase.slice(0, -ext.length).trim();
        }
        nextName = `${cleanBase}${ext}`;
      }
      const duplicate = nodes.some(
        (n) =>
          n.parentId === target.parentId &&
          n.id !== target.id &&
          n.name.toLowerCase() === nextName.toLowerCase()
      );
      if (duplicate) {
        notify('error', `Đã tồn tại mục tên "${nextName}" ở cùng thư mục.`);
        return;
      }
      const nextNodes = nodes.map((n) =>
        n.id === target.id ? { ...n, name: nextName } : n
      );
      onChangeNodes(nextNodes);
      setModal(null);
      notify('info', `Đã đổi tên "${target.name}" thành "${nextName}".`, 'rename');
      return;
    }

    if (modal.type === 'move') {
      moveNodeToFolder(modal.targetId, moveDestId);
      setModal(null);
    }
  }

  function renderTreeBranch(parentId: string | null, depth: number) {
    const branchItems = nodes
      .filter((n) => n.parentId === parentId)
      .sort((a, b) => {
        if (a.type !== b.type) {
          if (a.type === 'drive') return -1;
          if (b.type === 'drive') return 1;
          return a.type === 'folder' ? -1 : 1;
        }
        return a.name.localeCompare(b.name, 'vi');
      });

    return branchItems.map((node) => {
      const isContainer = node.type !== 'file';
      const hasChildren = nodes.some((child) => child.parentId === node.id);
      const isExpanded = expandedIds.has(node.id);
      const isCurrent = currentFolderId === node.id;
      const isSelected = selectedNodeId === node.id;
      const isDropOver = dropTargetId === node.id;

      return (
        <div key={node.id}>
          <div
            draggable={!readOnly && !node.moveLocked}
            onDragStart={(e) => {
              if (readOnly || node.moveLocked) return;
              setDraggedNodeId(node.id);
              e.dataTransfer.setData('text/plain', node.id);
              e.dataTransfer.effectAllowed = 'move';
            }}
            onDragEnd={() => {
              setDraggedNodeId(null);
              setDropTargetId(null);
            }}
            onDragOver={(e) => {
              if (!isContainer || readOnly) return;
              e.preventDefault();
              e.dataTransfer.dropEffect = 'move';
              if (dropTargetId !== node.id) {
                setDropTargetId(node.id);
              }
            }}
            onDragLeave={() => {
              if (dropTargetId === node.id) {
                setDropTargetId(null);
              }
            }}
            onDrop={(e) => {
              if (!isContainer || readOnly) return;
              e.preventDefault();
              const sourceId =
                draggedNodeId || e.dataTransfer.getData('text/plain');
              setDropTargetId(null);
              setDraggedNodeId(null);
              if (sourceId) {
                moveNodeToFolder(sourceId, node.id);
              }
            }}
            onClick={() => {
              if (isContainer) {
                openFolder(node.id);
              } else if (node.parentId) {
                setCurrentFolderId(node.parentId);
                setSelectedNodeId(node.id);
              }
            }}
            style={{ paddingLeft: `${depth * 16 + 8}px` }}
            className={`group flex items-center gap-1.5 py-1.5 pr-2 rounded-lg text-sm cursor-pointer transition-colors select-none ${
              isDropOver
                ? 'bg-blue-100 ring-2 ring-blue-500 text-blue-900 font-semibold'
                : isCurrent
                ? 'bg-blue-600 text-white font-semibold'
                : isSelected
                ? 'bg-violet-100 text-violet-900 font-medium'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            {isContainer ? (
              <button
                type="button"
                aria-label={isExpanded ? 'Thu gọn nhánh' : 'Mở rộng nhánh'}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleExpand(node.id);
                }}
                className={`p-0.5 rounded hover:bg-black/10 ${
                  hasChildren ? 'visible' : 'invisible'
                }`}
              >
                {isExpanded ? (
                  <ChevronDown size={14} />
                ) : (
                  <ChevronRight size={14} />
                )}
              </button>
            ) : (
              <span className="w-4 shrink-0" />
            )}

            {node.type === 'drive' ? (
              <HardDrive
                size={16}
                className={isCurrent ? 'text-amber-300 shrink-0' : 'text-blue-600 shrink-0'}
              />
            ) : node.type === 'folder' ? (
              isCurrent || isExpanded ? (
                <FolderOpen
                  size={16}
                  className={isCurrent ? 'text-amber-300 shrink-0' : 'text-amber-500 shrink-0'}
                />
              ) : (
                <Folder size={16} className="text-amber-500 shrink-0" />
              )
            ) : (
              getFileIcon(node.fileKind, 15)
            )}

            <span className="truncate">{node.name}</span>
          </div>

          {isContainer && isExpanded && renderTreeBranch(node.id, depth + 1)}
        </div>
      );
    });
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
      {/* Thanh công cụ thao tác */}
      <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={readOnly}
            onClick={openCreateFolderModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <FolderPlus size={16} />
            <span>+ Tạo thư mục</span>
          </button>

          <button
            type="button"
            disabled={readOnly}
            onClick={openCreateFileModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
          >
            <Plus size={16} />
            <span>+ Tạo tệp giả lập</span>
          </button>

          <button
            type="button"
            disabled={readOnly || !selectedNode || Boolean(selectedNode.locked)}
            onClick={() => selectedNode && openRenameModal(selectedNode)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-100 disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Pencil size={15} />
            <span>Đổi tên</span>
          </button>

          <button
            type="button"
            disabled={
              readOnly || !selectedNode || Boolean(selectedNode.moveLocked)
            }
            onClick={() => selectedNode && openMoveModal(selectedNode)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-100 disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FolderInput size={15} />
            <span>Di chuyển tới...</span>
          </button>

          <button
            type="button"
            disabled={readOnly || !selectedNode || Boolean(selectedNode.locked)}
            onClick={() => selectedNode && handleDeleteNode(selectedNode)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-rose-700 text-sm font-medium hover:bg-rose-50 disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Trash2 size={15} />
            <span>Xóa</span>
          </button>
        </div>

        {/* Ô Tìm tệp */}
        <div className="relative w-full sm:w-64">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm tệp hoặc thư mục..."
            aria-label="Tìm tệp hoặc thư mục"
            className="w-full pl-9 pr-8 py-2 rounded-xl bg-white border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Xóa từ khóa tìm kiếm"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      {/* Đường dẫn hiện tại (Breadcrumb) */}
      <div className="px-4 py-2.5 bg-blue-50/70 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center flex-wrap gap-1 text-sm">
          <span className="text-slate-500 font-medium mr-1">Đường dẫn:</span>
          {breadcrumbPath.map((item, idx) => (
            <React.Fragment key={item.id}>
              {idx > 0 && (
                <ChevronRight size={14} className="text-slate-400 shrink-0" />
              )}
              <button
                type="button"
                onClick={() => openFolder(item.id)}
                className={`px-2 py-0.5 rounded-md font-mono text-xs transition-colors cursor-pointer ${
                  idx === breadcrumbPath.length - 1
                    ? 'bg-blue-600 text-white font-semibold'
                    : 'text-blue-700 hover:bg-blue-100'
                }`}
              >
                {item.name}
              </button>
            </React.Fragment>
          ))}
        </div>

        <span className="text-xs text-slate-500">
          Mẹo: Kéo thả tệp vào thư mục ở cây bên trái hoặc giữa màn hình
        </span>
      </div>

      {/* Kết quả tìm kiếm (nếu đang gõ từ khóa) */}
      {searchQuery.trim().length > 0 && (
        <div className="bg-violet-50 border-b border-violet-200 px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold text-violet-900">
              Kết quả tìm kiếm cho "{searchQuery.trim()}" ({searchResults.length})
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs text-violet-700 hover:underline cursor-pointer"
            >
              Đóng tìm kiếm
            </button>
          </div>
          {searchResults.length === 0 ? (
            <p className="text-sm text-slate-600">
              Không tìm thấy tệp hay thư mục nào phù hợp. Em thử kiểm tra lại từ khóa nhé!
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {searchResults.map(({ node, pathText }) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleJumpToSearchResult(node)}
                  className="flex items-center gap-2.5 text-left px-3 py-2 rounded-xl bg-white border border-violet-200 hover:border-violet-400 hover:bg-violet-100/50 transition-colors cursor-pointer"
                >
                  {node.type === 'folder' ? (
                    <Folder size={17} className="text-amber-500 shrink-0" />
                  ) : (
                    getFileIcon(node.fileKind, 17)
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-slate-800 truncate">
                      {node.name}
                    </div>
                    <div className="text-xs text-slate-500 truncate font-mono">
                      {pathText || 'Ổ đĩa D:'}
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-blue-600 shrink-0">
                    Mở vị trí
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Thân mô phỏng 2 cột: Cây thư mục (trái) + Nội dung thư mục (phải) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px]">
        {/* Cột trái: Cây thư mục */}
        <aside
          aria-label="Cây thư mục"
          className="lg:col-span-5 xl:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50/50 p-3 overflow-y-auto max-h-[440px]"
        >
          <div className="text-xs font-semibold text-slate-500 px-2 pb-2 mb-1 border-b border-slate-200/80">
            Cấu trúc cây thư mục
          </div>
          <div className="space-y-0.5">{renderTreeBranch(null, 0)}</div>
        </aside>

        {/* Cột phải: Nội dung bên trong thư mục đang chọn */}
        <section
          aria-label="Nội dung thư mục đang mở"
          className="lg:col-span-7 xl:col-span-8 p-4 flex flex-col justify-between bg-white"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <FolderOpen size={18} className="text-amber-500" />
                <h3 className="text-base font-bold text-slate-900">
                  Bên trong "{currentFolder?.name}"
                </h3>
              </div>
              <span className="text-xs text-slate-500 tabular-nums">
                {currentChildren.length} mục
              </span>
            </div>

            {currentChildren.length === 0 ? (
              <div className="border-2 border-dashed border-slate-200 rounded-2xl py-12 px-4 text-center bg-slate-50/60">
                <Folder size={36} className="mx-auto text-amber-400 mb-2" />
                <p className="text-sm font-medium text-slate-700">
                  Thư mục này đang trống
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Em có thể bấm "+ Tạo thư mục", "+ Tạo tệp giả lập" hoặc kéo thả tệp vào đây.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentChildren.map((item) => {
                  const isSelected = selectedNodeId === item.id;
                  const isFolder = item.type === 'folder';
                  const isDropTarget = isFolder && dropTargetId === item.id;

                  return (
                    <div
                      key={item.id}
                      draggable={!readOnly && !item.moveLocked}
                      onDragStart={(e) => {
                        if (readOnly || item.moveLocked) return;
                        setDraggedNodeId(item.id);
                        e.dataTransfer.setData('text/plain', item.id);
                        e.dataTransfer.effectAllowed = 'move';
                      }}
                      onDragEnd={() => {
                        setDraggedNodeId(null);
                        setDropTargetId(null);
                      }}
                      onDragOver={(e) => {
                        if (!isFolder || readOnly) return;
                        e.preventDefault();
                        e.dataTransfer.dropEffect = 'move';
                        if (dropTargetId !== item.id) {
                          setDropTargetId(item.id);
                        }
                      }}
                      onDragLeave={() => {
                        if (dropTargetId === item.id) {
                          setDropTargetId(null);
                        }
                      }}
                      onDrop={(e) => {
                        if (!isFolder || readOnly) return;
                        e.preventDefault();
                        const sourceId =
                          draggedNodeId ||
                          e.dataTransfer.getData('text/plain');
                        setDropTargetId(null);
                        setDraggedNodeId(null);
                        if (sourceId) {
                          moveNodeToFolder(sourceId, item.id);
                        }
                      }}
                      onClick={() => setSelectedNodeId(item.id)}
                      onDoubleClick={() => {
                        if (isFolder) openFolder(item.id);
                      }}
                      className={`group flex items-center justify-between gap-2 p-3 rounded-xl border transition-all cursor-pointer select-none ${
                        isDropTarget
                          ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-300'
                          : isSelected
                          ? 'border-blue-500 bg-blue-50/70'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            isFolder
                              ? 'bg-amber-50 border border-amber-200'
                              : 'bg-slate-50 border border-slate-200'
                          }`}
                        >
                          {isFolder ? (
                            <Folder size={20} className="text-amber-500" />
                          ) : (
                            getFileIcon(item.fileKind, 20)
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-slate-800 truncate flex items-center gap-1.5">
                            <span className="truncate">{item.name}</span>
                            {item.locked && (
                              <Lock
                                size={12}
                                className="text-slate-400 shrink-0"
                                aria-label="Mục mặc định"
                              />
                            )}
                          </div>
                          <div className="text-xs text-slate-500">
                            {isFolder
                              ? 'Thư mục · Nháy đúp để mở'
                              : getFileTypeLabel(item.fileKind)}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        {isFolder && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openFolder(item.id);
                            }}
                            className="px-2.5 py-1 rounded-lg text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 cursor-pointer"
                          >
                            Mở
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Thông báo thao tác / lỗi nhẹ dưới khung mô phỏng */}
          {feedbackNotice && (
            <div
              className={`mt-4 px-3.5 py-2.5 rounded-xl text-sm flex items-center justify-between gap-2 border ${
                feedbackNotice.type === 'error'
                  ? 'bg-rose-50 border-rose-200 text-rose-800'
                  : 'bg-blue-50 border-blue-200 text-blue-800'
              }`}
            >
              <span>{feedbackNotice.text}</span>
              <button
                type="button"
                onClick={() => setFeedbackNotice(null)}
                className="p-1 rounded hover:bg-black/5 cursor-pointer"
                aria-label="Đóng thông báo"
              >
                <X size={14} />
              </button>
            </div>
          )}
        </section>
      </div>

      {/* Hộp thoại nội bộ cho Tạo thư mục / Tạo tệp / Đổi tên / Di chuyển */}
      {modal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSubmitModal}
            className="w-full max-w-md bg-white rounded-2xl border border-slate-200 p-5 shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-bold text-slate-900">
                {modal.type === 'create-folder' && 'Tạo thư mục mới'}
                {modal.type === 'create-file' && 'Tạo tệp giả lập mới'}
                {modal.type === 'rename' && 'Đổi tên mục đã chọn'}
                {modal.type === 'move' && 'Di chuyển tới thư mục khác'}
              </h4>
              <button
                type="button"
                onClick={() => setModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label="Đóng hộp thoại"
              >
                <X size={18} />
              </button>
            </div>

            {modal.type === 'create-folder' && (
              <div className="space-y-2">
                <p className="text-xs text-slate-500">
                  Vị trí tạo: <span className="font-mono text-slate-700">{currentFolder?.name}</span>
                </p>
                <label className="block text-sm font-semibold text-slate-700">
                  Tên thư mục mới
                </label>
                <input
                  type="text"
                  autoFocus
                  value={inputName}
                  onChange={(e) => setInputName(e.target.value)}
                  placeholder="Ví dụ: Tin học 5"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}

            {modal.type === 'create-file' && (
              <div className="space-y-3">
                <p className="text-xs text-slate-500">
                  Vị trí lưu: <span className="font-mono text-slate-700">{currentFolder?.name}</span>
                </p>
                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-slate-700">
                    Tên tệp (không cần gõ đuôi)
                  </label>
                  <input
                    type="text"
                    autoFocus
                    value={inputName}
                    onChange={(e) => setInputName(e.target.value)}
                    placeholder="Ví dụ: Bài tập 1"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <span className="block text-sm font-semibold text-slate-700">
                    Loại tệp giả lập
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {FILE_KIND_OPTIONS.map((opt) => (
                      <button
                        key={opt.kind}
                        type="button"
                        onClick={() => setSelectedFileKind(opt.kind)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium cursor-pointer transition-colors ${
                          selectedFileKind === opt.kind
                            ? 'border-violet-600 bg-violet-50 text-violet-900'
                            : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {getFileIcon(opt.kind, 16)}
                        <span>
                          {opt.label} ({opt.ext})
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {modal.type === 'rename' && (
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Nhập tên mới
                </label>
                <input
                  type="text"
                  autoFocus
                  value={inputName}
                  onChange={(e) => setInputName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {nodes.find((n) => n.id === modal.targetId)?.type === 'file' && (
                  <p className="text-xs text-slate-500">
                    Phần mở rộng (.{selectedFileKind}) sẽ được giữ đúng tự động.
                  </p>
                )}
              </div>
            )}

            {modal.type === 'move' && (
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Chọn thư mục đích muốn chuyển tới
                </label>
                <select
                  value={moveDestId}
                  onChange={(e) => setMoveDestId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {allFoldersForMove.map((folder) => (
                    <option key={folder.id} value={folder.id}>
                      {getNodePath(nodes, folder.id)
                        .map((p) => p.name)
                        .join(' > ')}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModal(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 cursor-pointer"
              >
                Xác nhận
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
