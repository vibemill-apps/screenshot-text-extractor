"use client";

import { useState, useRef, useCallback, useEffect } from 'react';
import CaptureCanvas from '@/lib/components/CaptureCanvas';
import { extractMockText } from '@/lib/data';
import { copyToClipboard } from '@/lib/utils';

export default function HomePage() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [extractedText, setExtractedText] = useState<string>('');
  const [selection, setSelection] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [copyFeedback, setCopyFeedback] = useState(false);

  const handleImagePaste = useCallback(async () => {
    try {
      const items = await navigator.clipboard.read();
      for (const item of items) {
        if (item.types.includes('image/png') || item.types.includes('image/jpeg')) {
          const blob = await item.getType('image/png');
          const url = URL.createObjectURL(blob);
          setImageSrc(url);
          setExtractedText('');
          setSelection(null);
          return;
        }
      }
      alert('No image found in clipboard. Take a screenshot first.');
    } catch (err) {
      alert('Unable to read clipboard. Please paste an image manually.');
    }
  }, []);

  const handleExtract = useCallback(() => {
    if (!selection) return;
    // Simulate OCR: return mock text based on selection size (just for fun)
    const mock = extractMockText(selection.w, selection.h);
    setExtractedText(mock);
  }, [selection]);

  const handleCopy = useCallback(async () => {
    if (!extractedText) return;
    const ok = await copyToClipboard(extractedText);
    if (ok) {
      setCopyFeedback(true);
      setTimeout(() => setCopyFeedback(false), 2000);
    }
  }, [extractedText]);

  const handleReset = useCallback(() => {
    setImageSrc(null);
    setExtractedText('');
    setSelection(null);
  }, []);

  // Keyboard shortcut: Cmd+Shift+V to paste
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.metaKey && e.shiftKey && e.key === 'V') {
        e.preventDefault();
        handleImagePaste();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [handleImagePaste]);

  return (
    <main className="min-h-screen bg-neutral-700 text-neutral-100 font-mono">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center text-black font-bold text-sm">
              S
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">ScreenSnip</h1>
              <p className="text-sm text-neutral-400 mt-1">
                Extract and organize text from messy screenshots instantly.
              </p>
            </div>
          </div>
        </header>

        {/* Tool surface */}
        <div className="space-y-6">
          {/* Input area */}
          <div className="bg-neutral-800 rounded-lg p-4 border border-neutral-700">
            {!imageSrc ? (
              <div className="flex flex-col items-center justify-center py-12 text-neutral-400">
                <p className="mb-4">No screenshot loaded</p>
                <button
                  onClick={handleImagePaste}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded transition-colors"
                >
                  Paste from Clipboard (⌘⇧V)
                </button>
              </div>
            ) : (
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-neutral-400">
                    Draw a box around the text you want to extract
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={handleReset}
                      className="text-xs px-3 py-1 bg-neutral-700 hover:bg-neutral-600 rounded"
                    >
                      Reset
                    </button>
                    <button
                      onClick={handleImagePaste}
                      className="text-xs px-3 py-1 bg-neutral-700 hover:bg-neutral-600 rounded"
                    >
                      New Screenshot
                    </button>
                  </div>
                </div>
                <CaptureCanvas
                  imageSrc={imageSrc}
                  onSelectionChange={setSelection}
                />
                <button
                  onClick={handleExtract}
                  disabled={!selection}
                  className="mt-3 w-full py-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-neutral-600 disabled:cursor-not-allowed text-white rounded transition-colors"
                >
                  Extract Text
                </button>
              </div>
            )}
          </div>

          {/* Output area */}
          {extractedText && (
            <div className="bg-neutral-800 rounded-lg p-4 border border-neutral-700">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-neutral-400">Extracted Text</span>
                <button
                  onClick={handleCopy}
                  className={`text-xs px-3 py-1 rounded transition-colors ${copyFeedback ? 'bg-emerald-600 text-white' : 'bg-neutral-700 hover:bg-neutral-600'}`}
                >
                  {copyFeedback ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <pre className="whitespace-pre-wrap text-sm bg-neutral-900 p-3 rounded max-h-64 overflow-y-auto">
                {extractedText}
              </pre>
            </div>
          )}

          {/* Quick example */}
          <div className="text-xs text-neutral-500 text-center">
            Tip: Take a screenshot, press ⌘⇧V to paste, draw a box, and click Extract.
          </div>
        </div>
      </div>
    </main>
  );
}
// nudge
// fix later
// tweak
