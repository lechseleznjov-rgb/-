import {
  ArrowUpRight,
  Calculator,
  CircleDollarSign,
  Handshake,
  MapPinned,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { Header, MobileCalculator } from '@/components/shared';
import { CalculatorContainer, ResultsPanel } from '@/components/calculator';
import { OrderBook } from '@/components/orderbook';

const valueCards = [
  {
    title: 'Наши предложения',
    description: 'Публикуем актуальные товарные позиции с понятной логистикой, качеством и статусом.',
    icon: CircleDollarSign,
  },
  {
    title: 'Наш спрос',
    description: 'Собираем CPT на ворота и закрываем закупки под экспортеров и переработчиков.',
    icon: Truck,
  },
  {
    title: 'Партнерские запросы',
    description: 'Подключаем региональные сделки и агентское сопровождение для быстрого закрытия объемов.',
    icon: Handshake,
  },
];

const trustPoints = [
  'Строгая подача офферов и спроса без визуального шума.',
  'Отдельный кабинет менеджеров для публикации и актуализации стакана.',
  'Калькулятор сделки с трейдерским и агентским сценариями прямо рядом с карточками.',
];

const audienceCards = [
  {
    eyebrow: 'Для трейдеров',
    title: 'Понятные карточки',
    description: 'Цена, объем, регион, базис, логистика и постоплата считываются за несколько секунд.',
  },
  {
    eyebrow: 'Для экспортеров',
    title: 'Тихий premium UI',
    description: 'Больше воздуха, единая иконографика и минимум отвлекающих деталей на рабочем экране.',
  },
  {
    eyebrow: 'Для переработчиков',
    title: 'Удобная приемка',
    description: 'CPT на ворота и сроки постоплаты видны сразу, без дополнительных уточняющих звонков.',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="app-shell pb-32 pt-8">
        <section className="grid gap-6 2xl:grid-cols-[minmax(0,1.15fr)_minmax(460px,0.85fr)]">
          <div className="panel-dark overflow-hidden rounded-[2.2rem]">
            <div className="flex h-full flex-col justify-between gap-8 p-6 sm:p-8 xl:p-10">
              <div className="space-y-6">
                <div className="chip-dark inline-flex items-center rounded-full px-4 py-2">
                  <ShieldCheck className="icon-inline text-gold" />
                  B2B-площадка для трейдеров, экспортеров и переработчиков
                </div>

                <div className="accent-line max-w-[220px]" />

                <div className="space-y-4">
                  <h1 className="display-title max-w-4xl text-4xl leading-tight text-[color:var(--hero-text)] sm:text-[2.9rem] xl:text-[3.8rem]">
                    AGRO VELES помогает быстро выбрать оффер, завести клиента на агентскую услугу и привезти CPT на ворота.
                  </h1>
                  <p className="max-w-3xl text-base leading-7 text-[color:var(--hero-text-soft)] sm:text-lg">
                    Платформа собрана для взрослого B2B-цикла: ясные карточки, прозрачные условия, аккуратная логистика,
                    понятная постоплата и быстрый расчет сделки прямо на сайте.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {valueCards.map((item) => {
                  const Icon = item.icon;

                  return (
                    <article
                      key={item.title}
                      className="rounded-[1.7rem] border border-[color:var(--hero-card-border)] bg-[color:var(--hero-card-bg)] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    >
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl [background-image:var(--hero-icon-surface)] text-night">
                        <Icon className="icon-card" />
                      </div>
                      <h2 className="display-subtle text-lg text-[color:var(--hero-text)]">{item.title}</h2>
                      <p className="mt-2 text-sm leading-6 text-[color:var(--hero-text-soft)]">{item.description}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="panel panel-premium p-6 xl:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--gold-soft),var(--emerald-soft))] text-olive-strong">
                  <MapPinned className="icon-card" />
                </div>
                <div>
                  <p className="eyebrow">Приоритет сайта</p>
                  <h2 className="section-title mt-1">Выбор оффера и вход в агентскую сделку</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {trustPoints.map((item) => (
                  <div key={item} className="info-tile surface-raised text-sm leading-6 text-ink-soft">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div id="services" className="panel-dark p-6 xl:p-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="eyebrow">Агентские услуги</p>
                  <h2 className="section-title mt-2 text-[color:var(--hero-text)]">
                    Подключаем сделки там, где важно быстро и без хаоса.
                  </h2>
                </div>
                <div className="chip-dark whitespace-nowrap rounded-full px-4 py-2 text-sm">Premium agro workflow</div>
              </div>

              <div className="accent-line mt-2 max-w-[260px]" />

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[1.3rem] border border-[color:var(--hero-card-border)] bg-[color:var(--hero-card-bg)] px-4 py-4">
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald">
                    <Calculator className="icon-inline" />
                    Сделка и расчет
                  </div>
                  <p className="text-sm leading-6 text-[color:var(--hero-text-soft)]">
                    Считайте маржу, логистику и стоимость денег по нашим офферам и входящему спросу без переключения между
                    таблицами и мессенджерами.
                  </p>
                </div>

                <div className="rounded-[1.3rem] border border-[color:var(--hero-card-border)] bg-[color:var(--hero-card-bg)] px-4 py-4">
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gold">
                    <ArrowUpRight className="icon-inline" />
                    CPT на ворота
                  </div>
                  <p className="text-sm leading-6 text-[color:var(--hero-text-soft)]">
                    Если у сделки есть приемка, постоплата и окно выгрузки, это сразу видно в карточке и проще принять
                    решение без созвона на первом касании.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="market" className="mt-6 grid gap-6 2xl:grid-cols-[minmax(460px,500px)_minmax(0,1fr)]">
          <aside id="calculator" className="2xl:sticky 2xl:top-24 2xl:h-fit">
            <CalculatorContainer />
          </aside>

          <section className="space-y-6">
            <div className="grid gap-4 lg:grid-cols-3">
              {audienceCards.map((item) => (
                <div key={item.title} className="panel panel-premium p-5">
                  <p className="eyebrow">{item.eyebrow}</p>
                  <h2 className="section-title mt-3">{item.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>

            <OrderBook />
          </section>
        </section>
      </main>

      <MobileCalculator />
      <ResultsPanel />
    </div>
  );
}
