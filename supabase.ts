
import React, { useState } from 'react';
import { urlService } from '../services/urlService';
import { ShortUrl } from '../types';
import { ArrowRight, Loader2, Wand2 } from 'lucide-react';

interface UrlFormProps {
  onSuccess: (url: ShortUrl) => void;
}

export const UrlForm: React.FC<UrlFormProps> = ({ onSuccess }) => {
  const [url, setUrl] = useState('');
  const [alias, setAlias] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    setError('');

    try {
      const response = await urlService.shorten(url, alias || undefined);
      if (response.success && response.data) {
        onSuccess(response.data);
        setUrl('');
        setAlias('');
      } else {
        setError(response.error || 'Something went wrong');
      }
    } catch (err) {
      setError('Failed to shorten URL');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto mt-12 px-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="flex-[2]">
            <input
              type="text"
              placeholder="Paste your long link here..."
              className="w-full px-6 py-5 rounded-2xl bg-white border-2 border-transparent shadow-xl focus:outline-none focus:border-blue-500 transition-all text-lg placeholder:text-gray-400"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>
          <div className="flex-1 relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors">
              <Wand2 size={18} />
            </div>
            <input
              type="text"
              placeholder="Alias (optional)"
              className="w-full pl-12 pr-6 py-5 rounded-2xl bg-white border-2 border-transparent shadow-xl focus:outline-none focus:border-blue-500 transition-all text-lg placeholder:text-gray-400"
              value={alias}
              onChange={(e) => setAlias(e.target.value.replace(/\s/g, '-'))}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-8 py-5 rounded-2xl font-bold text-lg hover:bg-blue-700 active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" /> : 'Shorten'}
            <ArrowRight size={20} />
          </button>
        </div>
      </form>
      
      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-center font-medium animate-in fade-in slide-in-from-top-2">
          {error}
        </div>
      )}
      
      <p className="text-center text-gray-500 mt-6 text-sm">
        By clicking Shorten, you agree to urlde's <a href="#" className="underline">Terms of Use</a> and <a href="#" className="underline">Privacy Policy</a>.
      </p>
    </div>
  );
};
