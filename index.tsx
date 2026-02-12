import React, { useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';

// --- Icons ---
const Icons = {
  Whatsapp: () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  ),
  Check: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  Star: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#F59E0B" stroke="#F59E0B" strokeWidth="2">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  ),
  ChevronDown: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9"/>
    </svg>
  ),
  ChevronUp: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="18 15 12 9 6 15"/>
    </svg>
  ),
  Rocket: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
      <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
    </svg>
  ),
  Brain: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/>
      <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/>
    </svg>
  ),
  Palette: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="13.5" cy="6.5" r=".5"/>
      <circle cx="17.5" cy="10.5" r=".5"/>
      <circle cx="8.5" cy="7.5" r=".5"/>
      <circle cx="6.5" cy="12.5" r=".5"/>
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>
    </svg>
  ),
  Shield: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  ),
  Code: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6"/>
      <polyline points="8 6 2 12 8 18"/>
    </svg>
  ),
  Video: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="23 7 16 12 23 17 23 7"/>
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
    </svg>
  ),
  Clock: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  )
};

// --- Components ---

const FaqItem = ({ title, children, isOpen, onClick }: { title: string; children?: React.ReactNode; isOpen: boolean; onClick: () => void }) => (
  <div style={{ borderBottom: '1px solid #E2E8F0' }}>
    <div 
      onClick={onClick} 
      style={{ padding: '16px 0', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: '600', color: '#1E293B' }}
    >
      {title}
      {isOpen ? <Icons.ChevronUp /> : <Icons.ChevronDown />}
    </div>
    {isOpen && <div style={{ paddingBottom: '16px', color: '#475569', fontSize: '0.95rem' }}>{children}</div>}
  </div>
);

const TestimonialCard = ({ quote, author, role }) => (
  <div className="card snap-center" style={{ minWidth: '300px', flex: '0 0 auto', background: '#F8FAFC' }}>
    <div style={{ color: '#F59E0B', marginBottom: '8px' }}>
      <Icons.Star /><Icons.Star /><Icons.Star /><Icons.Star /><Icons.Star />
    </div>
    <p style={{ fontStyle: 'italic', marginBottom: '16px', color: '#334155', fontSize: '0.95rem' }}>"{quote}"</p>
    <div>
      <div className="font-bold text-primary">{author}</div>
      <div style={{ fontSize: '0.8rem', color: '#64748B' }}>{role}</div>
    </div>
  </div>
);

const BenefitCard = ({ icon, title, desc, color }) => (
  <div className="card text-center" style={{ padding: '20px 16px', borderTop: `4px solid ${color}` }}>
    <div style={{ color: color, marginBottom: '12px', display: 'flex', justifyContent: 'center' }}>
      {icon}
    </div>
    <h4 style={{ fontWeight: '700', marginBottom: '8px', color: '#1E293B' }}>{title}</h4>
    <p style={{ fontSize: '0.9rem', color: '#475569' }}>{desc}</p>
  </div>
);

// --- Main Page ---

const App = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const pricingRef = useRef<HTMLElement>(null);

  const scrollToPricing = () => {
    pricingRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="app-container">
      {/* 1. Header with Urgency Ticker */}
      <div style={{ background: '#FEF2F2', padding: '8px 16px', fontSize: '0.75rem', fontWeight: '700', color: '#DC2626', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
        <Icons.Clock />
        <span>Limited Seats: Batch Starting Soon!</span>
      </div>
      
      <header style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white' }}>
        <div style={{ fontWeight: '800', fontSize: '1.25rem', color: '#0F172A', letterSpacing: '-0.5px' }}>
          AI <span style={{ color: '#F59E0B' }}>CAMPUS</span>
        </div>
        <div style={{ fontSize: '0.75rem', fontWeight: '600', color: '#2563EB', background: '#DBEAFE', padding: '6px 10px', borderRadius: '20px' }}>
          Admission Open
        </div>
      </header>

      {/* 2. Hero Section */}
      <section style={{ 
        background: 'radial-gradient(circle at center, #1E40AF 0%, #0F172A 100%)', 
        padding: '40px 20px 50px 20px',
        color: 'white',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background Decorative Elements */}
        <div style={{ position: 'absolute', top: '5%', left: '5%', opacity: 0.1 }}>
          <Icons.Brain />
        </div>
        <div style={{ position: 'absolute', bottom: '10%', right: '5%', opacity: 0.1, transform: 'scale(1.5)' }}>
          <Icons.Rocket />
        </div>

        <h1 style={{ fontSize: '1.75rem', lineHeight: '1.4', fontWeight: '800', marginBottom: '8px' }}>
          മറ്റ് കുട്ടികൾ AI ഉപയോഗിച്ച് പഠനം <span style={{color:'#F59E0B'}}>'സ്മാർട്ട്'</span> ആക്കുമ്പോൾ...
        </h1>
        
        <h1 style={{ fontSize: '1.75rem', color: '#CBD5E1', fontWeight: '800', marginBottom: '24px', lineHeight: '1.4' }}>
          നിങ്ങളുടെ കുട്ടി പഴയ രീതിയിൽ കഷ്ടപ്പെട്ട് പഠിക്കുകയാണോ?
        </h1>

        <div style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(5px)', borderRadius: '12px', padding: '16px', marginBottom: '24px', border: '1px solid rgba(255,255,255,0.2)' }}>
          <p style={{ fontSize: '0.9rem', marginBottom: '8px' }}>Join 10 Lakh+ Students</p>
          <button onClick={scrollToPricing} className="btn btn-gold pulse-btn" style={{ fontSize: '1.1rem' }}>
            ₹299-ന് ഇപ്പോൾ തന്നെ രജിസ്റ്റർ ചെയ്യൂ &gt;&gt;
          </button>
        </div>
        
        <p style={{ fontSize: '0.8rem', opacity: 0.8 }}>
          സ്കൂൾ പാഠങ്ങൾ എളുപ്പമാക്കാനും, സ്വന്തമായി ഗെയിം നിർമ്മിക്കാനും പഠിക്കാം!
        </p>
      </section>

      {/* 3. Emotional Hook (Smart Student) */}
      <section className="section-sm" style={{ marginTop: '-20px', position: 'relative', zIndex: 10 }}>
        <div className="card highlight-card">
          <h3 className="text-primary font-bold" style={{ fontSize: '1.1rem', marginBottom: '12px' }}>
            പ്രിയപ്പെട്ട രക്ഷിതാക്കളെ,
          </h3>
          <p style={{ color: '#334155', marginBottom: '12px', fontSize: '0.95rem' }}>
            ഇന്ന് 'സ്മാർട്ട്' ആയ കുട്ടികൾ AI ഉപയോഗിച്ച് സംശയങ്ങൾ തീർക്കുന്നു, നോട്ട്സ് തയ്യാറാക്കുന്നു, സ്വന്തമായി കാര്യങ്ങൾ പഠിക്കുന്നു.
          </p>
          <p style={{ color: '#1E40AF', fontWeight: '600', fontSize: '0.95rem' }}>
            നിങ്ങളുടെ കുട്ടി വെറുതെ ഫോണിൽ സമയം കളയുന്നതിന് പകരം, അതേ ഫോൺ ഉപയോഗിച്ച് ഒരു 'ക്രിയേറ്റർ' ആയി മാറിയാലോ?
          </p>
        </div>
      </section>

      {/* 4. Transformation Outcomes */}
      <section className="section">
        <h2 className="text-center font-bold text-primary" style={{ fontSize: '1.5rem', marginBottom: '24px' }}>
          കുട്ടികളിൽ ഉണ്ടാകുന്ന മാറ്റങ്ങൾ
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <BenefitCard 
            icon={<Icons.Rocket />} 
            title="പഠനം രസകരമാക്കാം" 
            desc="സ്കൂൾ പാഠങ്ങൾ AI ഉപയോഗിച്ച് എളുപ്പത്തിൽ പഠിക്കുന്നു." 
            color="#2563EB"
          />
          <BenefitCard 
            icon={<Icons.Palette />} 
            title="സർഗാത്മകത" 
            desc="സ്വന്തമായി പോസ്റ്ററുകളും വീഡിയോകളും നിർമ്മിക്കുന്നു." 
            color="#D97706"
          />
          <BenefitCard 
            icon={<Icons.Brain />} 
            title="Critical Thinking" 
            desc="ചോദ്യങ്ങൾ ചോദിക്കാനും ഉത്തരം കണ്ടെത്താനും പഠിക്കുന്നു." 
            color="#059669"
          />
          <BenefitCard 
            icon={<Icons.Shield />} 
            title="ഉത്തരവാദിത്തം" 
            desc="ഇന്റർനെറ്റ് സുരക്ഷിതമായി ഉപയോഗിക്കാൻ പഠിക്കുന്നു." 
            color="#7C3AED"
          />
        </div>
      </section>

      {/* 5. Curriculum (Practical List) */}
      <section className="section bg-light">
        <h2 className="text-center font-bold text-primary" style={{ fontSize: '1.5rem', marginBottom: '12px' }}>
          എന്തൊക്കെ പഠിക്കും?
        </h2>
        <p className="text-center text-gray" style={{ marginBottom: '24px' }}>100% Practical Classes</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[
            { title: "Smart Study Hacks", desc: "പഠിക്കാൻ AI-യെ എങ്ങനെ കൂട്ടുപിടിക്കാം?", icon: <Icons.Brain /> },
            { title: "Magic of Creation", desc: "സ്വന്തമായി വീഡിയോകളും AI അവതാരങ്ങളും നിർമ്മിക്കുന്നു.", icon: <Icons.Video /> },
            { title: "Be a Tech Whiz", desc: "കോഡിംഗ് അറിയാതെ വെബ്സൈറ്റും ഗെയിമും നിർമ്മിക്കാം.", icon: <Icons.Code /> },
            { title: "Safe Internet", desc: "വ്യാജ വാർത്തകളെയും (Deepfakes) തിരിച്ചറിയാം.", icon: <Icons.Shield /> },
          ].map((item, i) => (
            <div key={i} className="card" style={{ display: 'flex', gap: '16px', alignItems: 'center', padding: '16px', marginBottom: '0' }}>
              <div style={{ background: '#EFF6FF', padding: '10px', borderRadius: '50%', color: '#1E40AF' }}>
                {item.icon}
              </div>
              <div>
                <h4 className="font-bold text-primary" style={{ fontSize: '1rem' }}>{item.title}</h4>
                <p style={{ fontSize: '0.9rem', color: '#64748B' }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. USP List */}
      <section className="section">
        <h2 className="font-bold mb-4 text-primary">Why This Course?</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {[
            "⭐ മലയാളത്തിൽ ലളിതമായി പഠിക്കാം",
            "⭐ ഡിജിറ്റൽ സർട്ടിഫിക്കറ്റ് ലഭിക്കുന്നു",
            "⭐ ₹5 ലക്ഷത്തിന്റെ സമ്മാനങ്ങൾ നേടാം",
            "⭐ 5 മുതൽ 10 വരെ ക്ലാസുകളിലെ കുട്ടികൾക്ക്"
          ].map((usp, i) => (
            <li key={i} style={{ padding: '12px 0', borderBottom: '1px solid #E2E8F0', fontSize: '0.95rem', fontWeight: '500', color: '#334155' }}>
              {usp}
            </li>
          ))}
        </ul>
      </section>

      {/* 7. Comparison Pricing (Pathways) */}
      <section className="section" id="pricing" ref={pricingRef} style={{ background: '#F1F5F9' }}>
        <h2 className="text-center font-bold text-primary" style={{ fontSize: '1.5rem', marginBottom: '8px' }}>
          Start Learning Now
        </h2>
        <p className="text-center text-gray" style={{ marginBottom: '24px' }}>നിങ്ങളുടെ ഭാവിയിലേക്കുള്ള ആദ്യ ചുവട്</p>

        {/* Online Plan (Explorer) */}
        <div className="card" style={{ border: '2px solid #2563EB', position: 'relative', maxWidth: '360px', margin: '0 auto' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, background: '#2563EB', color: 'white', textAlign: 'center', padding: '6px', borderTopLeftRadius: '12px', borderTopRightRadius: '12px', fontSize: '0.85rem', fontWeight: 'bold' }}>
            RECOMMENDED
          </div>
          <div style={{ marginTop: '32px', textAlign: 'center' }}>
            <h3 className="font-extra text-blue" style={{ fontSize: '1.5rem' }}>AI EXPLORER</h3>
            <p className="text-gray" style={{ fontSize: '0.9rem' }}>Online (Zoom/Meet)</p>
            <div style={{ margin: '16px 0' }}>
              <span style={{ fontSize: '2.5rem', fontWeight: '800', color: '#0F172A', fontFamily: 'Inter' }}>₹299</span>
              <span style={{ fontSize: '0.9rem', color: '#64748B' }}> + GST</span>
            </div>
            <ul style={{ textAlign: 'left', marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li style={{ display: 'flex', gap: '8px', fontSize: '0.9rem' }}><Icons.Check /> 10 Live Sessions</li>
              <li style={{ display: 'flex', gap: '8px', fontSize: '0.9rem' }}><Icons.Check /> 3 Month Access</li>
              <li style={{ display: 'flex', gap: '8px', fontSize: '0.9rem' }}><Icons.Check /> E-Certificate</li>
            </ul>
            <button className="btn btn-gold pulse-btn" onClick={() => window.open('https://wa.me/919876543210?text=I%20choose%20Explorer', '_blank')}>
              Enroll Now
            </button>
          </div>
        </div>

      </section>

      {/* 8. Testimonials */}
      <section className="section bg-light">
        <h2 className="font-bold text-center mb-6 text-primary">What Parents Say</h2>
        <div className="snap-x hide-scrollbar">
          <TestimonialCard 
            quote="എന്റെ മകൾക്ക് സയൻസ് വിഷയങ്ങൾ പഠിക്കാൻ വലിയ പ്രയാസമായിരുന്നു. ഇപ്പോൾ അവൾ AI ഉപയോഗിച്ച് അത് കഥപോലെ ലളിതമാക്കി പഠിക്കുന്നു."
            author="ശ്രീജ, തിരുവനന്തപുരം"
            role="Parent of 8th Grader"
          />
          <TestimonialCard 
            quote="പണ്ട് എപ്പോഴും ഫോണിൽ ഗെയിം ആയിരുന്നു. ഇപ്പോൾ സ്വന്തമായി ഗെയിം ഉണ്ടാക്കാനാണ് അവന് ഇഷ്ടം."
            author="അബ്ദുൾ റഹ്മാൻ"
            role="Parent of 6th Grader"
          />
          <TestimonialCard 
            quote="ഇംഗ്ലീഷ് സംസാരിക്കാൻ അവന് വലിയ മടിയായിരുന്നു. ഈ ക്ലാസ്സിൽ ചേർന്ന ശേഷം അവന് നല്ല ആത്മവിശ്വാസം കിട്ടി."
            author="ജോസഫ്, കൊച്ചി"
            role="Parent of 9th Grader"
          />
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="section">
        <h2 className="font-bold text-center mb-6 text-primary">സംശയങ്ങളുണ്ടോ?</h2>
        <FaqItem title="ഇത് പഠനത്തെ ബാധിക്കുമോ?" isOpen={openFaq === 0} onClick={() => toggleFaq(0)}>
          ഇല്ല, ഇത് പഠനത്തെ സഹായിക്കാനാണ് രൂപകൽപ്പന ചെയ്തിരിക്കുന്നത്. പാഠഭാഗങ്ങൾ വേഗത്തിൽ പഠിക്കാൻ ഇത് സഹായിക്കും.
        </FaqItem>
        <FaqItem title="5-ാം ക്ലാസ്സിലെ കുട്ടിക്ക് മനസ്സിലാകുമോ?" isOpen={openFaq === 1} onClick={() => toggleFaq(1)}>
          തീർച്ചയായും! വളരെ ലളിതമായ മലയാളത്തിലാണ് ക്ലാസുകൾ. 10 വയസ്സ് മുതലുള്ള കുട്ടികൾക്ക് വേണ്ടിയാണ് ഈ സിലബസ്.
        </FaqItem>
        <FaqItem title="ലാപ്ടോപ്പ് നിർബന്ധമാണോ?" isOpen={openFaq === 2} onClick={() => toggleFaq(2)}>
          Explorer ക്ലാസ്സിന് സ്മാർട്ട് ഫോൺ മതിയാകും. ലാപ്ടോപ്പ് ഉണ്ടെങ്കിൽ കൂടുതൽ നല്ലത്.
        </FaqItem>
        
        {/* New FAQs */}
        <FaqItem title="സർട്ടിഫിക്കറ്റ് ലഭിക്കുമോ?" isOpen={openFaq === 3} onClick={() => toggleFaq(3)}>
          തീർച്ചയായും! 'AI Explorer' (Online) പാത്ത്‌വേ തിരഞ്ഞെടുക്കുന്നവർക്ക് ഡിജിറ്റൽ സർട്ടിഫിക്കറ്റും, 'AI Maker' (Offline) പാത്ത്‌വേയിലുള്ളവർക്ക് ഹാർഡ് കോപ്പി സർട്ടിഫിക്കറ്റും ലഭിക്കും.
        </FaqItem>
        <FaqItem title="റെക്കോർഡഡ് വീഡിയോ ലഭിക്കുമോ?" isOpen={openFaq === 4} onClick={() => toggleFaq(4)}>
          ഉണ്ട്. ഏതെങ്കിലും കാരണത്താൽ ലൈവ് ക്ലാസ്സിൽ പങ്കെടുക്കാൻ സാധിച്ചില്ലെങ്കിൽ, ആ സെഷന്റെ റെക്കോർഡിംഗ് പ്ലാറ്റ്‌ഫോമിൽ ലഭ്യമാകും.
        </FaqItem>
        <FaqItem title="കുട്ടികൾ AI ഉപയോഗിക്കുന്നത് സുരക്ഷിതമാണോ?" isOpen={openFaq === 5} onClick={() => toggleFaq(5)}>
          അതെ, ഈ കോഴ്സിന്റെ പ്രധാന ഭാഗം തന്നെ 'സുരക്ഷിതമായ ഇന്റർനെറ്റ് ഉപയോഗം' (Online Safety & Ethics) ആണ്. ഉത്തരവാദിത്തത്തോടെ AI ഉപയോഗിക്കാനും ഞങ്ങൾ കുട്ടികളെ പഠിപ്പിക്കുന്നു.
        </FaqItem>
      </section>

      {/* 10. Footer CTA */}
      <section className="section text-center bg-dark" style={{ paddingBottom: '40px' }}>
        <h2 className="font-bold text-white mb-4">മക്കളുടെ ഭാവി സുരക്ഷിതമാക്കൂ!</h2>
        <p style={{ color: '#94A3B8', marginBottom: '24px' }}>പുതിയ കാലത്തെ ടൂളുകൾ പഠിച്ച് അവർ മിടുക്കരായി വളരട്ടെ.</p>
        <button onClick={scrollToPricing} className="btn btn-red pulse-btn">
          ₹299-ന് ഇപ്പോൾ തന്നെ രജിസ്റ്റർ ചെയ്യൂ &gt;&gt;
        </button>
      </section>

      {/* Footer Copyright */}
      <footer style={{ background: '#020617', color: '#64748B', padding: '24px', textAlign: 'center', fontSize: '0.8rem' }}>
        &copy; 2024 AI Campus. All rights reserved.
      </footer>

      {/* Sticky Bottom Bar */}
      <div className="sticky-bar">
        <a 
          href="https://wa.me/919876543210" 
          target="_blank" 
          className="btn btn-green" 
          style={{ width: '56px', padding: '0', borderRadius: '12px', flexShrink: 0 }}
        >
          <Icons.Whatsapp />
        </a>
        <button onClick={scrollToPricing} className="btn btn-red" style={{ borderRadius: '12px', fontSize: '1rem' }}>
          Book Seat @ ₹299
        </button>
      </div>

    </div>
  );
};

const root = createRoot(document.getElementById('root'));
root.render(<App />);