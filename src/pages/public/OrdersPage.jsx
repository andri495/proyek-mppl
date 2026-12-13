import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { formatCurrency, formatDate } from '../../lib/format'
import { PAYMENT_METHODS } from '../../lib/constants'
import { buildWhatsAppOrderUrl } from '../../lib/whatsapp'
import Alert from '../../components/ui/Alert'
import EmptyState from '../../components/ui/EmptyState'

const PAYMENT_INSTRUCTIONS = {
  cash: 'Bayar tunai langsung di kasir toko ThriftLoop saat pengambilan pesanan.',
  transfer: 'Transfer ke rekening BCA 1234-5678-90 a.n. ThriftLoop Studio, lalu tunjukkan bukti transfer.',
  qris: 'Scan QRIS ThriftLoop di kasir atau konfirmasi via WhatsApp toko untuk mendapatkan QRIS dinamis.',
}

function loadOrders() {
  try {
    const raw = localStorage.getItem('thriftloop_orders')
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export default function OrdersPage() {
  const [searchParams] = useSearchParams()
  const newOrderCode = searchParams.get('new') || ''
  const [orders, setOrders] = useState(loadOrders)

  useEffect(() => {
    setOrders(loadOrders())
  }, [newOrderCode])

  const latestOrder = newOrderCode ? orders.find((o) => o.orderCode === newOrderCode) : null

  return (
    <div className="container py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-[var(--color-forest)]">Pesanan Saya</h1>
          <p className="mt-2 text-[var(--color-stone)]">
            Daftar transaksi dan detail barang yang sudah kamu checkout.
          </p>
        </div>
        <Link to="/catalog" className="btn btn-secondary">
          Belanja Lagi
        </Link>
      </div>

      {latestOrder ? (
        <div className="mb-8">
          <Alert type="success">
            Pesanan <strong>{latestOrder.orderCode}</strong> berhasil dibuat! Berikut rincian pesanan yang baru saja kamu checkout.
          </Alert>
        </div>
      ) : null}

      {orders.length === 0 ? (
        <EmptyState
          title="Belum ada pesanan"
          description="Kamu belum melakukan checkout. Pilih pakaian thrift favoritmu di katalog."
          action={
            <Link to="/catalog" className="btn btn-primary">
              Lihat Katalog
            </Link>
          }
        />
      ) : (
        <div className="space-y-6">
          {orders.map((order) => {
            const isNew = order.orderCode === newOrderCode
            const paymentLabel =
              PAYMENT_METHODS.find((m) => m.value === order.paymentMethod)?.label || order.paymentMethod

            return (
              <article
                key={order.orderCode}
                className={`rounded-3xl border bg-white p-6 transition ${
                  isNew ? 'border-[var(--color-leaf)] shadow-[0_12px_30px_rgba(47,143,100,0.12)]' : 'border-[var(--color-line)]'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--color-line)] pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-2xl text-[var(--color-forest)]">{order.orderCode}</h2>
                      <span className="badge badge-ok">{isNew ? 'Baru Dibuat' : 'Tercatat'}</span>
                      <span className="badge">{paymentLabel}</span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--color-stone)]">
                      {formatDate(order.createdAt)} · Atas nama <strong className="text-[var(--color-ink)]">{order.customerName}</strong> ({order.phone})
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-xs text-[var(--color-stone)]">Total Pembayaran</p>
                    <p className="text-xl font-bold text-[var(--color-clay)]">{formatCurrency(order.grandTotal)}</p>
                  </div>
                </div>

                <div className="mt-4 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--color-forest)]">Barang yang di-checkout ({order.items.length} produk)</h3>
                    <div className="mt-3 divide-y divide-[var(--color-line)] rounded-2xl border border-[var(--color-line)] bg-[var(--color-bg)]/40 px-4">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                          <div className="flex items-center gap-3">
                            {item.image ? (
                              <img
                                src={item.image}
                                alt={item.name}
                                className="h-14 w-12 shrink-0 rounded-lg border border-[var(--color-line)] object-cover"
                              />
                            ) : null}
                            <div>
                              <Link to={`/product/${item.id}`} className="font-semibold text-[var(--color-forest)] hover:underline">
                                {item.name}
                              </Link>
                              <p className="text-xs text-[var(--color-stone)]">
                                SKU: {item.sku || '-'} · Ukuran {item.size || '-'} · {item.quantity} × {formatCurrency(item.price)}
                              </p>
                            </div>
                          </div>
                          <span className="shrink-0 font-semibold text-[var(--color-forest)]">
                            {formatCurrency(item.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 rounded-2xl bg-[var(--color-sand)] p-4 text-sm">
                    <h3 className="font-semibold text-[var(--color-forest)]">Detail Pengambilan & Pembayaran</h3>
                    <p>
                      <span className="text-[var(--color-stone)]">Pengambilan:</span>{' '}
                      <strong>{order.deliveryMethod === 'delivery' ? 'Kirim ke Alamat' : 'Ambil di Toko'}</strong>
                    </p>
                    <p className="text-xs text-[var(--color-ink)]/85">{order.address}</p>
                    <p>
                      <span className="text-[var(--color-stone)]">Pembayaran:</span>{' '}
                      <strong>{paymentLabel}</strong>
                    </p>
                    <p className="text-xs text-[var(--color-stone)]">{PAYMENT_INSTRUCTIONS[order.paymentMethod]}</p>
                    {order.notes ? (
                      <p className="text-xs">
                        <span className="text-[var(--color-stone)]">Catatan:</span> {order.notes}
                      </p>
                    ) : null}
                    <div className="space-y-1 border-t border-[var(--color-line)] pt-3 text-xs">
                      <div className="flex justify-between">
                        <span className="text-[var(--color-stone)]">Subtotal</span>
                        <span>{formatCurrency(order.subtotal)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[var(--color-stone)]">Ongkos kirim</span>
                        <span>{order.shippingCost === 0 ? 'Gratis' : formatCurrency(order.shippingCost)}</span>
                      </div>
                      <div className="flex justify-between text-sm font-bold text-[var(--color-forest)]">
                        <span>Total</span>
                        <span className="text-[var(--color-clay)]">{formatCurrency(order.grandTotal)}</span>
                      </div>
                    </div>
                    <a
                      href={buildWhatsAppOrderUrl(order)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary w-full text-center text-xs"
                    >
                      Konfirmasi ke WhatsApp Kasir
                    </a>
                    <button type="button" onClick={() => window.print()} className="btn btn-secondary w-full text-xs">
                      Cetak Struk Pesanan
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}

