import { Box, ClipboardCheck, FileCheck2, ShieldAlert, Truck } from 'lucide-react';

export function LogisticsSection() {
  const standards = [
    {
      icon: Box,
      title: 'Karton „Pralka / Drukarka 3D”',
      desc: 'Pięciowarstwowy szary karton ISTA-3A zero nadruków i zero podejrzeń sąsiadów. Palety hurtowe owijamy nieprzezroczystą czarną folią stretch — nawet gołębie nie wiedzą, co wiozą.',
    },
    {
      icon: FileCheck2,
      title: 'Dyskretny opis celno-fakturowy',
      desc: 'Na liście przewozowym nadawcą jest „ElastoForm Dobra Lala Sp. z o.o.”. Na dokumentach księgowych pozycja figuruje jako element z tworzyw sztucznych (kod HS 3926 90 97).',
    },
    {
      icon: ClipboardCheck,
      title: '14-punktowa kontrola w Hali B2',
      desc: 'Przed wydaniem do wysyłki sprawdzamy spójność odcienia pod lampą bezcieniową, luz przegubów, ciągłość modułów USB-C oraz kompletność zestawu pielęgnacyjnego.',
    },
    {
      icon: Truck,
      title: 'Dostawy 24h i odbiór osobisty',
      desc: 'Zamówienia złożone do 13:00 opuszczają Kraków tego samego dnia. Dla klientów B2B dostępna jest rampa rozładunkowa nr 4 z opcją odbioru własnym transportem.',
    },
  ];

  return (
    <section id="logistyka" className="py-14 sm:py-20 bg-[#FAF9F7] border-b border-[#E4E1DB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left images */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4">
            <div className="col-span-7 rounded-2xl overflow-hidden border border-[#E4E1DB] bg-[#F2F0EC] aspect-[3/4]">
              <img
                src="/images/polyform-bulk.jpg"
                alt="Palety hurtowe w magazynie ElastoForm"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-4">
              <div className="flex-1 rounded-2xl overflow-hidden border border-[#E4E1DB] bg-[#F2F0EC]">
                <img
                  src="/images/showroom-material.jpg"
                  alt="Wzornik twardości i odcieni polimerów"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 rounded-2xl bg-[#1F3A3D] text-white">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#C7D2D3]">
                  Standard pakowania
                </div>
                <div className="font-display text-2xl font-semibold mt-1">99,6%</div>
                <div className="text-xs text-[#E4E9EA] mt-0.5 leading-snug">
                  dostaw bez uszkodzeń transportowych w 2025 roku.
                </div>
              </div>
            </div>
          </div>

          {/* Right copy */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C25B38] font-medium mb-2">
                Logistyka &amp; Kontrola Jakości
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141416]">
                Bezpieczeństwo i dyskrecja na poziomie hurtowni przemysłowej
              </h2>
              <p className="text-sm sm:text-base text-[#5C5A55] leading-relaxed mt-3">
                Niezależnie od tego, czy zamawiasz jeden egzemplarz do studia, czy pełną paletę 24 sztuk do dalszej odsprzedaży — cały proces logistyczny realizowany jest w pełni anonimowo i terminowo z naszego magazynu centralnego.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {standards.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl bg-white border border-[#E4E1DB] space-y-2"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#F2F0EC] text-[#1F3A3D] flex items-center justify-center">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <h3 className="font-display text-sm font-semibold text-[#141416]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#5C5A55] leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="p-4 rounded-xl bg-[#F6EBE6] border border-[#E8C9BD] flex items-start gap-3 text-xs text-[#5C3427]">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-[#C25B38]" />
              <p>
                <strong>Dropshipping &amp; White-label:</strong> Udostępniamy automatyczny feed XML ze stanami co 15 minut. Wysyłamy towar bezpośrednio do klienta końcowego z Twoim dokumentem WZ.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
