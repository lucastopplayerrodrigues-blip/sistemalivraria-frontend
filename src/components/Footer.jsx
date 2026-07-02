import { FiInstagram, FiFacebook, FiTwitter, FiMail, FiPhone } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <h2>Livraria Aura</h2>
          <p>Transformando sua experiência de compra de livros com design elegante e layout profissional.</p>
        </div>

        <div className="footer-links">
          <h3>Sobre nós</h3>
          <ul>
            <li>Missão e valores</li>
            <li>Equipe editorial</li>
            <li>Privacidade</li>
          </ul>
        </div>

        <div className="footer-links">
          <h3>Contato</h3>
          <ul>
            <li>
              <FiMail /> contato@livrariaaura.com
            </li>
            <li>
              <FiPhone /> +55 11 4000-1234
            </li>
            <li>Suporte 9h às 18h</li>
          </ul>
        </div>

        <div className="footer-links">
          <h3>Redes sociais</h3>
          <ul className="social-list">
            <li>
              <a href="#" aria-label="Instagram">
                <FiInstagram /> Instagram
              </a>
            </li>
            <li>
              <a href="#" aria-label="Facebook">
                <FiFacebook /> Facebook
              </a>
            </li>
            <li>
              <a href="#" aria-label="Twitter">
                <FiTwitter /> Twitter
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-copy">
        <p>© 2026 Livraria Aura. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
