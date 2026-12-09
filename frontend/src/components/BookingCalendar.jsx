import { useMemo, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { getAdminWhatsAppLink } from '../lib/whatsapp.js';

const weekdays = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric'
});
const monthFormatter = new Intl.DateTimeFormat('id-ID', {
  month: 'long',
  year: 'numeric'
});

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function BookingCalendar() {
  const todayKey = dateKey(new Date());
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState('');

  const calendarDays = useMemo(() => {
    const firstWeekday = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
    const dayCount = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    return [
      ...Array(firstWeekday).fill(null),
      ...Array.from({ length: dayCount }, (_, index) => (
        new Date(month.getFullYear(), month.getMonth(), index + 1)
      ))
    ];
  }, [month]);

  const bookingLink = selectedDate
    ? getAdminWhatsAppLink(`Halo Admin, saya ingin menanyakan booking untuk tanggal ${dateFormatter.format(new Date(`${selectedDate}T00:00:00`))}. Apakah jadwal tersedia?`)
    : '';

  function changeMonth(offset) {
    setMonth((current) => new Date(current.getFullYear(), current.getMonth() + offset, 1));
    setSelectedDate('');
  }

  return (
    <section id="kalender" className="scroll-mt-6 pt-10">
      <div className="mb-4">
        <p className="eyebrow">Jadwal & pemesanan</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">Kalender booking</h2>
        <p className="mt-1 text-sm text-muted">Kalender tetap tersedia meskipun belum ada booking.</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="card p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <button type="button" onClick={() => changeMonth(-1)} className="icon-button" aria-label="Bulan sebelumnya">
              <ChevronLeft size={18} />
            </button>
            <h3 className="font-semibold capitalize text-ink">{monthFormatter.format(month)}</h3>
            <button type="button" onClick={() => changeMonth(1)} className="icon-button" aria-label="Bulan berikutnya">
              <ChevronRight size={18} />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center">
            {weekdays.map((day) => (
              <span key={day} className="py-2 text-xs font-semibold text-muted">{day}</span>
            ))}
            {calendarDays.map((date, index) => {
              if (!date) return <span key={`empty-${index}`} aria-hidden="true" />;
              const key = dateKey(date);
              const isPast = key < todayKey;
              const isSelected = key === selectedDate;
              const isToday = key === todayKey;
              return (
                <button
                  key={key}
                  type="button"
                  disabled={isPast}
                  onClick={() => setSelectedDate(key)}
                  aria-pressed={isSelected}
                  aria-label={dateFormatter.format(date)}
                  className={`mx-auto grid h-10 w-10 place-items-center rounded-xl text-sm transition
                    ${isSelected ? 'bg-ink font-semibold text-white' : 'text-ink hover:bg-emerald-50'}
                    ${isToday && !isSelected ? 'ring-1 ring-emerald-700 font-semibold' : ''}
                    ${isPast ? 'cursor-not-allowed text-slate-300 hover:bg-transparent' : ''}`}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>
          <p className="mt-5 rounded-xl bg-canvas p-3 text-xs leading-relaxed text-muted">
            Belum ada booking yang tercatat. Pilih tanggal untuk menanyakan ketersediaan kepada admin; tanggal belum dikonfirmasi sebelum admin membalas.
          </p>
        </div>
        <div className="flex flex-col justify-between rounded-2xl bg-[#e8f0e9] p-6 sm:p-8">
          <div>
            <span className="icon-tile"><CalendarDays size={20} /></span>
            <h3 className="mt-5 text-xl font-semibold text-ink">Rencanakan booking</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {selectedDate
                ? `Tanggal pilihan: ${dateFormatter.format(new Date(`${selectedDate}T00:00:00`))}.`
                : 'Pilih tanggal pada kalender untuk memulai percakapan dengan admin.'}
            </p>
            {bookingLink ? (
              <a className="button-primary mt-5" href={bookingLink} target="_blank" rel="noreferrer">
                Chat admin via WhatsApp
              </a>
            ) : (
              <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
                {selectedDate
                  ? 'WhatsApp admin belum dikonfigurasi. Atur VITE_ADMIN_WHATSAPP di frontend/.env.'
                  : 'Kontak WhatsApp admin harus dikonfigurasi di frontend/.env.'}
              </p>
            )}
          </div>
          <p className="mt-7 text-xs leading-relaxed text-slate-600">
            Jadwal dan ketersediaan booking dikonfirmasi langsung oleh admin melalui WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}

export default BookingCalendar;
