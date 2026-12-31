const PORTAL = 'https://laboratoriocardoso.uniexames.srv.br'
const USER_TYPES = [
  ['Paciente', 'Paciente'],
  ['Medico', 'Médico / Solicitante'],
  ['Convenio', 'Convênio'],
  ['Origem', 'Origem'],
  ['Posto', 'Posto'],
  ['EmpresaSolicitante', 'Empresa Solicitante'],
  ['GuestUser', 'Convidado'],
  ['Cliente', 'Administrador'],
] as const

const CELL = 'flex-1 border-t border-ink-100 px-6 pb-5 pt-6 lg:border-l lg:border-t-0 lg:px-4 lg:pt-7'
const LABEL = 'block text-xs font-extrabold uppercase tracking-[0.18em] text-ink-600 lg:px-4'
const FIELD = 'mt-2 w-full rounded-none border-b-2 border-brand-600 bg-transparent py-2 text-base text-ink-900 placeholder:text-ink-500 focus:bg-brand-50 focus:outline-none lg:px-4'

/**
 * Login do portal oficial de resultados (Uniexames do Laboratório Cardoso).
 * O envio vai direto do navegador para o portal, em nova aba; o site não lê nem guarda os dados.
 */
export function ResultsForm() {
  return (
    <section className="container py-12 lg:py-20" aria-labelledby="veja-seus-exames">
      <div className="text-center">
        <h2 id="veja-seus-exames" className="text-3xl font-extrabold text-brand-600 sm:text-4xl">
          Veja seus exames
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-[17px] leading-relaxed text-ink-600">
          Preencha os dados abaixo e confira seus resultados.
          <br />
          Em caso de dúvidas, entre em contato conosco.
        </p>
      </div>
      <form action={`${PORTAL}/logins/login`} method="post" target="_blank" rel="noopener" className="mx-auto mt-10 flex max-w-6xl flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_24px_60px_-18px_rgba(28,21,20,.28)] lg:flex-row lg:items-stretch">
        <p className="flex items-center justify-center px-9 py-5 text-lg font-extrabold uppercase tracking-[0.16em] text-ink-600 lg:text-xl">Resultados</p>
        <div className={CELL}>
          <label htmlFor="res-usuario" className={LABEL}>
            Usuário
          </label>
          <input id="res-usuario" name="Login[login]" type="text" placeholder="Seu protocolo" autoComplete="off" autoCapitalize="none" required className={FIELD} />
        </div>
        <div className={CELL}>
          <label htmlFor="res-senha" className={LABEL}>
            Senha
          </label>
          <input id="res-senha" name="Login[senha]" type="password" placeholder="Sua senha" autoComplete="off" required className={FIELD} />
        </div>
        <div className={CELL}>
          <label htmlFor="res-tipo" className={LABEL}>
            Tipo
          </label>
          <select id="res-tipo" name="Login[tipoLogin]" defaultValue="Paciente" className="mt-2 w-full cursor-pointer bg-transparent py-2 text-lg font-semibold text-brand-600 focus:bg-brand-50 focus:outline-none lg:px-3">
            {USER_TYPES.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="bg-brand-600 px-10 py-5 text-lg font-semibold text-white transition hover:bg-brand-700">
          Ver exames
        </button>
      </form>
      <p className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
        <a href={`${PORTAL}/logins/password-recovery`} target="_blank" rel="noopener noreferrer" className="link">
          Esqueceu sua senha?
        </a>
        <a href={`${PORTAL}/logins/password-recovery?bFirstAccess=1`} target="_blank" rel="noopener noreferrer" className="link">
          Criar nova senha
        </a>
      </p>
    </section>
  )
}
