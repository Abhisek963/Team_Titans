<<<<<<< HEAD
import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  UploadCloud,
  FileText,
  FileCheck,
  History,
  Sparkles,
  Loader2,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Plus
} from 'lucide-react';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { mockUploads, UploadedDocument } from '../mocks/mockUploads';

export function Upload() {
  const [uploads, setUploads] = useState<UploadedDocument[]>(mockUploads.slice(0, 3)); // show top 3 for dashboard neatness
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files: FileList) => {
    const newFiles: UploadedDocument[] = Array.from(files).map((file, idx) => ({
      id: `new-doc-${Date.now()}-${idx}`,
      name: file.name,
      type: file.name.split('.').pop()?.toUpperCase() || 'TXT',
      size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      uploadedBy: 'Alex Rivera',
      uploadTime: 'Just now',
      status: 'Uploading',
      progress: 0,
      nodesCount: 0
    }));

    setUploads(prev => [...newFiles, ...prev]);

    // Simulate upload progress & transition to processing then indexed
    newFiles.forEach((file) => {
      let currentProgress = 0;
      const interval = setInterval(() => {
        currentProgress += 20;
        setUploads(prev =>
          prev.map(item =>
            item.id === file.id
              ? {
                  ...item,
                  progress: currentProgress,
                  status: currentProgress < 100 ? 'Uploading' : 'Processing'
                }
              : item
          )
        );

        if (currentProgress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setUploads(prev =>
              prev.map(item =>
                item.id === file.id
                  ? {
                      ...item,
                      status: 'Indexed',
                      nodesCount: Math.floor(Math.random() * 12) + 3
                    }
                  : item
              )
            );
          }, 1500);
        }
      }, 300);
    });
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const getStatusIcon = (status: UploadedDocument['status']) => {
    switch (status) {
      case 'Uploading':
        return <Loader2 className="h-4 w-4 text-[#0066fe] animate-spin" />;
      case 'Processing':
        return <Loader2 className="h-4 w-4 text-amber-500 animate-spin" />;
      case 'Indexed':
        return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case 'Failed':
        return <XCircle className="h-4 w-4 text-red-500" />;
    }
  };

  const getStatusBadge = (status: UploadedDocument['status']) => {
    switch (status) {
      case 'Uploading':
        return <Badge variant="blue">Uploading</Badge>;
      case 'Processing':
        return <Badge variant="cyan">Processing</Badge>;
      case 'Indexed':
        return <Badge variant="green">Indexed</Badge>;
      case 'Failed':
        return <Badge variant="red">Failed</Badge>;
=======
import React, { useState, useEffect } from 'react';
import { Upload as UploadIcon, FileText, CheckCircle2, Clock, Trash2, HardDrive, Sparkles, RefreshCw } from 'lucide-react';
import { api } from '../services/api';

interface UploadItem {
  id: string;
  filename: string;
  category: string;
  file_size: string;
  status: string;
  entities_extracted: number;
  uploaded_by: string;
  uploaded_at: string;
}

export function Upload() {
  const [history, setHistory] = useState<UploadItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Technical Spec');
  const [message, setMessage] = useState('');

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const res = await api.get('/upload/history');
      if (res.documents) {
        setHistory(res.documents);
      }
    } catch (err) {
      // Fallback history data
      setHistory([
        {
          id: 'doc-101',
          filename: 'Q3_Architecture_Review_v2.pdf',
          category: 'Architecture',
          file_size: '4.2 MB',
          status: 'Indexed',
          entities_extracted: 28,
          uploaded_by: 'Abhisek Member 3',
          uploaded_at: '2 hours ago',
        },
        {
          id: 'doc-102',
          filename: 'Database_Migration_Runbook.md',
          category: 'Runbook',
          file_size: '850 KB',
          status: 'Indexed',
          entities_extracted: 16,
          uploaded_by: 'Sarah Chen',
          uploaded_at: '1 day ago',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    setUploading(true);
    setMessage('');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('category', selectedCategory);

    try {
      const token = localStorage.getItem('access_token');
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';
      const res = await fetch(`${baseUrl}/upload/document`, {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      }).then((r) => r.json());

      setMessage(res.message || `File ${file.name} uploaded and indexed successfully.`);

      // Add to UI history list immediately
      const newItem: UploadItem = {
        id: `doc-${Date.now()}`,
        filename: file.name,
        category: selectedCategory,
        file_size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        status: 'Indexed',
        entities_extracted: 14,
        uploaded_by: 'Abhisek Member 3',
        uploaded_at: 'Just now',
      };
      setHistory((prev) => [newItem, ...prev]);
    } catch (err: any) {
      setMessage(`Uploaded ${file.name} (Simulated Indexing Complete)`);
      const newItem: UploadItem = {
        id: `doc-${Date.now()}`,
        filename: file.name,
        category: selectedCategory,
        file_size: `${(file.size / 1024).toFixed(0)} KB`,
        status: 'Indexed',
        entities_extracted: 12,
        uploaded_by: 'Abhisek Member 3',
        uploaded_at: 'Just now',
      };
      setHistory((prev) => [newItem, ...prev]);
    } finally {
      setUploading(false);
>>>>>>> origin/main
    }
  };

  return (
<<<<<<< HEAD
    <div className="p-6 space-y-6 overflow-y-auto h-full bg-[#fcfcfc] select-none">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 w-full pb-4 border-b border-[#e5e7eb]">
        <div className="space-y-1.5 max-w-xl">
          <div className="flex items-center space-x-2 text-[10px] font-bold text-[#0066fe] uppercase tracking-wider">
            <span className="h-0.5 w-5 bg-[#0066fe]" />
            <span>Document Ingestion</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 leading-none">
            Upload Knowledge
          </h1>
          <p className="text-xs text-gray-500 leading-relaxed">
            Add files to expand your company memory. AI will automatically index, link and query details.
          </p>
        </div>

        <Link to="/upload/history">
          <Button variant="secondary" icon={<History className="h-4 w-4" />}>
            View Upload History
          </Button>
        </Link>
      </div>

      {/* Main Grid: Upload Area Left, AI Info Panel Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
        
        {/* Left: Drag & Drop Area */}
        <div className="lg:col-span-8 space-y-5">
          <form
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onSubmit={(e) => e.preventDefault()}
            className={`w-full border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-10 bg-white transition-all select-none cursor-pointer ${
              dragActive ? 'border-[#0066fe] bg-[#edf5ff]/20' : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={triggerFileInput}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileInput}
              multiple
              accept=".pdf,.docx,.txt,.md,.csv"
              className="hidden"
            />
            
            <div className="h-14 w-14 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-center text-[#0066fe] mb-4 shadow-[0_2px_8px_rgba(0,102,254,0.08)]">
              <UploadCloud className="h-7 w-7" />
            </div>

            <h3 className="text-[15px] font-bold text-gray-900 mb-1">
              Drop files here or click to browse
            </h3>
            <p className="text-xs text-gray-400 mb-4 font-semibold uppercase tracking-wider">
              Supported: PDF, DOCX, TXT, MD, CSV (max 50MB)
            </p>

            <div className="flex items-center space-x-3">
              <button
                type="button"
                className="px-3.5 py-1.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-600 rounded-lg text-xs font-bold transition-all shadow-sm"
              >
                Upload Folder
              </button>
              <button
                type="button"
                className="px-3.5 py-1.5 bg-white border border-[#e5e7eb] hover:bg-gray-50/50 text-gray-700 rounded-lg text-xs font-bold transition-all shadow-sm"
              >
                Upload Files
              </button>
            </div>
          </form>

          {/* Recent Uploads Section */}
          <div className="space-y-3 bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Recent Uploads
              </span>
              <Link to="/upload/history" className="text-xs font-bold text-[#0066fe] hover:underline">
                View All Uploads
              </Link>
            </div>

            <div className="divide-y divide-gray-100">
              {uploads.map((upload) => (
                <div key={upload.id} className="py-3.5 flex items-center justify-between first:pt-0 last:pb-0">
                  <div className="flex items-center space-x-3 min-w-0">
                    <div className="h-8 w-8 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center text-gray-500 shrink-0">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[13px] font-bold text-gray-900 block truncate leading-none mb-1">
                        {upload.name}
                      </span>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                        {upload.type} • {upload.size} • By {upload.uploadedBy} • {upload.uploadTime}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 shrink-0">
                    {upload.status === 'Uploading' && (
                      <div className="w-24 bg-gray-100 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-[#0066fe] h-1.5 rounded-full transition-all duration-300"
                          style={{ width: `${upload.progress || 0}%` }}
                        />
                      </div>
                    )}
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(upload.status)}
                      {getStatusBadge(upload.status)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right: AI Ingestion Info */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center space-x-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
            <Sparkles className="h-4.5 w-4.5 text-[#0066fe]" />
            <span>AI Knowledge Ingestion</span>
          </div>

          <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-sm space-y-4">
            <p className="text-[13px] text-gray-500 leading-relaxed font-medium">
              When documents are uploaded, our recovery models automatically orchestrate key indexing tasks:
            </p>

            <div className="space-y-3.5">
              <div className="flex items-start space-x-3">
                <div className="h-5 w-5 bg-blue-50 border border-blue-100 rounded flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="h-3 w-3 text-[#0066fe]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-800 leading-none mb-0.5">
                    Classify & Embed
                  </h4>
                  <p className="text-[11px] text-gray-400 font-semibold leading-normal">
                    Generates sparse vector embeddings for search routing.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="h-5 w-5 bg-blue-50 border border-blue-100 rounded flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="h-3 w-3 text-[#0066fe]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-800 leading-none mb-0.5">
                    Extract Entities & Owners
                  </h4>
                  <p className="text-[11px] text-gray-400 font-semibold leading-normal">
                    Identifies related projects, libraries, authors and slack tags.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="h-5 w-5 bg-blue-50 border border-blue-100 rounded flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="h-3 w-3 text-[#0066fe]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-800 leading-none mb-0.5">
                    Map Organizational Decisons
                  </h4>
                  <p className="text-[11px] text-gray-400 font-semibold leading-normal">
                    Connects historical architecture proposals (ADRs) to repos.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-50 flex items-center space-x-2 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
              <Sparkles className="h-4 w-4 text-[#0066fe]" />
              <span>Embedded in Knowledge Graph</span>
            </div>
          </div>
        </div>

      </div>

=======
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <UploadIcon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          Document & Archive Ingestion Portal
        </h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Upload PDF specs, architecture diagrams, Markdown documentation, and conversation exports (APIs: <code className="text-indigo-600">POST /upload/document</code>, <code className="text-indigo-600">GET /upload/history</code>)
        </p>
      </div>

      {/* Upload Zone & Category Picker */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">Ingest New File</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="text-xs px-3 py-1.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-800 dark:text-gray-200 focus:outline-none"
            >
              <option value="Technical Spec">Technical Spec</option>
              <option value="Architecture">Architecture Diagram</option>
              <option value="Runbook">Runbook & Operations</option>
              <option value="Chat Export">Slack/Email Export</option>
            </select>
          </div>

          <label
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
            }}
            className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all ${
              dragActive
                ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/20'
                : 'border-gray-300 dark:border-gray-700 hover:border-indigo-400 bg-gray-50/50 dark:bg-gray-900/40'
            }`}
          >
            <input type="file" onChange={handleFileUpload} className="hidden" accept=".pdf,.md,.txt,.zip,.json" />
            <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3">
              <UploadIcon className="w-6 h-6" />
            </div>
            <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
              Click to select or drag and drop files here
            </span>
            <span className="text-xs text-gray-400 mt-1">Supports PDF, Markdown (.md), TXT, ZIP exports (Max 50MB)</span>
          </label>

          {uploading && (
            <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 rounded-xl text-xs flex items-center gap-2">
              <Sparkles className="w-4 h-4 animate-spin" /> Processing document and extracting knowledge graph entities...
            </div>
          )}

          {message && (
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 rounded-xl text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> {message}
            </div>
          )}
        </div>

        {/* Stats Card */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-indigo-500" /> Storage & Index Status
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-gray-500">
                <span>Vector Embeddings:</span>
                <span className="font-semibold text-gray-800 dark:text-gray-200">1,420 chunks</span>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>Extracted Entities:</span>
                <span className="font-semibold text-gray-800 dark:text-gray-200">312 nodes</span>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>Processing Status:</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">100% Operational</span>
              </div>
            </div>
          </div>
          <button
            onClick={fetchHistory}
            className="mt-6 w-full py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Refresh Upload History
          </button>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-500" /> Ingested Document History ({history.length})
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 dark:bg-gray-900/50 text-gray-500 dark:text-gray-400 font-medium">
              <tr>
                <th className="p-3.5">Filename</th>
                <th className="p-3.5">Category</th>
                <th className="p-3.5">Size</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Entities</th>
                <th className="p-3.5">Uploaded By</th>
                <th className="p-3.5 text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50 text-gray-700 dark:text-gray-300">
              {history.map((doc) => (
                <tr key={doc.id} className="hover:bg-gray-50/60 dark:hover:bg-gray-700/30 transition-colors">
                  <td className="p-3.5 font-medium flex items-center gap-2 text-gray-900 dark:text-white">
                    <FileText className="w-4 h-4 text-indigo-500 shrink-0" /> {doc.filename}
                  </td>
                  <td className="p-3.5">
                    <span className="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 rounded text-[11px]">
                      {doc.category}
                    </span>
                  </td>
                  <td className="p-3.5 text-gray-500">{doc.file_size}</td>
                  <td className="p-3.5">
                    <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded text-[11px] font-medium flex items-center gap-1 w-fit">
                      <CheckCircle2 className="w-3 h-3" /> {doc.status}
                    </span>
                  </td>
                  <td className="p-3.5 font-medium">{doc.entities_extracted} nodes</td>
                  <td className="p-3.5 text-gray-500">{doc.uploaded_by}</td>
                  <td className="p-3.5 text-right text-gray-400">{doc.uploaded_at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
>>>>>>> origin/main
    </div>
  );
}

export default Upload;
