import { Clock, MapPin, ShieldCheck } from 'lucide-react'
import { useStore } from '@/store'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { mapsLink, whatsappLink } from '@/lib/utils'

/** Horário, contato e endereço em destaque, no alto da página inicial. */
export function ServiceInfo() {
  const s = useStore((st) => st.settings)
  const items = [
    { icon: Clock, label: 'Horário de atendimento', value: s.hours, extra: s.hoursSaturday },
    { icon: WhatsAppIcon, label: s.phone === s.whatsapp ? 'Telefone e WhatsApp' : 'WhatsApp', value: s.whatsapp, extra: 'Toque para conversar', href: whatsappLink(s.whatsapp, 'Olá! Vim pelo site e gostaria de atendimento.') },
    { icon: MapPin, label: 'Onde estamos', value: `${s.address} – ${s.district}`, extra: `${s.city}/${s.state} · Ver no mapa`, href: mapsLink(s) },
  ]
  return (
    <section className="bg-brand-700 text-white" aria-label="Informações de atendimento">
      <ul className="container grid gap-7 py-9 md:grid-cols-3 md:gap-8 lg:py-11">
        {items.map(({ icon: Icon, label, value, extra, href }) => {
          const body = (
            <>
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white text-brand-700">
                <Icon className="h-7 w-7" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-peach-200">{label}</span>
                <span className="mt-0.5 block text-lg font-bold leading-snug lg:text-xl">{value}</span>
                <span className="mt-0.5 block text-[15px] text-white/90">{extra}</span>
              </span>
            </>
          )
          return (
            <li key={label}>
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 underline-offset-4 hover:underline">
                  {body}
                </a>
              ) : (
                <div className="flex items-center gap-4">{body}</div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/** Destaque do atendimento pela Unimed. Some se o convênio sair da lista nas configurações. */
export function UnimedHighlight() {
  const s = useStore((st) => st.settings)
  if (!s.insurances.includes('Unimed')) return null
  const others = s.insurances.filter((i) => i !== 'Unimed')
  return (
    <section className="container py-10 lg:py-14" aria-labelledby="atende-unimed">
      <div className="flex flex-col gap-6 rounded-3xl bg-[#00713F] p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white text-[#00713F]">
            <ShieldCheck className="h-9 w-9" strokeWidth={1.8} />
          </span>
          <div>
            <h2 id="atende-unimed" className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Atendemos Unimed
            </h2>
            <p className="mt-2 max-w-xl text-base text-white/95 sm:text-lg">Faça seus exames no Laboratório Cardoso pelo seu plano Unimed.</p>
            {others.length > 0 && <p className="mt-2 max-w-xl text-sm text-white/90">Também atendemos: {others.join(', ')}.</p>}
          </div>
        </div>
        <a href={whatsappLink(s.whatsapp, 'Olá! Tenho Unimed e gostaria de informações para fazer meus exames.')} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-2xl bg-white px-7 py-4 text-base font-bold text-[#00713F] transition hover:bg-white/90 active:scale-[0.98]">
          <WhatsAppIcon className="h-5 w-5" /> Consultar meu plano
        </a>
      </div>
    </section>
  )
}
