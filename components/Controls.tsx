import React from 'react';
import { LogoSettings, LogoStyle, ColorPalette, LogoConcept } from '../types';
import { Button } from './Button';
import { Wand2, Type, Palette, Layout, PenTool } from 'lucide-react';

interface ControlsProps {
  settings: LogoSettings;
  onSettingsChange: (newSettings: LogoSettings) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

export const Controls: React.FC<ControlsProps> = ({ 
  settings, 
  onSettingsChange, 
  onGenerate, 
  isGenerating 
}) => {
  
  const handleChange = (key: keyof LogoSettings, value: string) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  return (
    <div className="bg-white border-r border-slate-200 h-full flex flex-col w-full md:w-80 lg:w-96 overflow-y-auto shadow-xl z-20">
      <div className="p-6 border-b border-slate-100">
        <h2 className="text-xl font-serif font-bold text-slate-900 flex items-center gap-2">
          <PenTool className="w-5 h-5 text-gold-500" />
          Owkahin Logo
        </h2>
        <p className="text-sm text-slate-500 mt-1">Design the identity for Owkahin</p>
      </div>

      <div className="flex-1 p-6 space-y-8">
        {/* Brand Name */}
        <div className="space-y-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
            <Type className="w-4 h-4" /> Brand Name
          </label>
          <input 
            type="text" 
            value={settings.brandName}
            onChange={(e) => handleChange('brandName', e.target.value)}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 font-medium focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
            placeholder="Owkahin"
          />
        </div>

        {/* Tagline */}
        <div className="space-y-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Tagline (Optional)</label>
          <input 
            type="text" 
            value={settings.tagline}
            onChange={(e) => handleChange('tagline', e.target.value)}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"
            placeholder="Real Estate Group"
          />
        </div>

        {/* Style */}
        <div className="space-y-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
             Style
          </label>
          <div className="grid grid-cols-1 gap-2">
            {Object.values(LogoStyle).map((style) => (
              <button
                key={style}
                onClick={() => handleChange('style', style)}
                className={`text-left px-4 py-3 rounded-lg text-sm transition-all border ${
                  settings.style === style 
                    ? 'bg-brand-50 border-brand-200 text-brand-900 ring-1 ring-brand-200' 
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Concept */}
        <div className="space-y-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
            <Layout className="w-4 h-4" /> Concept
          </label>
          <select 
            value={settings.concept}
            onChange={(e) => handleChange('concept', e.target.value)}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none appearance-none cursor-pointer"
          >
            {Object.values(LogoConcept).map((concept) => (
              <option key={concept} value={concept}>{concept}</option>
            ))}
          </select>
        </div>

        {/* Colors */}
        <div className="space-y-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
            <Palette className="w-4 h-4" /> Color Palette
          </label>
          <select 
            value={settings.colorPalette}
            onChange={(e) => handleChange('colorPalette', e.target.value)}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:ring-2 focus:ring-brand-500 outline-none appearance-none cursor-pointer"
          >
            {Object.values(ColorPalette).map((palette) => (
              <option key={palette} value={palette}>{palette}</option>
            ))}
          </select>
        </div>

         {/* Background Preference */}
         <div className="space-y-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Background</label>
          <div className="flex gap-2">
            {['white', 'dark', 'gradient'].map((bg) => (
              <button
                key={bg}
                onClick={() => handleChange('background', bg)}
                className={`flex-1 py-2 text-xs font-medium rounded-md capitalize border transition-all ${
                  settings.background === bg 
                  ? 'bg-brand-900 text-white border-brand-900' 
                  : 'bg-white text-slate-600 border-slate-200 hover:border-brand-300'
                }`}
              >
                {bg}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-slate-100 bg-slate-50 sticky bottom-0">
        <Button 
          onClick={onGenerate} 
          isLoading={isGenerating} 
          className="w-full text-lg h-12 shadow-lg shadow-brand-900/20"
          icon={<Wand2 className="w-5 h-5" />}
        >
          Generate Logo
        </Button>
      </div>
    </div>
  );
};