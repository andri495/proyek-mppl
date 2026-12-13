import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatCurrency } from '../../lib/format'
import { useCart } from '../../context/CartContext'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  function handleAdd(e) {
    e.preventDefault()
    e.stopPropagation()
    if (product.stock <= 0) return
    addItem(product, 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <Link
      to={`/product/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white transition duration-200 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(20,36,28,0.08)]"
    >
      <div className="aspect-[4/5] overflow-hidden bg-[var(--color-sand)]">
        {product.primaryImage ? (
          <img
            src={product.primaryImage}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-[var(--color-stone)]">
            Belum ada foto
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between space-y-3 p-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-lg leading-tight text-[var(--color-forest)]">{product.name}</h3>
            <span className="badge shrink-0">{product.size_label || '-'}</span>
          </div>
          <p className="text-sm text-[var(--color-stone)]">
            {product.category?.name || 'Umum'} · {product.condition_label || 'Good'}
          </p>
        </div>
        <div className="flex items-center justify-between gap-2 pt-1">
          <p className="font-semibold text-[var(--color-clay)]">{formatCurrency(product.selling_price)}</p>
          <button
            type="button"
            onClick={handleAdd}
            disabled={product.stock <= 0}
            className="btn btn-secondary px-3 py-1.5 text-xs"
          >
            {added ? 'Ditambahkan ✓' : '+ Keranjang'}
          </button>
        </div>
      </div>
    </Link>
  )
}
