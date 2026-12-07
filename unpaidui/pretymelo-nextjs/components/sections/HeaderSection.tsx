export function HeaderSection() {
  return (
    <>
      <header className="css-1b12xie">
        <div className="chakra-container css-7n227h">
          <div className="css-lygqz2">
            <a aria-label="pretymelo, retour à l&#x27;accueil" href="/">
              <div className="css-13qixdb">
                <img
                  src="/assets/logo.png"
                  alt="pretymelo"
                  className="chakra-image css-1fsvd30"
                />
                <p className="css-1agjkrm">pretymelo</p>
              </div>
            </a>
            <nav className="chakra-stack css-16cj32z">
              <a href="/#examples">
                <div className="css-jtv92d">Examples</div>
              </a>
              <a href="/#comment-ca-marche">
                <div className="css-jtv92d">Comment ça marche</div>
              </a>
              <a href="/#tarifs">
                <div className="css-jtv92d">Tarifs</div>
              </a>
              <a href="/#faq">
                <div className="css-jtv92d">FAQ</div>
              </a>
            </nav>
            <div className="chakra-stack css-vyigcq">
              <a
                type="button"
                className="chakra-button css-37jvmn"
                href="/login"
              >
                Connexion
              </a>
              <a
                type="button"
                className="chakra-button css-1l9sp3p"
                href="/onboarding"
              >
                Démarrer
              </a>
              <button
                type="button"
                aria-label="Ouvrir le menu"
                className="chakra-button css-iropl2"
              >
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <line x1="4" x2="20" y1="12" y2="12"></line>
                  <line x1="4" x2="20" y1="6" y2="6"></line>
                  <line x1="4" x2="20" y1="18" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
