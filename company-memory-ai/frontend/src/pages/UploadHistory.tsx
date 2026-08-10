import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  Eye,
  RefreshCw,
  Trash2,
  X,
  FileText,
  Calendar,
  Network,
  ExternalLink
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { mockUploads, UploadedDocument } from '../mocks/mockUploads';
import { api } from '../services/api';

export function UploadHistory() {
  const navigate = useNavigate();
  const [data, setData] = useState<UploadedDocument[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [selectedDoc, setSelectedDoc] = useState<UploadedDocument | null>(null);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const res = await api.get('/upload/history');
      if (res && res.documents) {
        const mapped: UploadedDocument[] = res.documents.map((doc: any) => {
          const mockMatch = mockUploads.find(m => m.name.toLowerCase() === doc.filename.toLowerCase() || m.id === doc.id);
          return {
            id: doc.id,
            name: doc.filename,
            type: doc.filename.split('.').pop()?.toUpperCase() || 'PDF',
            size: doc.file_size,
            uploadedBy: doc.uploaded_by || 'Unknown',
            uploadTime: doc.uploaded_at || 'Just now',
            status: doc.status || 'Indexed',
            nodesCount: doc.entities_extracted || 0,
            summary: mockMatch?.summary || `Successfully indexed ${doc.filename}. Knowledge extraction completed.`,
            extractedEntities: mockMatch?.extractedEntities || ['Security Schema', 'API Endpoint', 'Auth Router'],
            relatedProjects: mockMatch?.relatedProjects || ['OmniMemory Core'],
            relatedPeople: mockMatch?.relatedPeople || [doc.uploaded_by || 'Sarah Chen']
          };
        });
        setData(mapped);
      }
    } catch (err) {
      console.warn("Failed to fetch upload history:", err);
      setData(mockUploads);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchHistory();
  }, []);

  // Handlers
  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to remove this document from company memory?')) {
      setData(prev => prev.filter(d => d.id !== id));
      if (selectedDoc?.id === id) {
        setSelectedDoc(null);
      }
    }
  };

  const handleRetry = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setData(prev =>
      prev.map(d =>
        d.id === id
          ? { ...d, status: 'Processing', progress: 10 }
          : d
      )
    );
    
    // Simulate retry progress
    setTimeout(() => {
      setData(prev =>
        prev.map(d =>
          d.id === id
            ? { ...d, status: 'Indexed', nodesCount: 6 }
            : d
        )
      );
    }, 1500);
  };

  const handleViewKnowledge = (doc: UploadedDocument, e: React.MouseEvent) => {
    e.stopPropagation();
    navigate('/graph');
    setTimeout(() => {
      const event = new CustomEvent('select-graph-node', { detail: { nodeId: doc.id } });
      window.dispatchEvent(event);
    }, 150);
  };

  // Filter & Search Logic
  const filteredData = data.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(search.toLowerCase()) ||
                          doc.uploadedBy.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || doc.status === statusFilter;
    const matchesType = typeFilter === 'All' || doc.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const uniqueTypes = Array.from(new Set(data.map(d => d.type)));

  return (
    <div className="flex h-full w-full bg-[#fcfcfc] overflow-hidden select-none relative">
      
      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col p-6 space-y-6 overflow-y-auto">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 w-full pb-4 border-b border-[#e5e7eb]">
          <div className="space-y-1.5 max-w-xl">
            <div className="flex items-center space-x-2 text-[10px] font-bold text-[#0066fe] uppercase tracking-wider">
              <span className="h-0.5 w-5 bg-[#0066fe]" />
              <span>Indexing Logs</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 leading-none">
              Upload History
            </h1>
            <p className="text-xs text-gray-500 leading-relaxed">
              Track documents added to company memory. Inspect parsed entities, confidence nodes, and ingestion statistics.
            </p>
          </div>

          <Button variant="secondary" icon={<X className="h-4 w-4" />} onClick={() => navigate('/upload')}>
            Back to Upload
          </Button>
        </div>

        {/* Filter controls */}
        <div className="flex flex-col md:flex-row md:items-center gap-3 w-full bg-[#f3f4f6]/30 border border-[#e5e7eb]/80 p-3 rounded-xl shadow-sm">
          <div className="flex-1">
            <Input
              placeholder="Search by file name or contributor..."
              icon={<Search className="h-4 w-4" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            {/* Status Filter */}
            <div className="flex items-center space-x-1 bg-white border border-gray-200 rounded-lg px-2 py-1 text-xs text-gray-600">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mr-1">Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent border-none outline-none font-bold text-gray-700 cursor-pointer"
              >
                <option value="All">All Statuses</option>
                <option value="Indexed">Indexed</option>
                <option value="Processing">Processing</option>
                <option value="Uploading">Uploading</option>
                <option value="Failed">Failed</option>
              </select>
            </div>

            {/* Type Filter */}
            <div className="flex items-center space-x-1 bg-white border border-gray-200 rounded-lg px-2 py-1 text-xs text-gray-600">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mr-1">Type:</span>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="bg-transparent border-none outline-none font-bold text-gray-700 cursor-pointer"
              >
                <option value="All">All Types</option>
                {uniqueTypes.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Ingested Table List */}
        <div className="overflow-x-auto border border-[#e5e7eb] rounded-xl bg-white shadow-sm flex-1">
          <table className="w-full text-left border-collapse text-xs select-none">
            <thead>
              <tr className="border-b border-[#e5e7eb] bg-gray-50 text-gray-400 font-bold uppercase tracking-wider">
                <th className="p-3.5">Document</th>
                <th className="p-3.5">Type</th>
                <th className="p-3.5">Uploaded By</th>
                <th className="p-3.5">Upload Date</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Nodes Generated</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e7eb]">
              {filteredData.length > 0 ? (
                filteredData.map((doc) => {
                  const isSelected = selectedDoc?.id === doc.id;
                  return (
                    <tr
                      key={doc.id}
                      onClick={() => setSelectedDoc(doc)}
                      className={`hover:bg-gray-50/50 transition-colors cursor-pointer text-gray-700 ${
                        isSelected ? 'bg-blue-50/20' : ''
                      }`}
                    >
                      <td className="p-3.5 font-bold text-gray-900">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span>{doc.name}</span>
                        </div>
                      </td>
                      <td className="p-3.5 font-semibold text-gray-500">{doc.type}</td>
                      <td className="p-3.5 font-semibold text-gray-600">{doc.uploadedBy}</td>
                      <td className="p-3.5 text-gray-400 font-medium">{doc.uploadTime}</td>
                      <td className="p-3.5">
                        {doc.status === 'Indexed' && <Badge variant="green">Indexed</Badge>}
                        {doc.status === 'Processing' && <Badge variant="cyan">Processing</Badge>}
                        {doc.status === 'Uploading' && <Badge variant="blue">Uploading</Badge>}
                        {doc.status === 'Failed' && <Badge variant="red">Failed</Badge>}
                      </td>
                      <td className="p-3.5 font-bold text-gray-800">{doc.nodesCount || '-'}</td>
                      <td className="p-3.5 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end space-x-1">
                          {doc.status === 'Indexed' && (
                            <button
                              onClick={(e) => handleViewKnowledge(doc, e)}
                              className="p-1.5 hover:bg-gray-100 rounded text-[#0066fe]"
                              title="View Knowledge Graph"
                            >
                              <Network className="h-3.5 w-3.5" />
                            </button>
                          )}
                          {doc.status === 'Failed' && (
                            <button
                              onClick={(e) => handleRetry(doc.id, e)}
                              className="p-1.5 hover:bg-gray-100 rounded text-amber-500 animate-pulse"
                              title="Retry Indexing"
                            >
                              <RefreshCw className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <button
                            onClick={(e) => handleDelete(doc.id, e)}
                            className="p-1.5 hover:bg-gray-100 rounded text-gray-400 hover:text-red-500"
                            title="Delete"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-400 font-medium select-none">
                    No documents found matching the search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-over Side Drawer */}
      <AnimatePresence>
        {selectedDoc && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDoc(null)}
              className="fixed inset-0 bg-black/10 z-40"
            />
            {/* Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.22 }}
              className="w-96 shrink-0 bg-white border-l border-gray-200 shadow-2xl relative z-50 flex flex-col justify-between h-full p-6 select-none"
            >
              <div className="space-y-6 overflow-y-auto flex-1 pr-1">
                {/* Header Row */}
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <div className="flex items-center space-x-2 text-[10px] font-bold text-[#0066fe] uppercase tracking-wider">
                    <FileText className="h-4 w-4" />
                    <span>Document Context</span>
                  </div>
                  <button
                    onClick={() => setSelectedDoc(null)}
                    className="p-1 hover:bg-gray-50 rounded text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Title */}
                <div>
                  <h2 className="text-base font-extrabold text-gray-900 leading-tight mb-1.5">
                    {selectedDoc.name}
                  </h2>
                  <div className="flex items-center space-x-2">
                    {selectedDoc.status === 'Indexed' && <Badge variant="green">Indexed</Badge>}
                    {selectedDoc.status === 'Processing' && <Badge variant="cyan">Processing</Badge>}
                    {selectedDoc.status === 'Uploading' && <Badge variant="blue">Uploading</Badge>}
                    {selectedDoc.status === 'Failed' && <Badge variant="red">Failed</Badge>}
                    <span className="text-[10.5px] text-gray-400 font-bold uppercase">{selectedDoc.size}</span>
                  </div>
                </div>

                {/* Summary Section */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    AI Summary
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed bg-gray-50/50 p-3 rounded-lg border border-gray-100 italic">
                    "{selectedDoc.summary || 'No summary available. Indexing not complete.'}"
                  </p>
                </div>

                {/* Extracted Entities */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Extracted Entities
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedDoc.extractedEntities && selectedDoc.extractedEntities.length > 0 ? (
                      selectedDoc.extractedEntities.map(ent => (
                        <span
                          key={ent}
                          className="px-2 py-0.5 bg-blue-50 border border-blue-100 rounded text-[9.5px] font-bold text-[#0066fe]"
                        >
                          {ent}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-gray-400 font-semibold italic">None detected</span>
                    )}
                  </div>
                </div>

                {/* Related Projects */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Related Projects
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedDoc.relatedProjects && selectedDoc.relatedProjects.length > 0 ? (
                      selectedDoc.relatedProjects.map(proj => (
                        <span
                          key={proj}
                          className="px-2 py-0.5 bg-gray-50 border border-gray-100 rounded text-[9.5px] font-bold text-gray-600"
                        >
                          {proj}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-gray-400 font-semibold italic">None detected</span>
                    )}
                  </div>
                </div>

                {/* Related People */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Related Contributors
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedDoc.relatedPeople && selectedDoc.relatedPeople.length > 0 ? (
                      selectedDoc.relatedPeople.map(peop => (
                        <span
                          key={peop}
                          className="px-2 py-0.5 bg-gray-50 border border-gray-100 rounded text-[9.5px] font-bold text-gray-600"
                        >
                          {peop}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-gray-400 font-semibold italic">None detected</span>
                    )}
                  </div>
                </div>

                {/* Knowledge Graph Connections */}
                <div className="space-y-2 pt-2 border-t border-gray-100">
                  <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-wider">
                    <span>Graph Connections</span>
                    <span className="text-gray-900">{selectedDoc.nodesCount} active nodes</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="pt-4 border-t border-gray-100 flex items-center space-x-2 shrink-0">
                {selectedDoc.status === 'Indexed' ? (
                  <button
                    onClick={(e) => handleViewKnowledge(selectedDoc, e)}
                    className="flex-1 flex items-center justify-center px-4 py-2.5 bg-[#0066fe] hover:bg-[#0058e0] text-white rounded-lg text-xs font-semibold shadow-sm transition-all duration-150 cursor-pointer outline-none"
                  >
                    <Network className="h-4 w-4 mr-2" />
                    Open Context Graph
                  </button>
                ) : selectedDoc.status === 'Failed' ? (
                  <button
                    onClick={(e) => handleRetry(selectedDoc.id, e)}
                    className="flex-1 flex items-center justify-center px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-xs font-semibold shadow-sm transition-all duration-150 cursor-pointer outline-none"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Retry Indexing
                  </button>
                ) : (
                  <button
                    disabled
                    className="flex-1 flex items-center justify-center px-4 py-2.5 bg-gray-100 text-gray-400 rounded-lg text-xs font-semibold cursor-not-allowed outline-none"
                  >
                    Processing Ingestion...
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}

export default UploadHistory;
