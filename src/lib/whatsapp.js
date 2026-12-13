import { PAYMENT_METHODS, STORE_WHATSAPP } from './constants'
import { formatCurrency } from './format'

export function buildWhatsAppOrderUrl(order) {
  const paymentLabel =
    PAYMENT_METHODS.find((m) => m.value === order.paymentMethod)?.label || order.paymentMethod
  const deliveryLabel =
    order.deliveryMethod === 'delivery' ? `Kirim ke Alamat (${order.address})` : 'Ambil di Toko (Pickup)'

  const itemLines = order.items
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.size || '-'}) x${item.quantity} = ${formatCurrency(
          item.price * item.quantity
        )}`
    )
    .join('\n')

  const lines = [
    'Halo Kasir ThriftLoop, saya ingin konfirmasi pesanan:',
    '',
    `*Kode Pesanan:* ${order.orderCode}`,
    `*Nama:* ${order.customerName}`,
    `*No. WA:* ${order.phone}`,
    `*Pengambilan:* ${deliveryLabel}`,
    `*Pembayaran:* ${paymentLabel}`,
    '',
    '*Daftar Barang:*',
    itemLines,
    '',
    `Subtotal: ${formatCurrency(order.subtotal)}`,
    `Ongkir: ${order.shippingCost === 0 ? 'Gratis' : formatCurrency(order.shippingCost)}`,
    `*Total Bayar: ${formatCurrency(order.grandTotal)}*`,
  ]

  if (order.notes) {
    lines.push('', `*Catatan:* ${order.notes}`)
  }

  const phone = STORE_WHATSAPP.replace(/\D/g, '')
  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`
}

