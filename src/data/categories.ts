import type { Category } from '@/types'

/** Categorias de exames (dados iniciais, editáveis pelo painel). */
export const categories: Category[] = [
  { id: 'cat-checkups', slug: 'check-ups', name: 'Check-ups', description: 'Combinações de exames para acompanhar a saúde de forma completa.', icon: 'clipboard', tone: 'wine', active: true, order: 1 },
  { id: 'cat-combos', slug: 'combos', name: 'Combos', description: 'Exames combinados para avaliar um tema específico da sua saúde.', icon: 'flask', tone: 'red', active: true, order: 2 },
  { id: 'cat-exames', slug: 'exames', name: 'Exames', description: 'Exames laboratoriais individuais e painéis.', icon: 'droplet', tone: 'rose', active: true, order: 3 },
  { id: 'cat-testes', slug: 'testes', name: 'Testes', description: 'Testes de gravidez, COVID e paternidade.', icon: 'testtube', tone: 'peach', active: true, order: 4 },
]
