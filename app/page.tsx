'use client';

import { useState } from 'react';

const providers = [
  { id: 1, name: 'Ion Popescu', trade: 'Electrician', city: 'București', rating: 4.8, jobs: 120, price: 'de la 150 RON' },
  { id: 2, name: 'Maria Ionescu', trade: 'Instalator', city: 'Cluj-Napoca', rating: 4.9, jobs: 85, price: 'de la 180 RON' },
  { id: 3, name: 'Andrei Vasile', trade: 'Electrician / HVAC', city: 'Timișoara', rating: 4.7, jobs: 95, price: 'de la 200 RON' },
  { id: 4, name: 'Elena Dumitru', trade: 'Zugrav / Finisaje', city: 'Iași', rating: 4.6, jobs: 60, price: 'de la 120 RON' },
];

export default function Home() {
  const [selected, setSelected] = useState<typeof providers[0] | null>(null);
  const [form, setForm] = useState({ name: '', phone: '', address: '', details: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In real: POST to /api/book
    console.log('Booking:', { provider: selected, ...form });
    setSubmitted(true);
  };

  return (
    <div>
      <section style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2>Cerere mare. Ofertă mică. Noi conectăm.</h2>
        <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          În România, electricienii, instalatorii și alți meseriași sunt greu de găsit. 
          Salarii atractive, dar lipsa de oameni calificați. Platforma noastră face matching rapid.
        </p>
      </section>

      <h3>Meseriași disponibili</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {providers.map(p => (
          <div key={p.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1.5rem', background: 'white' }}>
            <h4 style={{ margin: '0 0 0.5rem' }}>{p.name}</h4>
            <p style={{ margin: '0.25rem 0', color: '#555' }}>{p.trade} • {p.city}</p>
            <p style={{ margin: '0.25rem 0' }}>⭐ {p.rating} ({p.jobs} lucrări)</p>
            <p style={{ margin: '0.25rem 0', fontWeight: 'bold' }}>{p.price}</p>
            <button 
              onClick={() => setSelected(p)}
              style={{ marginTop: '1rem', padding: '0.5rem 1rem', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Rezervă
            </button>
          </div>
        ))}
      </div>

      {selected && !submitted && (
        <form onSubmit={handleSubmit} style={{ background: 'white', padding: '2rem', borderRadius: '8px', border: '1px solid #ddd' }}>
          <h3>Rezervă cu {selected.name}</h3>
          <input 
            placeholder="Numele tău" 
            value={form.name} 
            onChange={e => setForm({...form, name: e.target.value})} 
            required 
            style={{ width: '100%', padding: '0.75rem', margin: '0.5rem 0', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          <input 
            placeholder="Telefon" 
            value={form.phone} 
            onChange={e => setForm({...form, phone: e.target.value})} 
            required 
            style={{ width: '100%', padding: '0.75rem', margin: '0.5rem 0', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          <input 
            placeholder="Adresă" 
            value={form.address} 
            onChange={e => setForm({...form, address: e.target.value})} 
            required 
            style={{ width: '100%', padding: '0.75rem', margin: '0.5rem 0', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          <textarea 
            placeholder="Detalii lucrare" 
            value={form.details} 
            onChange={e => setForm({...form, details: e.target.value})} 
            style={{ width: '100%', padding: '0.75rem', margin: '0.5rem 0', border: '1px solid #ccc', borderRadius: '4px', minHeight: '100px' }}
          />
          <button type="submit" style={{ padding: '0.75rem 2rem', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem' }}>
            Trimite cerere
          </button>
        </form>
      )}

      {submitted && (
        <div style={{ background: '#d4edda', padding: '2rem', borderRadius: '8px', textAlign: 'center' }}>
          <h3>Cerere trimisă!</h3>
          <p>Meseriașul va fi notificat. În producție: SMS/email + tracking.</p>
          <button onClick={() => { setSubmitted(false); setSelected(null); }} style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}>
            Rezervă altul
          </button>
        </div>
      )}
    </div>
  );
}
