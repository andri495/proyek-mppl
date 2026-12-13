import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { formatCurrency } from '../../lib/format'
import { PAYMENT_METHODS } from '../../lib/constants'
import { isSupabaseConfigured } from '../../lib/supabase'
import { deductMockStock } from '../../data/mockCatalog'
import { buildWhatsAppOrderUrl } from '../../lib/whatsapp'
import Alert from '../../components/ui/Alert'
import EmptyState from '../../components/ui/EmptyState'

const SHIPPING_FEE = 15000

const PAYMENT_INSTRUCTIONS = {
  cash: 'Silakan lakukan pembayaran tunai saat mengambil pesanan di kasir toko ThriftLoop.',
  transfer: 'Transfer ke rekening BCA 1234-5678-90 a.n. ThriftLoop Studio. Simpan bukti transfer untuk konfirmasi.',
  qris: 'Scan kode QRIS ThriftLoop di kasir atau konfirmasi via WhatsApp toko untuk mendapatkan QRIS dinamis.',
}

function generateOrderCode() {
  const now = new Date()
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `TL-${ymd}-${rand}`
}

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { items, subtotal, clearCart } = useCart()
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [deliveryMethod, setDeliveryMethod] = useState('pickup')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('qris')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  const [order, setOrder] = useState(null)

  const shippingCost = deliveryMethod === 'delivery' ? SHIPPING_FEE : 0
  const grandTotal = subtotal + shippingCost

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!customerName.trim()) {
      setError('Nama lengkap wajib diisi.')
      return
    }
    if (!phone.trim()) {
      setError('Nomor WhatsApp / telepon wajib diisi.')
      return
    }
    if (deliveryMethod === 'delivery' && (!address.trim() || !city.trim())) {
      setError('Alamat lengkap dan kota wajib diisi untuk pengiriman.')
      return
    }

    const createdOrder = {
      orderCode: generateOrderCode(),
      createdAt: new Date().toISOString(),
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      deliveryMethod,
      address: deliveryMethod === 'delivery' ? `${address.trim()}, ${city.trim()}` : 'Ambil langsung di toko ThriftLoop',
      paymentMethod,
      notes: notes.trim(),
      items: items.map((i) => ({
        id: i.product.id,
        sku: i.product.sku,
        name: i.product.name,
        size: i.product.size_label,
        image: i.product.primaryImage,
        price: i.product.selling_price,
        quantity: i.quantity,
      })),
      subtotal,
      shippingCost,
      grandTotal,
    }

    if (!isSupabaseConfigured) {
      deductMockStock(items)
    }

    try {
      const existing = JSON.parse(localStorage.getItem('thriftloop_orders') || '[]')
      localStorage.setItem('thriftloop_orders', JSON.stringify([createdOrder, ...existing]))
    } catch {
      // ignore storage errors
    }

    clearCart()
    const waUrl = buildWhatsAppOrderUrl(createdOrder)
    window.open(waUrl, '_blank', 'noopener,noreferrer')
    navigate(`/orders?new=${createdOrder.orderCode}`)
  }

  if (order) {
    const paymentLabel = PAYMENT_METHODS.find((m) => m.value === order.paymentMethod)?.label || order.paymentMethod

    return (
      <div className="container py-10">
        <div className="mx-auto max-w-2xl rounded-3xl border border-[var(--color-line)] bg-white p-6 md:p-8">
          <span className="badge badge-ok">Pesanan Berhasil Dibuat</span>
          <h1 className="mt-3 font-display text-3xl text-[var(--color-forest)]">Terima kasih, {order.customerName}!</h1>
          <p className="mt-1 text-sm text-[var(--color-stone)]">
            Kode pesanan: <strong className="text-[var(--color-forest)]">{order.orderCode}</strong>
          </p>

          <div className="mt-6 space-y-2 rounded-2xl bg-[var(--color-sand)] p-4 text-sm">
            <p><strong>Metode Pembayaran:</strong> {paymentLabel}</p>
            <p className="text-[var(--color-stone)]">{PAYMENT_INSTRUCTIONS[order.paymentMethod]}</p>
            <p className="pt-1"><strong>Pengambilan / Pengiriman:</strong> {order.address}</p>
            <p><strong>WhatsApp:</strong> {order.phone}</p>
            {order.notes ? <p><strong>Catatan:</strong> {order.notes}</p> : null}
          </div>

          <div className="mt-6">
            <h2 className="font-display text-xl text-[var(--color-forest)]">Detail Item</h2>
            <div className="mt-3 divide-y divide-[var(--color-line)] border-y border-[var(--color-line)] text-sm">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="font-semibold text-[var(--color-forest)]">{item.name}</p>
                    <p className="text-xs text-[var(--color-stone)]">
                      Ukuran {item.size || '-'} · {item.quantity} × {formatCurrency(item.price)}
                    </p>
                  </div>
                  <span className="font-semibold">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-[var(--color-stone)]">Subtotal</span>
                <span>{formatCurrency(order.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-stone)]">Ongkos kirim</span>
                <span>{order.shippingCost === 0 ? 'Gratis' : formatCurrency(order.shippingCost)}</span>
              </div>
              <div className="flex justify-between pt-2 text-base font-bold text-[var(--color-forest)]">
                <span>Total Pembayaran</span>
                <span className="text-[var(--color-clay)]">{formatCurrency(order.grandTotal)}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={() => window.print()} className="btn btn-secondary">
              Cetak Struk
            </button>
            <Link to="/catalog" className="btn btn-primary">
              Kembali ke Katalog
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="container py-10">
        <EmptyState
          title="Belum ada produk untuk checkout"
          description="Tambahkan produk dari katalog ke keranjang terlebih dahulu."
          action={
            <Link to="/catalog" className="btn btn-primary">
              Jelajahi Katalog
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <div className="container py-10">
      <div className="mb-8">
        <Link to="/cart" className="text-sm font-semibold text-[var(--color-moss)]">← Kembali ke keranjang</Link>
        <h1 className="mt-2 font-display text-4xl text-[var(--color-forest)]">Checkout</h1>
        <p className="mt-1 text-[var(--color-stone)]">Lengkapi data pembeli dan pilih metode pembayaran.</p>
      </div>

      {error ? <div className="mb-6"><Alert type="error">{error}</Alert></div> : null}

      <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <section className="space-y-4 rounded-2xl border border-[var(--color-line)] bg-white p-6">
            <h2 className="font-display text-2xl text-[var(--color-forest)]">Data Pembeli</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="field sm:col-span-2">
                <label htmlFor="customerName">Nama Lengkap *</label>
                <input
                  id="customerName"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Budi Santoso"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="phone">No. WhatsApp / Telepon *</label>
                <input
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="08123456789"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="email">Email (opsional)</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                />
              </div>
            </div>
          </section>

          <section className="space-y-4 rounded-2xl border border-[var(--color-line)] bg-white p-6">
            <h2 className="font-display text-2xl text-[var(--color-forest)]">Metode Pengambilan</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setDeliveryMethod('pickup')}
                className={`rounded-xl border p-4 text-left transition ${
                  deliveryMethod === 'pickup'
                    ? 'border-[var(--color-forest)] bg-[var(--color-sand)]'
                    : 'border-[var(--color-line)]'
                }`}
              >
                <p className="font-semibold text-[var(--color-forest)]">Ambil di Toko (Pickup)</p>
                <p className="mt-1 text-xs text-[var(--color-stone)]">Gratis · Siap diambil di store ThriftLoop</p>
              </button>
              <button
                type="button"
                onClick={() => setDeliveryMethod('delivery')}
                className={`rounded-xl border p-4 text-left transition ${
                  deliveryMethod === 'delivery'
                    ? 'border-[var(--color-forest)] bg-[var(--color-sand)]'
                    : 'border-[var(--color-line)]'
                }`}
              >
                <p className="font-semibold text-[var(--color-forest)]">Kirim ke Alamat</p>
                <p className="mt-1 text-xs text-[var(--color-stone)]">Flat ongkir {formatCurrency(SHIPPING_FEE)}</p>
              </button>
            </div>

            {deliveryMethod === 'delivery' ? (
              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                <div className="field sm:col-span-2">
                  <label htmlFor="address">Alamat Lengkap *</label>
                  <textarea
                    id="address"
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Nama jalan, nomor rumah, RT/RW, patokan"
                    required
                  />
                </div>
                <div className="field sm:col-span-2">
                  <label htmlFor="city">Kota / Kabupaten & Kode Pos *</label>
                  <input
                    id="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Contoh: Bandung, 40115"
                    required
                  />
                </div>
              </div>
            ) : null}
          </section>

          <section className="space-y-4 rounded-2xl border border-[var(--color-line)] bg-white p-6">
            <h2 className="font-display text-2xl text-[var(--color-forest)]">Metode Pembayaran</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {PAYMENT_METHODS.map((method) => (
                <button
                  key={method.value}
                  type="button"
                  onClick={() => setPaymentMethod(method.value)}
                  className={`rounded-xl border p-3 text-left transition ${
                    paymentMethod === method.value
                      ? 'border-[var(--color-forest)] bg-[var(--color-sand)]'
                      : 'border-[var(--color-line)]'
                  }`}
                >
                  <p className="font-semibold text-[var(--color-forest)]">{method.label}</p>
                </button>
              ))}
            </div>
            <p className="rounded-xl bg-[var(--color-sand)] p-3 text-xs text-[var(--color-stone)]">
              {PAYMENT_INSTRUCTIONS[paymentMethod]}
            </p>
            <div className="field">
              <label htmlFor="notes">Catatan Pesanan (opsional)</label>
              <input
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Misal: Tolong bungkus terpisah"
              />
            </div>
          </section>
        </div>

        <aside className="h-fit space-y-4 rounded-2xl border border-[var(--color-line)] bg-white p-6">
          <h2 className="font-display text-2xl text-[var(--color-forest)]">Ringkasan Pesanan</h2>
          <div className="divide-y divide-[var(--color-line)] text-sm">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex justify-between gap-3 py-3">
                <div>
                  <p className="font-semibold text-[var(--color-forest)]">{product.name}</p>
                  <p className="text-xs text-[var(--color-stone)]">
                    {product.size_label || '-'} · {quantity} × {formatCurrency(product.selling_price)}
                  </p>
                </div>
                <span className="shrink-0 font-semibold">{formatCurrency(product.selling_price * quantity)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2 border-t border-[var(--color-line)] pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-[var(--color-stone)]">Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--color-stone)]">Ongkos kirim</span>
              <span>{shippingCost === 0 ? 'Gratis' : formatCurrency(shippingCost)}</span>
            </div>
            <div className="flex justify-between pt-2 text-base font-bold text-[var(--color-forest)]">
              <span>Total</span>
              <span className="text-[var(--color-clay)]">{formatCurrency(grandTotal)}</span>
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-full">
            Buat Pesanan Sekarang
          </button>
        </aside>
      </form>
    </div>
  )
}

