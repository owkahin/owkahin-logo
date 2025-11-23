import React from 'react';
import { GeneratedImage } from '../types';
import { Download, Share2, ZoomIn, Trash2 } from 'lucide-react';

interface LogoGridProps {
  images: GeneratedImage[];
  onDelete: (id: string) => void;
}

export const LogoGrid: React.FC<LogoGridProps> = ({ images, onDelete }) => {
  if (images.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
           <svg className="w-10 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
           </svg>
        </div>
        <h3 className="text-xl font-serif font-bold text-slate-900 mb-2">Ready to Design</h3>
        <p className="text-slate-500 max-w-sm mx-auto">
          Configure your logo preferences in the sidebar and click "Generate" to create your first concept for Owkahin.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 p-8 pb-32">
      {images.map((img) => (
        <div key={img.id} className="group relative bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300">
          {/* Image Container */}
          <div className="aspect-square w-full bg-slate-100 relative overflow-hidden">
             <img 
               src={img.url} 
               alt={img.prompt} 
               className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500" 
             />
             
             {/* Overlay Actions */}
             <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3 backdrop-blur-[2px]">
                <a 
                  href={img.url} 
                  download={`owkahin-logo-${img.id}.png`}
                  className="p-3 bg-white rounded-full text-slate-900 hover:text-brand-600 hover:bg-slate-50 transition-colors"
                  title="Download"
                >
                  <Download className="w-5 h-5" />
                </a>
                <button 
                  onClick={() => onDelete(img.id)}
                  className="p-3 bg-white rounded-full text-red-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
             </div>
          </div>

          {/* Details */}
          <div className="p-4 bg-white border-t border-slate-100">
             <p className="text-xs text-slate-400 font-medium uppercase tracking-wide mb-1">Generated Logo</p>
             <p className="text-sm text-slate-700 line-clamp-2 leading-relaxed" title={img.prompt}>
               {img.prompt.split('.')[0]}.
             </p>
             <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  {new Date(img.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </span>
                <span className="text-xs font-semibold px-2 py-1 bg-brand-50 text-brand-700 rounded-full">
                  AI Generated
                </span>
             </div>
          </div>
        </div>
      ))}
    </div>
  );
};
