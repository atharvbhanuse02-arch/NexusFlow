import React, { useState, useEffect } from 'react';
import { Camera, Upload, User, Check, X } from 'lucide-react';

interface ProfilePhotoUploaderProps {
  isOpen: boolean;
  onClose: () => void;
  onPhotoUpdated: (photoUrl: string) => void;
}

export const ProfilePhotoUploader: React.FC<ProfilePhotoUploaderProps> = ({ isOpen, onClose, onPhotoUpdated }) => {
  const [photoUrl, setPhotoUrl] = useState<string>(() => {
    return localStorage.getItem('nexusflow_founder_photo') || '';
  });
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setPhotoUrl(result);
      localStorage.setItem('nexusflow_founder_photo', result);
      onPhotoUpdated(result);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1500);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Founder Photo Uploader</h3>
              <p className="text-xs text-slate-400">Atharv Nandkishor Bhanuse</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-6 text-center">
          <div className="w-32 h-32 rounded-full mx-auto overflow-hidden border-2 border-indigo-500/50 bg-slate-950 flex items-center justify-center shadow-xl relative group">
            {photoUrl ? (
              <img src={photoUrl} alt="Atharv Nandkishor Bhanuse" className="w-full h-full object-cover" />
            ) : (
              <User className="w-12 h-12 text-slate-600" />
            )}
            <label className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white cursor-pointer text-xs font-semibold">
              <Upload className="w-5 h-5 mb-1 text-indigo-400" />
              <span>Change Photo</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>

          <div className="space-y-2">
            <label className="block w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-600/30 cursor-pointer flex items-center justify-center gap-2">
              <Upload className="w-4 h-4" />
              <span>Browse Image from Device</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
            <p className="text-[11px] text-slate-500">Supports JPG, PNG, WebP up to 10MB.</p>
          </div>

          {success && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center justify-center gap-2">
              <Check className="w-4 h-4" />
              <span>Photo updated successfully!</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
