export function FooterSection() {
  return (
    <>
      <footer className="css-vo9piq">
        <div className="chakra-container css-7n227h">
          <div className="css-1yh45wd">
            <div className="chakra-stack css-1w6r6op">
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
              <p className="css-12jkowi">
                Recevez les nouveautés et nos meilleurs conseils pour écrire de
                meilleurs prompts.
              </p>
              <form className="css-1ioibwk">
                <input
                  type="email"
                  required
                  placeholder="Votre e-mail"
                  aria-label="Adresse e-mail"
                  className="chakra-input css-1u3x9q7"
                  defaultValue=""
                />
                <button type="submit" className="chakra-button css-1qqoep2">
                  S&#x27;abonner
                </button>
              </form>
            </div>
            <div className="chakra-stack css-16p2oxl">
              <p className="css-1ui1w5m">Produit</p>
              <a className="css-nx8ivn" href="/studio">
                Studio de création
              </a>
              <a className="css-nx8ivn" href="/#examples">
                Exemples
              </a>
              <a className="css-nx8ivn" href="/#comment-ca-marche">
                Comment ça marche
              </a>
              <a className="css-nx8ivn" href="/#tarifs">
                Tarifs
              </a>
            </div>
            <div className="chakra-stack css-16p2oxl">
              <p className="css-1ui1w5m">Ressources</p>
              <a className="css-nx8ivn" href="/guide-prompts">
                Guide de prompts
              </a>
              <a className="css-nx8ivn" href="/#faq">
                Questions fréquentes
              </a>
              <a
                href="mailto:Sales@eunixtechnologies.com"
                className="css-nx8ivn"
              >
                Sales@eunixtechnologies.com
              </a>
            </div>
            <div className="chakra-stack css-16p2oxl">
              <p className="css-1ui1w5m">Légal</p>
              <a className="css-nx8ivn" href="/cgu">
                Conditions d&#x27;utilisation
              </a>
              <a className="css-nx8ivn" href="/confidentialite">
                Confidentialité
              </a>
            </div>
          </div>
          <div className="css-1xgtp94">
            <p className="css-qd6m57">
              © 2026 pretymelo. Tous droits réservés.
            </p>
            <div className="chakra-stack css-1s6rqvh">
              <p>Powered by</p>
              <a
                href="https://www.eunixtechnologies.com"
                target="_blank"
                rel="noopener noreferrer"
                className="css-6wmgac"
              >
                Eunix Technologies
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
