import React, { useState, useCallback } from 'react';
import { Upload, File, X, AlertCircle, Loader2, Play, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FileUpload = ({ onUploadSuccess, isLoading }) => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === "dragenter" || e.type === "dragover");
  }, []);

  const processFile = (droppedFile) => {
    if (droppedFile.name.endsWith('.csv') || droppedFile.name.endsWith('.xlsx')) {
      setFile(droppedFile);
      setError(null);
      setSuccess("File ready for analysis.");
      setTimeout(() => setSuccess(null), 3000);
    } else {
      setError("Invalid file format. Please upload a CSV or Excel file.");
    }
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleRun = (e) => {
    e.preventDefault();
    if (file) onUploadSuccess(file);
  };

  return (
    <div className="w-full space-y-5">
      <div 
        className={`relative rounded-xl p-8 lg:p-10 transition-all flex flex-col items-center justify-center border-2 border-dashed cursor-pointer ${
          dragActive 
            ? "border-blue-500 bg-blue-50 dark:bg-blue-900/10" 
            : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900"
        } ${file ? "border-green-500 bg-green-50 dark:bg-green-900/10" : ""}`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
          onChange={handleChange}
          accept=".csv, .xlsx"
        />
        
        {!file ? (
          <div className="text-center space-y-3">
            <div className="w-10 h-10 rounded-lg bg-gray-50 dark:bg-gray-800 flex items-center justify-center mx-auto border border-gray-100 dark:border-gray-700">
              <Upload className="w-5 h-5 text-gray-400" />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                Click to upload
              </p>
              <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5 uppercase tracking-widest font-semibold">
                CSV, XLSX (max. 10MB)
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center">
            <div className="p-3 bg-green-500/10 text-green-600 rounded-lg mb-3">
              <File className="w-6 h-6" />
            </div>
            <p className="text-xs font-bold text-gray-800 dark:text-gray-100 truncate max-w-[240px]">
              {file.name}
            </p>
            <button 
              type="button" 
              onClick={() => setFile(null)}
              className="mt-2 text-[10px] font-bold text-gray-400 hover:text-red-500 flex items-center transition-colors uppercase tracking-wider"
            >
              <X className="w-3 h-3 mr-1" /> Remove
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 text-red-600 dark:text-red-400 text-[10px] font-bold uppercase tracking-wide"
          >
            <AlertCircle className="w-3.5 h-3.5 mr-2" />
            {error}
          </motion.div>
        )}
        {success && (
          <motion.div 
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center p-3 rounded-lg bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800 text-green-600 dark:text-green-400 text-[10px] font-bold uppercase tracking-wider gap-2"
          >
            <CheckCircle size={14} />
            <span>{success}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={handleRun}
        disabled={!file || isLoading}
        className={`w-full btn-prod h-11 space-x-2 text-xs uppercase tracking-widest ${(!file || isLoading) ? 'opacity-50 cursor-not-allowed filter-none' : ''}`}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>Processing...</span>
          </>
        ) : (
          <>
            <Play className="w-3 h-3 fill-current" />
            <span>Run Analysis</span>
          </>
        )}
      </button>
    </div>
  );
};

export default FileUpload;
