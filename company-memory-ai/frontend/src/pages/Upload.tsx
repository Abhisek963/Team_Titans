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
    }
  };

  return (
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

    </div>
  );
}

export default Upload;
