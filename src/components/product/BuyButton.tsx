import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import type { Product } from '@/types'
import { useStore } from '@/store'
import { flyToCart } from './flyToCart'

/** Botão de compra das páginas de exames. Rascunhos (visíveis só no painel) não vão para o carrinho. */
export function BuyButton({ product, className, children }: { product: Product; className: string; children: React.ReactNode }) {
  const addToCart = useStore((s) => s.addToCart)
  const navigate = useNavigate()
  const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!product.active) {
      toast('Este exame é um rascunho', { description: 'Publique o exame para liberar a compra.' })
      return
    }
    addToCart(product.id)
    flyToCart(e.currentTarget)
    toast.success('Adicionado ao carrinho!', { description: product.name, action: { label: 'Ver carrinho', onClick: () => navigate('/carrinho') } })
  }
  return (
    <button type="button" onClick={onClick} className={className} aria-label={`${children} ${product.name}`}>
      {children}
    </button>
  )
}
