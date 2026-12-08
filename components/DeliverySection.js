export default function DeliverySection() {
  return (
    <section id="delivery" className="section delivery-section" data-reveal>
      <div className="section-heading section-heading-left">
        <p className="eyebrow eyebrow-no-marker">DOSTAVA</p>
        <h2>
          Baklave i urmašice <span>na vašem kućnom pragu</span>
        </h2>
      </div>

      <div className="delivery-content">
        <div className="delivery-map">
          <img
            src="/assets/img/dostava_umesto_mape.jpg"
            alt=""
            className="delivery-map-image"
            loading="lazy"
          />
        </div>

        <div className="delivery-copy">
          <p>Dostavu vršimo na teritoriji užeg i šireg centra Beograda.</p>
          <p>
            Za porudžbine van šireg centra dostupno je preuzimanje kod Vera Konjarnik
            ili na lokaciji po dogovoru uz doplatu.
          </p>
          <p>Iznos doplate za dostavu zavisi od kilometraže.</p>
          <div className="delivery-prices">
            <h3>CENE DOSTAVE:</h3>
            <ul>
              <li>
                <span>
                  Dostava za pakovanje od 1kg i više je besplatna za Vračar, Dušanovac,
                  Lekino brdo. Za ostale delove Beograda dostavu naplaćujemo po
                  kilometraži (25 DIN/km).
                </span>
              </li>
              <li>
                <span>
                  Dostava za sva ostala pakovanja je 200 DIN za Vračar, Dušanovac,
                  Lekino brdo. Za ostale delove Bgd dostavu naplaćujemo po kilometraži
                  (25 DIN/km).
                </span>
              </li>
              <li>
                <span>
                  Lično preuzimanje za sva pakovanja je moguće kod Vera Konjarnik.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
