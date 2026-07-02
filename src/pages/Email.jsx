import { useState } from 'react'

export default function Email() {
  const [status, setStatus] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setStatus('Mensagem enviada com sucesso!')
  }

  return (
    <main className="page-shell">
      <section className="page-header">
        <div>
          <p className="eyebrow">Email</p>
          <h1>Fale conosco</h1>
          <p>
            Envie sua mensagem. Estamos prontos para responder dúvidas sobre
            pedidos, livros e categorias.
          </p>
        </div>
      </section>

      <section className="contact-card">
        <form onSubmit={handleSubmit}>
          <div className="search-box">
            <label htmlFor="name">Nome completo</label>
            <input id="name" type="text" placeholder="Seu nome" required />
          </div>

          <div className="search-box">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="seu@email.com" required />
          </div>

          <div className="search-box">
            <label htmlFor="message">Mensagem</label>
            <textarea id="message" placeholder="Escreva sua dúvida..." required />
          </div>

          <button type="submit">Enviar mensagem</button>
        </form>

        {status && <p>{status}</p>}
      </section>
    </main>
  )
}
