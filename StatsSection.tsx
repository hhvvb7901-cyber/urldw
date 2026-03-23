
import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { ShortUrl } from '../types';
import { Copy, Check, Download, ExternalLink, Share2 } from 'lucide-react';

interface ResultCardProps {
  url: ShortUrl;
}

export const ResultCard: React.FC<ResultCardProps> = ({ url }) => {
  const [copied, setCopied] = useState(false);
  
  const shortLink = `${window.location.origin}/#/s/${url.short_code}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadQR = () => {
    const svg = document.getElementById('qr-code-svg') as unknown as SVGSVGElement;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.download = `urlde-qr-${url.short_code}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };
    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  return (
    <div className="max-w-3xl mx-auto mt-8 px-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-4">
            <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">Link Generated</span>
        </div>
        
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1 space-y-6 w-full">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2">Original Destination</label>
              <p className="text-gray-500 truncate text-sm max-w-md">{url.original_url}</p>
            </div>
            
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2">Short Link</label>
              <div className="flex items-center gap-2 bg-gray-50 p-4 rounded-xl border border-gray-100">
                <span className="text-blue-600 font-bold text-xl truncate flex-1">{shortLink}</span>
                <button 
                  onClick={copyToClipboard}
                  className={`p-3 rounded-lg transition-all ${copied ? 'bg-green-500 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-500'}`}
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a 
                href={url.original_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors"
              >
                <ExternalLink size={16} /> Open Destination
              </a>
              <button 
                onClick={copyToClipboard}
                className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors"
              >
                <Share2 size={16} /> Share Link
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 bg-gray-50 p-6 rounded-2xl border border-gray-100">
            <QRCodeSVG
              id="qr-code-svg"
              value={shortLink}
              size={150}
              level="H"
              includeMargin={true}
              className="rounded-lg shadow-sm"
            />
            <button 
              onClick={downloadQR}
              className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm"
            >
              <Download size={16} /> Download QR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
