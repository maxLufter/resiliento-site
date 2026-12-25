'use client';
import { useRef } from 'react';
import { Copy, Download, Image as ImageIcon, Share2, Upload, X } from 'lucide-react';
import { brandedTitle, stravaDescription, type Analysis } from '@/lib/fit-analysis';
import type { CardFormat, CardOptions } from '@/lib/fit-card';
import CardPreview from './CardPreview';

const panel = 'rounded-2xl border border-white/10 bg-[#080c0b] p-6 sm:p-8';
const button = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand disabled:opacity-50';
const chip = (active: boolean) => `rounded-lg border px-3 py-2 text-xs font-semibold transition ${active ? 'border-brand bg-brand/15 text-brand' : 'border-white/15 text-slate-300 hover:border-white/35'}`;

export default function ShareWorkout({
  a, title, setTitle, options, setOptions, exporting, canShare, hasFitBytes, notice, copiedKey,
  onImage, onShare, onCopy, onFit, onJson, onBackground, onClearBackground,
}: {
  a: Analysis; title: string; setTitle: (value: string) => void;
  options: Required<Omit<CardOptions, 'backgroundUrl'>> & { backgroundUrl: string | null };
  setOptions: (next: (prev: Required<Omit<CardOptions, 'backgroundUrl'>> & { backgroundUrl: string | null }) => Required<Omit<CardOptions, 'backgroundUrl'>> & { backgroundUrl: string | null }) => void;
  exporting: boolean; canShare: boolean; hasFitBytes: boolean; notice?: string; copiedKey?: 'title' | 'description' | null;
  onImage: () => void; onShare: () => void; onCopy: (value: string, label: string) => void;
  onFit: () => void; onJson: () => void; onBackground: (file: File | undefined) => void; onClearBackground: () => void;
}) {
  const photoInput = useRef<HTMLInputElement>(null);
  const descOpts = { unit: options.unit, showHr: options.showHr, showPace: options.showPace };

  return <section className="grid min-w-0 grid-cols-1 items-start gap-7 lg:grid-cols-2">
    <div className="min-w-0 space-y-5">
      <CardPreview analysis={a} title={title} options={options} />

      <div className="rounded-2xl border border-white/10 bg-[#080c0b] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Card format</span>
          <div className="flex flex-wrap gap-2">
            {([['feed', '4:5 Feed'], ['story', '9:16 Story'], ['transparent', 'Overlay PNG']] as [CardFormat, string][]).map(([fmt, lbl]) => (
              <button key={fmt} type="button" aria-pressed={options.format === fmt} onClick={() => setOptions(o => ({ ...o, format: fmt }))} className={chip(options.format === fmt)}>{lbl}</button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Units &amp; metrics</span>
          <div className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={options.unit === 'km'} onClick={() => setOptions(o => ({ ...o, unit: o.unit === 'km' ? 'mi' : 'km' }))} className={chip(true)}>
              Pace: /{options.unit}
            </button>
            {a.nativeHr !== null && (
              <button type="button" aria-pressed={options.showHr} onClick={() => setOptions(o => ({ ...o, showHr: !o.showHr }))} className={chip(options.showHr)}>
                Heart rate {options.showHr ? 'On' : 'Hidden'}
              </button>
            )}
            {a.pace !== null && (
              <button type="button" aria-pressed={options.showPace} onClick={() => setOptions(o => ({ ...o, showPace: !o.showPace }))} className={chip(options.showPace)}>
                Run pace {options.showPace ? 'On' : 'Hidden'}
              </button>
            )}
          </div>
        </div>

        {options.format !== 'transparent' && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Background photo</span>
            <div className="flex flex-wrap gap-2">
              <input ref={photoInput} type="file" accept="image/*" className="sr-only" aria-label="Choose a local background photo" onChange={e => onBackground(e.target.files?.[0])} />
              <button type="button" onClick={() => photoInput.current?.click()} className={chip(Boolean(options.backgroundUrl))}>
                <span className="inline-flex items-center gap-1.5"><Upload size={13} />{options.backgroundUrl ? 'Change photo' : 'Use your photo'}</span>
              </button>
              {options.backgroundUrl && (
                <button type="button" onClick={() => { if (photoInput.current) photoInput.current.value = ''; onClearBackground(); }} className={chip(false)}>
                  <span className="inline-flex items-center gap-1"><X size={13} />Reset</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button className={`${button} flex-1 !border-brand !bg-brand !text-black`} disabled={exporting} onClick={onImage}>
          <ImageIcon size={19} />{exporting ? 'Generating…' : 'Download Strava card'}
        </button>
        {canShare && (
          <button className={`${button} sm:w-auto`} disabled={exporting} onClick={onShare}>
            <Share2 size={18} />Share PNG
          </button>
        )}
      </div>
      <p className="text-center text-sm text-slate-400">No route or heart-rate trace in the card. Custom photos stay in your browser.</p>
    </div>

    <div className="min-w-0 space-y-6">
      <div className={panel}>
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand">Prepare for Strava</p>
        <h3 className="mb-6 text-2xl font-semibold">Your workout, ready to share.</h3>
        {notice && <p aria-hidden="true" className="mb-5 rounded-lg border border-brand/25 bg-brand/5 p-3.5 text-sm text-brand">{notice}</p>}
        <label htmlFor="workout-title" className="mb-2 block text-sm text-slate-400">Activity title</label>
        <input id="workout-title" value={title} maxLength={200} onChange={e => setTitle(e.target.value)} onBlur={() => setTitle(brandedTitle(title))} className="mb-4 w-full rounded-lg border border-white/20 bg-black p-3 text-base focus:outline-brand" />
        <button className={`${button} ${copiedKey === 'title' ? '!border-brand !text-brand' : ''}`} onClick={() => onCopy(brandedTitle(title), 'Title')}><Copy size={17} />{copiedKey === 'title' ? 'Title copied ✓' : 'Copy title'}</button>
        <label htmlFor="strava-text" className="mb-2 mt-7 block text-sm text-slate-400">Description · all recorded stations</label>
        <textarea id="strava-text" readOnly value={stravaDescription({ ...a, title: brandedTitle(title) }, descOpts)} rows={9} className="mb-4 w-full rounded-lg border border-white/15 bg-black p-4 text-sm leading-relaxed text-slate-300" />
        <button className={`${button} ${copiedKey === 'description' ? '!border-brand !text-brand' : ''}`} onClick={() => onCopy(stravaDescription({ ...a, title: brandedTitle(title) }, descOpts), 'Description')}><Copy size={17} />{copiedKey === 'description' ? 'Description copied ✓' : 'Copy description'}</button>
      </div>
      <div className={panel}>
        <h3 className="mb-5 text-xl font-semibold">Publish it your way.</h3>
        <ol className="list-decimal space-y-4 pl-5 text-base leading-relaxed text-slate-300">
          <li>If Garmin already synced this workout, edit that activity in Strava. Otherwise, upload the original FIT.</li>
          <li>Paste your title and description. Attach the downloaded PNG as an activity photo.</li>
          <li>For HYROX, switch the activity to Hybrid Racing in Strava and choose the appropriate workout type.</li>
        </ol>
        <a href="https://www.strava.com/upload/select" target="_blank" rel="noreferrer" className={`${button} mt-6 !border-[#fc4c02] !bg-[#fc4c02] !text-white`}>Open Strava file upload</a>
        <p className="mt-4 text-sm leading-relaxed text-slate-400">You review and publish in Strava. Uploading an already synced activity can be rejected as a duplicate.</p>
      </div>
      <div className={panel}>
        <h3 className="mb-4 text-lg font-semibold">Keep your data</h3>
        <div className="flex flex-wrap gap-3">
          {hasFitBytes && <button className={button} onClick={onFit}><Download size={17} />Original FIT</button>}
          <button className={button} onClick={onJson}><Download size={17} />Full report JSON</button>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-400">{hasFitBytes ? 'The FIT bytes are unchanged. The report includes every measurement and source label.' : 'Full normalized JSON of the preview report.'}</p>
      </div>
    </div>
  </section>;
}
