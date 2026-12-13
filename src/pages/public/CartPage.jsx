import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { formatCurrency } from '../../lib/format'
import EmptyState from '../../components/ui/EmptyState'

export default function CartPage() {
  const { items, totalItems, subtotal, updateQuantity, removeItem, clearCart } = useCart()

  return (
    <div className="container py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-[var(--color-forest)]">Keranjang Belanja</h1>
          <p className="mt-2 text-[var(--color-stone)]">
            {totalItems > 0 ? `${totalItems} item siap untuk checkout.` : 'Keranjang kamu masih kosong.'}
          </p>
        </div>
        {items.length > 0 ? (
          <button type="button" onClick={clearCart} className="btn btn-ghost text-sm text-[var(--color-clay)]">
            Kosongkan keranjang
          </button>
        ) : null}
      </div>

      {items.length === 0 ? (
        <EmptyState
          title="Keranjang masih kosong"
          description="Jelajahi katalog untuk menemukan pakaian thrift pilihan."
          action={
            <Link to="/catalog" className="btn btn-primary">
              Lihat katalog
            </Link>
          }
        />
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-4">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex flex-col gap-4 rounded-2xl border border-[var(--color-line)] bg-white p-4 sm:flex-row sm:items-center"
              >
                <Link
                  to={`/product/${product.id}`}
                  className="h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-[var(--color-sand)]"
                >
                  {product.primaryImage ? (
                    <img src={product.primaryImage} alt={product.name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs text-[var(--color-stone)]">
                      No img
                    </div>
                  )}
                </Link>

                <div className="flex-1 space-y-1">
                  <Link to={`/product/${product.id}`} className="font-display text-xl text-[var(--color-forest)] hover:underline">
                    {product.name}
                  </Link>
                  <p className="text-sm text-[var(--color-stone)]">
                    Ukuran {product.size_label || '-'} · {product.condition_label || '-'} · Stok {product.stock}
                  </p>
                  <p className="font-semibold text-[var(--color-clay)]">
                    {formatCurrency(product.selling_price)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="btn btn-secondary h-8 w-8 p-0"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      aria-label="Kurangi jumlah"
                    >
                      −
                    </button>
                    <span className="w-7 text-center text-sm font-semibold">{quantity}</span>
                    <button
                      type="button"
                      className="btn btn-secondary h-8 w-8 p-0"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      disabled={quantity >= product.stock}
                      aria-label="Tambah jumlah"
                    >
                      +
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-[var(--color-forest)]">
                      {formatCurrency(product.selling_price * quantity)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(product.id)}
                      className="text-xs font-semibold text-[var(--color-clay)] hover:underline"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit space-y-4 rounded-2xl border border-[var(--color-line)] bg-white p-6">
            <h2 className="font-display text-2xl text-[var(--color-forest)]">Ringkasan</h2>
            <div className="space-y-2 border-b border-[var(--color-line)] pb-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[var(--color-stone)]">Total item</span>
                <span className="font-semibold">{totalItems} pcs</span>
              </div>
              <div className="flex justify-between text-base">
                <span className="font-semibold text-[var(--color-forest)]">Subtotal</span>
                <span className="font-bold text-[var(--color-clay)]">{formatCurrency(subtotal)}</span>
              </div>
            </div>
            <p className="text-xs text-[var(--color-stone)]">
              Ongkos kirim dan metode pembayaran dipilih pada halaman checkout.
            </p>
            <div className="space-y-2">
              <Link to="/checkout" className="btn btn-primary w-full text-center">
                Lanjut ke Checkout
              </Link>
              <Link to="/catalog" className="btn btn-secondary w-full text-center">
                Lanjut Belanja
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}

