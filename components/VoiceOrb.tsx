'use client';

import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, useState } from 'react';

type OrbState = 'inactive' | 'connecting' | 'listening' | 'speaking';

interface Props {
  onActiveChange?: (active: boolean) => void;
}

export default function VoiceOrb({ onActiveChange }: Props) {
  const t = useTranslations('Hero');
  const [state, setState]           = useState<OrbState>('inactive');
  const [transcript, setTranscript] = useState('');
  const [error, setError]           = useState('');
  const vapiRef = useRef<any>(null);

  const setStateAndNotify = (s: OrbState) => {
    setState(s);
    onActiveChange?.(s !== 'inactive');
  };

  const getOrbClass = () => {
    switch (state) {
      case 'listening':  return 'animate-orb-listening bg-saffron/10 shadow-[0_0_40px_rgba(228,91,26,0.3)]';
      case 'speaking':   return 'animate-orb-pulse bg-saffron/10 shadow-[0_0_40px_rgba(228,91,26,0.25)]';
      case 'connecting': return 'bg-transparent';
      default:           return 'bg-transparent hover:scale-110';
    }
  };

  const startSession = useCallback(async () => {
    if (state !== 'inactive') return;
    setError('');
    setStateAndNotify('connecting');
    try {
      const publicKey  = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY;
      const assistantId = process.env.NEXT_PUBLIC_VAPI_GYANA_ID;

      if (!publicKey || !assistantId) {
        // Demo mode — no keys configured
        setTimeout(() => setStateAndNotify('listening'), 800);
        setTimeout(() => { setTranscript('ॐ Namaste. I am Gyana, your Dharmic guide. How may I serve you today?'); setStateAndNotify('speaking'); }, 2000);
        setTimeout(() => { setStateAndNotify('inactive'); setTranscript(''); }, 6000);
        return;
      }

      const { default: Vapi } = await import('@vapi-ai/web');
      const vapi = new Vapi(publicKey);
      vapiRef.current = vapi;

      vapi.on('call-start',   () => setStateAndNotify('listening'));
      vapi.on('speech-start', () => setStateAndNotify('speaking'));
      vapi.on('speech-end',   () => setStateAndNotify('listening'));
      vapi.on('call-end',     () => { setStateAndNotify('inactive'); setTranscript(''); vapiRef.current = null; });
      vapi.on('error',        (e: any) => {
        console.error('[Vapi error]', e);
        setError(e?.message || 'Connection failed. Please try again.');
        setStateAndNotify('inactive');
      });
      vapi.on('message', (msg: any) => {
        if (msg?.type === 'transcript' && msg?.transcript) setTranscript(msg.transcript);
      });

      await vapi.start(assistantId);
    } catch (e: any) {
      console.error('[VoiceOrb startSession]', e);
      setError(e?.message || 'Could not start voice session. Check microphone permissions.');
      setStateAndNotify('inactive');
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  const endSession = useCallback(() => {
    vapiRef.current?.stop();
    setStateAndNotify('inactive');
    setTranscript('');
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { return () => { vapiRef.current?.stop(); }; }, []);

  const statusText = {
    inactive:   t('cta'),
    connecting: 'Connecting...',
    listening:  'Listening...',
    speaking:   'Gyana is speaking...',
  }[state];

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative flex items-center justify-center">
        {state === 'inactive' && (
          <>
            <span className="absolute orb-round w-32 h-32 border border-maroon/10 animate-[ping_3s_ease-in-out_infinite] pointer-events-none" />
            <span className="absolute orb-round w-44 h-44 border border-gold/5 animate-[ping_3s_ease-in-out_1.2s_infinite] pointer-events-none" />
          </>
        )}

        <button
          onClick={state === 'inactive' ? startSession : endSession}
          className={`orb-round w-20 h-20 flex items-center justify-center transition-all duration-500 cursor-pointer relative ${getOrbClass()}`}
          aria-label={statusText}
        >
          {(state === 'inactive' || state === 'connecting') && (
            <span className={`transition-opacity duration-300 ${state === 'connecting' ? 'opacity-40' : 'opacity-100'}`}>
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
                <rect x="9" y="2" width="6" height="11" rx="3" fill="#8B1A1A" />
                <path d="M5 10a7 7 0 0 0 14 0" stroke="#8B1A1A" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="12" y1="17" x2="12" y2="21" stroke="#8B1A1A" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="8.5" y1="21" x2="15.5" y2="21" stroke="#8B1A1A" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
          )}

          {state === 'connecting' && (
            <span className="absolute inset-0 orb-round border-2 border-t-maroon border-transparent animate-spin" />
          )}

          {(state === 'listening' || state === 'speaking') && (
            <div className="flex gap-[4px] items-end h-6">
              {[1,2,3,4,5].map(i => (
                <div key={i} className="w-[3px] bg-maroon rounded-full"
                  style={{ height:`${14 + Math.random()*10}px`, animation:`orbPulse ${0.4+i*0.1}s ease-in-out infinite` }} />
              ))}
            </div>
          )}
        </button>
      </div>

      <p className="text-sm font-serif italic text-gold/80 tracking-wide">{statusText}</p>

      <div className="h-20 w-72 flex items-center justify-center text-center">
        {error ? (
          <p className="font-sans text-saffron text-xs leading-relaxed">{error}</p>
        ) : transcript ? (
          <p className="font-serif italic text-brown-600 text-sm leading-relaxed animate-fade-in">{transcript}</p>
        ) : null}
      </div>

      {state !== 'inactive' && (
        <button
          onClick={endSession}
          className="border border-saffron text-saffron text-xs font-sans uppercase tracking-widest px-6 py-2 hover:bg-saffron hover:text-bg transition-colors"
        >
          End Conversation
        </button>
      )}
    </div>
  );
}
