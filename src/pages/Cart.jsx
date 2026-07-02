import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import api from '../services/api'
import Toast from '../components/Toast.jsx'

export default function Cart() {
  const navigate = useNavigate()
  const { items, removeFromCart, updateQuantity, clearCart, total, count } = useCart()
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState({ message: '', type: 'info' })

  async function handleCheckout() {
    if (items.length === 0) {
      setToast({ message: 'Adicione livros antes de finalizar a compra.', type: 'error' })
      return
    }

    setLoading(true)
    setToast({ message: '', type: 'info' })

    try {
      const payload = {
        items: items.map(({ id, title, author, genre, price, quantity }) => ({
          id,
          title,
          author,
          genre,
          price,
          quantity,
        })),
        total,
        purchasedAt: new Date().toISOString(),
      }

      await api.post('/compras', payload)
      clearCart()
      setToast({ message: 'Compra registrada com sucesso no backend!', type: 'success' })
    } catch {
      setToast({
        message: 'Falha ao processar a compra. Verifique a conexão com o backend e tente novamente.',
        type: 'error',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="page-shell page-shell-large">
      <section className="page-header page-header-slim">
        <div>
          <p className="eyebrow">Carrinho</p>
          <h1>Seus pedidos</h1>
          <p>Confira os itens no carrinho, ajuste quantidades e finalize a compra com segurança.</p>
        </div>
      </section>

      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: 'info' })} />

      {items.length === 0 ? (
        <section className="empty-state">
          <h2>Seu carrinho está vazio</h2>
          <p>Adicione livros ao carrinho para ver o resumo do pedido.</p>
          <button type="button" className="button button-primary" onClick={() => navigate('/livros')}>
            Continuar comprando
          </button>
        </section>
      ) : (
        <section className="cart-layout">
          <div className="cart-items-panel">
            <ul>
              {items.map((item) => (
                <li key={item.id} className="cart-item">
                  <div className="cart-thumb">
                    <img
                      src={item.image || 'https://via.placeholder.com/180x240/8b5cf6/ffffff?text=Livro'}
                      alt={item.title}
                    />
                  </div>
                  <div className="cart-info">
                    <div className="cart-info-main">
                      <h3>{item.title}</h3>
                      <p className="book-author">{item.author}</p>
                      <strong className="book-price">R$ {Number(item.price).toFixed(2).replace('.', ',')}</strong>
                    </div>
                    <div className="cart-actions">
                      <label>
                        Quantidade
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, Math.max(1, Number(e.target.value) || 1))}
                        />
                      </label>
                      <button type="button" className="button button-secondary outline" onClick={() => removeFromCart(item.id)}>
                        Remover
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <aside className="cart-summary-panel">
            <div className="summary-card">
              <h2>Resumo da compra</h2>
              <div className="summary-row">
                <span>Itens</span>
                <strong>{count}</strong>
              </div>
              <div className="summary-row">
                <span>Subtotal</span>
                <strong>R$ {total.toFixed(2).replace('.', ',')}</strong>
              </div>
              <div className="summary-total">
                <span>Total</span>
                <strong>R$ {total.toFixed(2).replace('.', ',')}</strong>
              </div>
              <button type="button" className="button button-primary" onClick={handleCheckout} disabled={loading}>
                {loading ? 'Processando...' : 'Finalizar compra'}
              </button>
              <button type="button" className="button button-secondary outline" onClick={() => navigate('/livros')}>
                Continuar comprando
              </button>
            </div>
          </aside>
        </section>
      )}
    </main>
  )
}
