import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, FileCheck2, Heart, Menu, Phone, Search, ShoppingBag, ShoppingCart, User, X } from 'lucide-react'
import { useStore } from '@/store'
import { useCart, useCurrentUser, usePublicCategories } from '@/store/hooks'
import { Logo } from '@/components/ui/Logo'
import { DynamicIcon } from '@/components/ui/Icon'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { cn, telLink, whatsappLink } from '@/lib/utils'
import { RESULTS_PATH, SHOP_PATH, checkupsFirst, shopCategoryName, shopUrl } from '@/lib/routes'
import { SearchBox } from './SearchBox'

type NavItem = { to: string; label: string; end?: boolean; highlight?: boolean }
const NAV: NavItem[] = [
  { to: '/', label: 'Início', end: true },
  { to: SHOP_PATH, label: 'Comprar Exames' },
  { to: RESULTS_PATH, label: 'Resultados de Exames', highlight: true },
  { to: '/sobre', label: 'O laboratório' },
  { to: '/faq', label: 'Dúvidas' },
  { to: '/contato', label: 'Contato' },
]

export function AnnouncementBar() {
  const settings = useStore((s) => s.settings)
  if (!settings.announcementActive || !settings.announcement) return null
  return (
    <div className="relative z-40 bg-brand-900 text-[12px] text-brand-50">
      <div className="container flex h-9 items-center justify-center gap-6 sm:justify-between">
        <p className="truncate text-center">
          <span className="mr-2 inline-flex rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">Demo</span>
          {settings.announcement}
        </p>
        <div className="hidden shrink-0 items-center gap-5 sm:flex">
          <a href={telLink(settings.phone)} className="inline-flex items-center gap-1.5 hover:text-white">
            <Phone className="h-3.5 w-3.5" /> {settings.phone}
          </a>
          <span className="text-brand-200/70">{settings.slogan}</span>
        </div>
      </div>
    </div>
  )
}

function CartLink({ className }: { className?: string }) {
  const { count } = useCart()
  return (
    <Link to="/carrinho" className={cn('relative grid h-11 w-11 place-items-center rounded-xl text-ink-800 transition hover:bg-ink-100', className)} aria-label={`Carrinho com ${count} itens`}>
      <span data-cart-target className="grid place-items-center">
        <ShoppingBag className="h-[22px] w-[22px]" strokeWidth={1.8} />
      </span>
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 18 }}
            className="tabular absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-[11px] font-bold text-white ring-2 ring-white"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </Link>
  )
}

export function Header() {
  const settings = useStore((s) => s.settings)
  const user = useCurrentUser()
  const favCount = useStore((s) => s.favorites.length)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuTop, setMenuTop] = useState(0)
  const headerRef = useRef<HTMLElement>(null)
  const location = useLocation()

  const toggleMenu = () => {
    if (!menuOpen) setMenuTop(headerRef.current?.getBoundingClientRect().bottom ?? 0)
    setMenuOpen((o) => !o)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setSearchOpen(false)
  }, [location.pathname])

  // Menu aberto: trava a rolagem da página e fecha com Esc.
  useEffect(() => {
    if (!menuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])


  return (
    <>
      <header ref={headerRef} className={cn('sticky top-0 z-50 border-b transition-all duration-300', scrolled ? 'border-ink-100 bg-white/90 shadow-[0_8px_30px_-12px_rgba(28,21,20,.12)] backdrop-blur-xl' : 'border-transparent bg-white')}>
        <div className="container">
          <div className={cn('flex items-center gap-3 transition-all duration-300 lg:gap-8', scrolled ? 'h-16' : 'h-[72px] lg:h-20')}>
            <button type="button" className="-ml-2 grid h-11 w-11 place-items-center rounded-xl text-ink-800 hover:bg-ink-100 lg:hidden" onClick={toggleMenu} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="mobile-menu">
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
            <Logo className={cn('transition-all duration-300', scrolled ? 'h-9' : 'h-10 lg:h-12')} />

            <div className="ml-auto flex items-center gap-1 sm:gap-1.5">
              <button type="button" onClick={() => setSearchOpen(true)} className="grid h-11 w-11 place-items-center rounded-xl text-ink-800 hover:bg-ink-100 lg:hidden" aria-label="Buscar exames">
                <Search className="h-[22px] w-[22px]" strokeWidth={1.8} />
              </button>
              {/* Atalhos principais no topo (no celular eles ficam na faixa abaixo do logo) */}
              <div className="mr-2 hidden items-center gap-2.5 lg:flex">
                <NavLink
                  to={SHOP_PATH}
                  className={({ isActive }) =>
                    cn(
                      'inline-flex h-11 items-center gap-2 rounded-xl px-4 text-[13.5px] font-semibold text-white shadow-brand transition-all duration-200 active:scale-[0.97]',
                      isActive ? 'bg-brand-700' : 'bg-brand-600 hover:bg-brand-700',
                    )
                  }
                >
                  <ShoppingCart className="h-[18px] w-[18px]" strokeWidth={2} />
                  Comprar Exames
                </NavLink>
                <NavLink
                  to={RESULTS_PATH}
                  className={({ isActive }) =>
                    cn(
                      'inline-flex h-11 items-center gap-2 rounded-xl px-4 text-[13.5px] font-semibold ring-1 ring-inset transition-all duration-200 active:scale-[0.97]',
                      isActive ? 'bg-brand-600 text-white ring-brand-600 shadow-brand' : 'bg-brand-50 text-brand-700 ring-brand-100 hover:bg-brand-600 hover:text-white hover:shadow-brand hover:ring-brand-600',
                    )
                  }
                >
                  <FileCheck2 className="h-[18px] w-[18px]" strokeWidth={2} />
                  Resultados de Exames
                </NavLink>
              </div>
              <Link to="/minha-conta" className="hidden h-11 items-center gap-2.5 rounded-xl px-3 text-ink-800 transition hover:bg-ink-100 md:inline-flex">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-ink-100 text-ink-700">
                  {user ? <span className="text-xs font-bold">{user.name.charAt(0)}</span> : <User className="h-4 w-4" />}
                </span>
                <span className="text-left leading-tight">
                  <span className="block text-[11px] text-ink-500">{user ? 'Olá,' : 'Entre ou cadastre-se'}</span>
                  <span className="block text-[13px] font-semibold">{user ? user.name.split(' ')[0] : 'Minha conta'}</span>
                </span>
              </Link>
              <Link to="/favoritos" className="relative hidden h-11 w-11 place-items-center rounded-xl text-ink-800 transition hover:bg-ink-100 sm:grid" aria-label="Favoritos">
                <Heart className="h-[22px] w-[22px]" strokeWidth={1.8} />
                {favCount > 0 && <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand-600 ring-2 ring-white" />}
              </Link>
              <CartLink />
            </div>
          </div>
        </div>

        <QuickActions />

        <nav className="relative hidden border-t border-ink-100/80 lg:block" aria-label="Principal">
          <div className="container flex h-12 items-center justify-between">
            <ul className="flex items-center gap-1">
              {NAV.filter((item) => !item.highlight).map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      cn('relative inline-flex h-12 items-center gap-1 px-3.5 text-[14px] font-medium transition-colors', isActive ? 'text-brand-700' : 'text-ink-600 hover:text-ink-900')
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        {isActive && <motion.span layoutId="nav-underline" className="absolute inset-x-3.5 -bottom-px h-0.5 rounded-full bg-brand-600" />}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-5 text-[13px] text-ink-500">
              <a href={telLink(settings.phone)} className="inline-flex items-center gap-1.5 hover:text-brand-700">
                <Phone className="h-3.5 w-3.5" /> {settings.phone}
              </a>
              <span className="h-4 w-px bg-ink-200" />
              <span>
                {settings.city}/{settings.state}
              </span>
            </div>
          </div>
        </nav>

        <MobileMenu open={menuOpen} top={menuTop} onClose={() => setMenuOpen(false)} />
      </header>

      {/* Fundo escurecido atrás do menu. Fica fora do header porque o backdrop-blur dele prenderia um elemento fixed. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div className="fixed inset-0 z-40 bg-ink-900/40 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMenuOpen(false)} aria-hidden />
        )}
      </AnimatePresence>

      {/* Busca mobile em tela cheia */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div className="fixed inset-0 z-[75] bg-canvas/95 backdrop-blur-xl lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="container pt-4">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-lg font-bold text-ink-900">Buscar exames</span>
                <button type="button" onClick={() => setSearchOpen(false)} className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-soft" aria-label="Fechar busca">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <SearchBox variant="overlay" autoFocus onNavigate={() => setSearchOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </>
  )
}

/** Atalhos fixos no celular: ficam visíveis no topo, inclusive com o menu aberto. */
function QuickActions() {
  const base = 'flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2 text-[12.5px] font-semibold tracking-[-0.01em] transition active:scale-[0.97] min-[390px]:text-[13.5px]'
  return (
    <div className="border-t border-ink-100/80 lg:hidden">
      <div className="container grid grid-cols-2 gap-2.5 py-2.5">
        <NavLink to={SHOP_PATH} className={({ isActive }) => cn(base, 'bg-brand-600 text-white shadow-brand hover:bg-brand-700', isActive && 'bg-brand-700')}>
          <ShoppingCart className="hidden h-4 w-4 shrink-0 min-[360px]:block" strokeWidth={2} />
          Comprar Exames
        </NavLink>
        <NavLink to={RESULTS_PATH} className={({ isActive }) => cn(base, 'ring-1 ring-inset', isActive ? 'bg-brand-600 text-white ring-brand-600' : 'bg-brand-50 text-brand-700 ring-brand-100 hover:bg-brand-100')}>
          <FileCheck2 className="hidden h-4 w-4 shrink-0 min-[360px]:block" strokeWidth={2} />
          Resultados de Exames
        </NavLink>
      </div>
    </div>
  )
}

/** Menu do celular: abre logo abaixo dos atalhos, que continuam à mostra. */
function MobileMenu({ open, top, onClose }: { open: boolean; top: number; onClose: () => void }) {
  const settings = useStore((s) => s.settings)
  const categories = usePublicCategories()
  const user = useCurrentUser()
  const itemClass = ({ isActive }: { isActive: boolean }) => cn('flex h-12 items-center rounded-xl px-3 text-[15px] font-semibold', isActive ? 'bg-brand-50 text-brand-700' : 'text-ink-800 hover:bg-ink-50')
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-label="Menu"
          className="absolute inset-x-0 top-full flex flex-col overflow-hidden border-t border-ink-100 bg-white shadow-lift lg:hidden"
          // Desconta a barra de navegação inferior (4rem) para o fim do menu não ficar escondido atrás dela.
          style={{ maxHeight: `calc(100dvh - ${top}px - 4rem - env(safe-area-inset-bottom))` }}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">
            <Link to="/minha-conta" onClick={onClose} className="mb-5 flex items-center gap-3 rounded-2xl bg-ink-50 p-3.5">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-600 font-bold text-white">{user ? user.name.charAt(0) : <User className="h-5 w-5" />}</span>
              <span>
                <span className="block text-xs text-ink-500">{user ? 'Olá,' : 'Área do paciente'}</span>
                <span className="block font-semibold text-ink-900">{user ? user.name : 'Entrar ou cadastrar'}</span>
              </span>
            </Link>
            <nav className="space-y-0.5">
              {NAV.map((n) =>
                n.highlight ? (
                  <NavLink key={n.to} to={n.to} onClick={onClose} className="my-1.5 flex items-center gap-3 rounded-2xl bg-[#1F0C0D] p-3 text-white">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-brand">
                      <FileCheck2 className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-semibold">{n.label}</span>
                      <span className="block text-xs text-brand-100/70">Consulta rápida e segura</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-peach-200" />
                  </NavLink>
                ) : (
                  <NavLink key={n.to} to={n.to} end={n.end} onClick={onClose} className={itemClass}>
                    {n.label}
                  </NavLink>
                ),
              )}
              <NavLink to="/pedidos" onClick={onClose} className={itemClass}>
                Meus pedidos
              </NavLink>
              <NavLink to="/favoritos" onClick={onClose} className={itemClass}>
                Favoritos
              </NavLink>
            </nav>
            <p className="mb-2 mt-6 px-3 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">Comprar por categoria</p>
            <div className="grid grid-cols-2 gap-2">
              {checkupsFirst(categories).map((c) => (
                <Link key={c.id} to={shopUrl(c.slug)} onClick={onClose} className="flex items-center gap-2 rounded-xl bg-ink-50 p-2.5 text-[13px] font-medium text-ink-800">
                  <DynamicIcon name={c.icon} className="h-4 w-4 shrink-0 text-brand-600" />
                  <span className="truncate">{shopCategoryName(c)}</span>
                </Link>
              ))}
            </div>
            <div className="mt-6 space-y-2 border-t border-ink-100 pt-5">
              <a href={whatsappLink(settings.whatsapp, 'Olá! Gostaria de informações sobre exames.')} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] font-semibold text-white">
                <WhatsAppIcon className="h-5 w-5" /> Falar no WhatsApp
              </a>
              <a href={telLink(settings.phone)} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-ink-100 font-semibold text-ink-800">
                <Phone className="h-4 w-4" /> {settings.phone}
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
