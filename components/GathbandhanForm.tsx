'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

const RASHIS = [
  'मेष (Mesh — Aries)', 'वृषभ (Vrishabh — Taurus)', 'मिथुन (Mithun — Gemini)',
  'कर्क (Kark — Cancer)', 'सिंह (Singh — Leo)', 'कन्या (Kanya — Virgo)',
  'तुला (Tula — Libra)', 'वृश्चिक (Vrishchik — Scorpio)', 'धनु (Dhanu — Sagittarius)',
  'मकर (Makar — Capricorn)', 'कुम्भ (Kumbh — Aquarius)', 'मीन (Meen — Pisces)',
];

const NAKSHATRAS = [
  'अश्विनी (Ashwini)', 'भरणी (Bharani)', 'कृत्तिका (Krittika)', 'रोहिणी (Rohini)',
  'मृगशिरा (Mrigashira)', 'आर्द्रा (Ardra)', 'पुनर्वसु (Punarvasu)', 'पुष्य (Pushya)',
  'आश्लेषा (Ashlesha)', 'मघा (Magha)', 'पूर्वा फाल्गुनी (Purva Phalguni)',
  'उत्तरा फाल्गुनी (Uttara Phalguni)', 'हस्त (Hasta)', 'चित्रा (Chitra)',
  'स्वाति (Swati)', 'विशाखा (Vishakha)', 'अनुराधा (Anuradha)', 'ज्येष्ठा (Jyeshtha)',
  'मूल (Mula)', 'पूर्वाषाढा (Purva Ashadha)', 'उत्तराषाढा (Uttara Ashadha)',
  'श्रवण (Shravana)', 'धनिष्ठा (Dhanishtha)', 'शतभिषा (Shatabhisha)',
  'पूर्वभाद्रपद (Purva Bhadrapada)', 'उत्तरभाद्रपद (Uttara Bhadrapada)', 'रेवती (Revati)',
];

const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa',
  'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
  'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi', 'Other / Outside India',
];

type FormData = {
  gender: string; fullName: string; dob: string; timeOfBirth: string;
  placeOfBirth: string; currentCity: string; state: string; mobile: string; email: string;
  gotra: string; kuldevi: string; rashi: string; nakshatra: string; lagna: string;
  charan: string; manglik: string; varna: string; jati: string; sampraday: string;
  motherTongue: string; originState: string; familyType: string; fatherName: string;
  fatherOccupation: string; motherName: string; motherOccupation: string;
  brothers: string; sisters: string; education: string; fieldOfStudy: string;
  occupation: string; income: string; diet: string; smoking: string; drinking: string;
  dailyPuja: string; vrat: string; ishtaDev: string; spiritualPractices: string[];
  pilgrimages: string; height: string; prefAgeMin: string; prefAgeMax: string;
  prefState: string; additionalInfo: string;
};

const empty: FormData = {
  gender: '', fullName: '', dob: '', timeOfBirth: '', placeOfBirth: '', currentCity: '',
  state: '', mobile: '', email: '', gotra: '', kuldevi: '', rashi: '', nakshatra: '',
  lagna: '', charan: '', manglik: '', varna: '', jati: '', sampraday: '', motherTongue: '',
  originState: '', familyType: '', fatherName: '', fatherOccupation: '', motherName: '',
  motherOccupation: '', brothers: '', sisters: '', education: '', fieldOfStudy: '',
  occupation: '', income: '', diet: '', smoking: '', drinking: '', dailyPuja: '', vrat: '',
  ishtaDev: '', spiritualPractices: [], pilgrimages: '', height: '', prefAgeMin: '',
  prefAgeMax: '', prefState: '', additionalInfo: '',
};

const inputCls = 'w-full border border-gold/25 bg-white/70 px-4 py-3 font-sans text-sm text-espresso focus:outline-none focus:border-maroon/50 transition-colors';
const selectCls = inputCls + ' appearance-none cursor-pointer';

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-sans text-xs uppercase tracking-[0.15em] text-brown-400">
        {label}{required && <span className="text-maroon ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}

function SectionHead({ title, subtitle, shloka, meaning }: { title: string; subtitle: string; shloka: string; meaning: string }) {
  return (
    <div className="mb-2">
      <h2 className="font-display text-2xl md:text-3xl text-espresso mb-2">{title}</h2>
      <p className="font-sans text-sm text-brown-400 mb-5">{subtitle}</p>
      <div className="border-l-2 border-gold/40 pl-4 py-1">
        <p className="font-display italic text-maroon/70 text-base">{shloka}</p>
        <p className="font-sans text-xs text-brown-400 mt-0.5">{meaning}</p>
      </div>
    </div>
  );
}

export default function GathbandhanForm() {
  const t = useTranslations('GathbandhanForm');
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(empty);
  const [submitted, setSubmitted] = useState(false);

  // Translated dynamic arrays
  const genderOptions   = t.raw('options.gender')    as string[];
  const charanOptions   = t.raw('options.charan')    as string[];
  const varnaOptions    = t.raw('options.varna')     as string[];
  const sampradayOptions= t.raw('options.sampraday') as string[];
  const deityOptions    = t.raw('options.deities')   as string[];
  const practiceOptions = t.raw('options.practices') as string[];
  const eduOptions      = t.raw('options.education') as string[];
  const incomeOptions   = t.raw('options.income')    as string[];
  const dietOptions     = t.raw('options.diet')      as string[];
  const habitOptions    = t.raw('options.habit')     as string[];
  const pujaOptions     = t.raw('options.puja')      as string[];
  const familyOptions   = t.raw('options.familyType')as string[];

  const STEPS = [
    { num: 1, label: t('steps.s1.label'), sub: t('steps.s1.sub') },
    { num: 2, label: t('steps.s2.label'), sub: t('steps.s2.sub') },
    { num: 3, label: t('steps.s3.label'), sub: t('steps.s3.sub') },
    { num: 4, label: t('steps.s4.label'), sub: t('steps.s4.sub') },
    { num: 5, label: t('steps.s5.label'), sub: t('steps.s5.sub') },
    { num: 6, label: t('steps.s6.label'), sub: t('steps.s6.sub') },
    { num: 7, label: t('steps.s7.label'), sub: t('steps.s7.sub') },
  ];

  const set = (field: keyof FormData, value: string) =>
    setData(prev => ({ ...prev, [field]: value }));

  const togglePractice = (p: string) =>
    setData(prev => ({
      ...prev,
      spiritualPractices: prev.spiritualPractices.includes(p)
        ? prev.spiritualPractices.filter(x => x !== p)
        : [...prev.spiritualPractices, p],
    }));

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 py-24">
        <div className="text-6xl mb-6 text-maroon font-display">ॐ</div>
        <h2 className="font-display text-3xl text-maroon mb-4">{t('success.title')}</h2>
        <p className="font-display font-light text-brown-600 text-xl max-w-xl mb-3">{t('success.subtitle')}</p>
        <p className="font-sans text-sm text-brown-400 max-w-md">{t('success.desc')}</p>
        <p className="font-display italic text-maroon/60 mt-8 text-sm">{t('success.shloka')}</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">

      {/* Step indicator */}
      <div className="mb-12">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-5 left-0 right-0 h-px bg-gold/20 z-0" />
          {STEPS.map(s => (
            <button key={s.num} type="button" onClick={() => setStep(s.num)} className="relative z-10 flex flex-col items-center gap-1.5 group">
              <div className={`w-10 h-10 flex items-center justify-center border transition-all duration-300 font-sans text-xs font-semibold ${
                step === s.num ? 'bg-maroon text-white border-maroon'
                : step > s.num ? 'bg-gold/20 border-gold/40 text-maroon'
                : 'bg-white border-gold/25 text-brown-400'}`}>
                {step > s.num ? '✓' : s.num}
              </div>
              <span className={`hidden md:block font-display text-[0.65rem] text-center leading-tight ${step === s.num ? 'text-maroon' : 'text-brown-400'}`}>
                {s.label}<br /><span className="text-[0.55rem] text-brown-300 not-italic">{s.sub}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">

        {/* ─── Step 1: Identity ─── */}
        {step === 1 && (
          <div className="space-y-6">
            <SectionHead title={t('s1.title')} subtitle={t('s1.subtitle')} shloka={t('s1.shloka')} meaning={t('s1.meaning')} />
            <Field label={t('s1.genderLabel')} required>
              <div className="grid grid-cols-2 gap-4">
                {genderOptions.map(opt => (
                  <label key={opt} className={`flex items-center gap-3 border px-4 py-4 cursor-pointer transition-all duration-200 ${data.gender === opt ? 'border-maroon bg-maroon/5' : 'border-gold/25 bg-white/60'}`}>
                    <input type="radio" name="gender" value={opt} checked={data.gender === opt} onChange={e => set('gender', e.target.value)} className="accent-maroon" />
                    <span className="font-display text-espresso text-sm">{opt}</span>
                  </label>
                ))}
              </div>
            </Field>
            <div className="grid md:grid-cols-2 gap-6">
              <Field label={t('s1.fullName')} required>
                <input className={inputCls} value={data.fullName} onChange={e => set('fullName', e.target.value)} placeholder={t('s1.fullNamePh')} />
              </Field>
              <Field label={t('s1.mobile')}>
                <input className={inputCls} type="tel" value={data.mobile} onChange={e => set('mobile', e.target.value)} placeholder={t('s1.mobilePh')} />
              </Field>
              <Field label={t('s1.email')}>
                <input className={inputCls} type="email" value={data.email} onChange={e => set('email', e.target.value)} placeholder={t('s1.emailPh')} />
              </Field>
              <Field label={t('s1.height')}>
                <input className={inputCls} value={data.height} onChange={e => set('height', e.target.value)} placeholder={t('s1.heightPh')} />
              </Field>
            </div>
          </div>
        )}

        {/* ─── Step 2: Birth Details ─── */}
        {step === 2 && (
          <div className="space-y-6">
            <SectionHead title={t('s2.title')} subtitle={t('s2.subtitle')} shloka={t('s2.shloka')} meaning={t('s2.meaning')} />
            <div className="grid md:grid-cols-2 gap-6">
              <Field label={t('s2.dob')} required>
                <input className={inputCls} type="date" value={data.dob} onChange={e => set('dob', e.target.value)} />
              </Field>
              <Field label={t('s2.tob')} required>
                <input className={inputCls} type="time" value={data.timeOfBirth} onChange={e => set('timeOfBirth', e.target.value)} />
                <span className="text-[0.65rem] text-brown-400">{t('s2.tobNote')}</span>
              </Field>
              <Field label={t('s2.pob')} required>
                <input className={inputCls} value={data.placeOfBirth} onChange={e => set('placeOfBirth', e.target.value)} placeholder={t('s2.pobPh')} />
              </Field>
              <Field label={t('s2.state')}>
                <select className={selectCls} value={data.state} onChange={e => set('state', e.target.value)}>
                  <option value="">{t('s2.stateDefault')}</option>
                  {STATES.map(s => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field label={t('s2.city')}>
                <input className={inputCls} value={data.currentCity} onChange={e => set('currentCity', e.target.value)} placeholder={t('s2.cityPh')} />
              </Field>
            </div>
          </div>
        )}

        {/* ─── Step 3: Kundali & Gotra ─── */}
        {step === 3 && (
          <div className="space-y-6">
            <SectionHead title={t('s3.title')} subtitle={t('s3.subtitle')} shloka={t('s3.shloka')} meaning={t('s3.meaning')} />
            <div className="grid md:grid-cols-2 gap-6">
              <Field label={t('s3.gotra')} required>
                <input className={inputCls} value={data.gotra} onChange={e => set('gotra', e.target.value)} placeholder={t('s3.gotraPh')} />
                <span className="text-[0.65rem] text-brown-400">{t('s3.gotraNote')}</span>
              </Field>
              <Field label={t('s3.kuldevi')}>
                <input className={inputCls} value={data.kuldevi} onChange={e => set('kuldevi', e.target.value)} placeholder={t('s3.kuldeviPh')} />
              </Field>
              <Field label={t('s3.rashi')} required>
                <select className={selectCls} value={data.rashi} onChange={e => set('rashi', e.target.value)}>
                  <option value="">{t('s3.rashiDefault')}</option>
                  {RASHIS.map(r => <option key={r}>{r}</option>)}
                </select>
              </Field>
              <Field label={t('s3.nakshatra')} required>
                <select className={selectCls} value={data.nakshatra} onChange={e => set('nakshatra', e.target.value)}>
                  <option value="">{t('s3.nakshatraDefault')}</option>
                  {NAKSHATRAS.map(n => <option key={n}>{n}</option>)}
                </select>
              </Field>
              <Field label={t('s3.charan')}>
                <select className={selectCls} value={data.charan} onChange={e => set('charan', e.target.value)}>
                  <option value="">{t('s3.charanDefault')}</option>
                  {charanOptions.map(c => <option key={c}>{c}</option>)}
                </select>
              </Field>
              <Field label={t('s3.lagna')}>
                <select className={selectCls} value={data.lagna} onChange={e => set('lagna', e.target.value)}>
                  <option value="">{t('s3.lagnaDefault')}</option>
                  {RASHIS.map(r => <option key={r}>{r}</option>)}
                </select>
              </Field>
              <Field label={t('s3.manglik')} required>
                <div className="grid grid-cols-3 gap-3">
                  {['Non-Manglik', 'Manglik', 'Anshik Manglik'].map((opt, i) => {
                    const keys = ['nonManglik', 'manglikOpt', 'anshikManglik'] as const;
                    return (
                      <label key={opt} className={`flex items-center gap-2 border px-3 py-3 cursor-pointer text-sm transition-all duration-200 ${data.manglik === opt ? 'border-maroon bg-maroon/5 text-maroon' : 'border-gold/25 bg-white/60 text-brown-400'}`}>
                        <input type="radio" name="manglik" value={opt} checked={data.manglik === opt} onChange={e => set('manglik', e.target.value)} className="accent-maroon" />
                        {t(`s3.${keys[i]}`)}
                      </label>
                    );
                  })}
                </div>
              </Field>
            </div>
            <div className="border border-gold/20 bg-amber-50/40 px-5 py-4 text-xs font-sans text-brown-500 leading-relaxed">
              <span className="font-semibold text-maroon/80">Note: </span>{t('s3.note')}
            </div>
          </div>
        )}

        {/* ─── Step 4: Family & Heritage ─── */}
        {step === 4 && (
          <div className="space-y-6">
            <SectionHead title={t('s4.title')} subtitle={t('s4.subtitle')} shloka={t('s4.shloka')} meaning={t('s4.meaning')} />
            <div className="grid md:grid-cols-2 gap-6">
              <Field label={t('s4.varna')} required>
                <select className={selectCls} value={data.varna} onChange={e => set('varna', e.target.value)}>
                  <option value="">{t('s4.varnaDefault')}</option>
                  {varnaOptions.map(v => <option key={v}>{v}</option>)}
                </select>
              </Field>
              <Field label={t('s4.jati')}>
                <input className={inputCls} value={data.jati} onChange={e => set('jati', e.target.value)} placeholder={t('s4.jatiPh')} />
              </Field>
              <Field label={t('s4.sampraday')}>
                <select className={selectCls} value={data.sampraday} onChange={e => set('sampraday', e.target.value)}>
                  <option value="">{t('s4.sampradayDefault')}</option>
                  {sampradayOptions.map(s => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field label={t('s4.motherTongue')}>
                <input className={inputCls} value={data.motherTongue} onChange={e => set('motherTongue', e.target.value)} placeholder={t('s4.motherTonguePh')} />
              </Field>
              <Field label={t('s4.originState')}>
                <select className={selectCls} value={data.originState} onChange={e => set('originState', e.target.value)}>
                  <option value="">{t('s2.stateDefault')}</option>
                  {STATES.map(s => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field label={t('s4.familyType')}>
                <div className="grid grid-cols-2 gap-3">
                  {familyOptions.map(opt => (
                    <label key={opt} className={`flex items-center gap-2 border px-3 py-3 cursor-pointer text-sm transition-all ${data.familyType === opt ? 'border-maroon bg-maroon/5 text-maroon' : 'border-gold/25 bg-white/60 text-brown-400'}`}>
                      <input type="radio" name="familyType" value={opt} checked={data.familyType === opt} onChange={e => set('familyType', e.target.value)} className="accent-maroon" />
                      {opt}
                    </label>
                  ))}
                </div>
              </Field>
            </div>
            <div className="grid md:grid-cols-2 gap-6 pt-2">
              <Field label={t('s4.fatherName')}>
                <input className={inputCls} value={data.fatherName} onChange={e => set('fatherName', e.target.value)} placeholder={t('s4.fatherNamePh')} />
              </Field>
              <Field label={t('s4.fatherOcc')}>
                <input className={inputCls} value={data.fatherOccupation} onChange={e => set('fatherOccupation', e.target.value)} placeholder={t('s4.fatherOccPh')} />
              </Field>
              <Field label={t('s4.motherName')}>
                <input className={inputCls} value={data.motherName} onChange={e => set('motherName', e.target.value)} placeholder={t('s4.motherNamePh')} />
              </Field>
              <Field label={t('s4.motherOcc')}>
                <input className={inputCls} value={data.motherOccupation} onChange={e => set('motherOccupation', e.target.value)} placeholder={t('s4.motherOccPh')} />
              </Field>
              <Field label={t('s4.brothers')}>
                <input className={inputCls} type="number" min="0" value={data.brothers} onChange={e => set('brothers', e.target.value)} placeholder="0" />
              </Field>
              <Field label={t('s4.sisters')}>
                <input className={inputCls} type="number" min="0" value={data.sisters} onChange={e => set('sisters', e.target.value)} placeholder="0" />
              </Field>
            </div>
          </div>
        )}

        {/* ─── Step 5: Education & Career ─── */}
        {step === 5 && (
          <div className="space-y-6">
            <SectionHead title={t('s5.title')} subtitle={t('s5.subtitle')} shloka={t('s5.shloka')} meaning={t('s5.meaning')} />
            <div className="grid md:grid-cols-2 gap-6">
              <Field label={t('s5.eduLevel')} required>
                <select className={selectCls} value={data.education} onChange={e => set('education', e.target.value)}>
                  <option value="">{t('s5.eduDefault')}</option>
                  {eduOptions.map(e => <option key={e}>{e}</option>)}
                </select>
              </Field>
              <Field label={t('s5.fieldOfStudy')}>
                <input className={inputCls} value={data.fieldOfStudy} onChange={e => set('fieldOfStudy', e.target.value)} placeholder={t('s5.fieldPh')} />
              </Field>
              <Field label={t('s5.occupation')} required>
                <input className={inputCls} value={data.occupation} onChange={e => set('occupation', e.target.value)} placeholder={t('s5.occupationPh')} />
              </Field>
              <Field label={t('s5.income')}>
                <select className={selectCls} value={data.income} onChange={e => set('income', e.target.value)}>
                  <option value="">{t('s5.incomeDefault')}</option>
                  {incomeOptions.map(i => <option key={i}>{i}</option>)}
                </select>
              </Field>
            </div>
          </div>
        )}

        {/* ─── Step 6: Lifestyle & Dharma ─── */}
        {step === 6 && (
          <div className="space-y-6">
            <SectionHead title={t('s6.title')} subtitle={t('s6.subtitle')} shloka={t('s6.shloka')} meaning={t('s6.meaning')} />
            <div className="grid md:grid-cols-2 gap-6">
              <Field label={t('s6.diet')} required>
                <div className="space-y-2">
                  {dietOptions.map(opt => (
                    <label key={opt} className={`flex items-center gap-3 border px-4 py-2.5 cursor-pointer text-sm transition-all ${data.diet === opt ? 'border-maroon bg-maroon/5 text-maroon' : 'border-gold/20 bg-white/50 text-brown-500'}`}>
                      <input type="radio" name="diet" value={opt} checked={data.diet === opt} onChange={e => set('diet', e.target.value)} className="accent-maroon" />
                      {opt}
                    </label>
                  ))}
                </div>
              </Field>
              <div className="space-y-4">
                <Field label={t('s6.smoking')}>
                  <select className={selectCls} value={data.smoking} onChange={e => set('smoking', e.target.value)}>
                    <option value="">{t('s6.habitDefault')}</option>
                    {habitOptions.map(h => <option key={h}>{h}</option>)}
                  </select>
                </Field>
                <Field label={t('s6.drinking')}>
                  <select className={selectCls} value={data.drinking} onChange={e => set('drinking', e.target.value)}>
                    <option value="">{t('s6.habitDefault')}</option>
                    {habitOptions.map(h => <option key={h}>{h}</option>)}
                  </select>
                </Field>
                <Field label={t('s6.puja')}>
                  <div className="flex gap-4">
                    {pujaOptions.map(opt => (
                      <label key={opt} className={`flex items-center gap-2 border px-3 py-2.5 cursor-pointer text-sm flex-1 justify-center transition-all ${data.dailyPuja === opt ? 'border-maroon bg-maroon/5 text-maroon' : 'border-gold/20 bg-white/50 text-brown-400'}`}>
                        <input type="radio" name="dailyPuja" value={opt} checked={data.dailyPuja === opt} onChange={e => set('dailyPuja', e.target.value)} className="accent-maroon" />
                        {opt}
                      </label>
                    ))}
                  </div>
                </Field>
                <Field label={t('s6.vrat')}>
                  <input className={inputCls} value={data.vrat} onChange={e => set('vrat', e.target.value)} placeholder={t('s6.vratPh')} />
                </Field>
              </div>
            </div>
            <Field label={t('s6.ishtaDev')}>
              <select className={selectCls} value={data.ishtaDev} onChange={e => set('ishtaDev', e.target.value)}>
                <option value="">{t('s6.ishtaDefault')}</option>
                {deityOptions.map(d => <option key={d}>{d}</option>)}
              </select>
            </Field>
            <Field label={t('s6.practices')}>
              <div className="grid sm:grid-cols-2 gap-2">
                {practiceOptions.map(p => (
                  <label key={p} className={`flex items-center gap-3 border px-4 py-2.5 cursor-pointer text-sm transition-all ${data.spiritualPractices.includes(p) ? 'border-maroon bg-maroon/5 text-maroon' : 'border-gold/20 bg-white/50 text-brown-500'}`}>
                    <input type="checkbox" checked={data.spiritualPractices.includes(p)} onChange={() => togglePractice(p)} className="accent-maroon" />
                    {p}
                  </label>
                ))}
              </div>
            </Field>
            <Field label={t('s6.pilgrimages')}>
              <input className={inputCls} value={data.pilgrimages} onChange={e => set('pilgrimages', e.target.value)} placeholder={t('s6.pilgrimagesPh')} />
            </Field>
          </div>
        )}

        {/* ─── Step 7: Preferences ─── */}
        {step === 7 && (
          <div className="space-y-6">
            <SectionHead title={t('s7.title')} subtitle={t('s7.subtitle')} shloka={t('s7.shloka')} meaning={t('s7.meaning')} />
            <div className="grid md:grid-cols-2 gap-6">
              <Field label={t('s7.ageMin')}>
                <input className={inputCls} type="number" min="18" value={data.prefAgeMin} onChange={e => set('prefAgeMin', e.target.value)} placeholder={t('s7.ageMinPh')} />
              </Field>
              <Field label={t('s7.ageMax')}>
                <input className={inputCls} type="number" min="18" value={data.prefAgeMax} onChange={e => set('prefAgeMax', e.target.value)} placeholder={t('s7.ageMaxPh')} />
              </Field>
              <Field label={t('s7.prefState')}>
                <select className={selectCls} value={data.prefState} onChange={e => set('prefState', e.target.value)}>
                  <option value="">{t('s7.prefStateDefault')}</option>
                  {STATES.map(s => <option key={s}>{s}</option>)}
                </select>
              </Field>
            </div>
            <Field label={t('s7.additional')}>
              <textarea className={inputCls + ' min-h-[120px] resize-y'} value={data.additionalInfo} onChange={e => set('additionalInfo', e.target.value)} placeholder={t('s7.additionalPh')} />
            </Field>
            <div className="border border-gold/20 bg-amber-50/40 px-5 py-4 text-xs font-sans text-brown-500 leading-relaxed">
              {t('s7.promise')}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between pt-6 border-t border-gold/20">
          {step > 1 ? (
            <button type="button" onClick={() => setStep(s => s - 1)}
              className="font-sans text-xs uppercase tracking-[0.2em] px-8 py-3 border border-gold/30 text-brown-400 hover:border-maroon/40 hover:text-maroon transition-all duration-200">
              {t('nav.prev')}
            </button>
          ) : <div />}

          {step < STEPS.length ? (
            <button type="button" onClick={() => setStep(s => s + 1)}
              className="font-sans text-xs uppercase tracking-[0.2em] px-10 py-3 text-white transition-all duration-300"
              style={{ background: 'linear-gradient(135deg, #8B1A1A, #C0393A)' }}>
              {t('nav.next')}
            </button>
          ) : (
            <button type="submit"
              className="font-sans text-xs uppercase tracking-[0.2em] px-10 py-3 text-white transition-all duration-300 hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #8B1A1A, #C0393A)' }}>
              {t('nav.submit')}
            </button>
          )}
        </div>

      </form>
    </div>
  );
}
