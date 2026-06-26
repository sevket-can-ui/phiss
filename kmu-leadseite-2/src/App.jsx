import {
  ShieldCheck,
  AlertTriangle,
  FileCheck2,
  Users,
  LockKeyhole,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  Mail,
  ClipboardCheck,
  Building2,
  ReceiptText,
  Siren
} from "lucide-react";

const deliverables = [
  "90-Minuten Mitarbeiterschulung",
  "Mitarbeiter-Checkliste",
  "Zahlungsfreigabe-Regel",
  "Meldeprozess bei Verdacht",
  "Verdachtsformular",
  "Management-Kurzbericht",
  "Schulungsnachweis"
];

const risks = [
  {
    icon: <Mail />,
    title: "Phishing-Mails",
    text: "Mitarbeiter lernen, gefälschte Absender, Links, Anhänge und Fake-Login-Seiten zu erkennen."
  },
  {
    icon: <ReceiptText />,
    title: "Fake-Rechnungen",
    text: "Neue Bankdaten, manipulierte Rechnungen und Lieferantenbetrug werden mit klaren Prüfregeln abgesichert."
  },
  {
    icon: <Siren />,
    title: "CEO-Fraud",
    text: "Dringende Zahlungsaufforderungen durch angebliche Chefs werden durch Rückbestätigung und 4-Augen-Prinzip entschärft."
  },
  {
    icon: <PhoneCall />,
    title: "Telefon- & WhatsApp-Betrug",
    text: "Mitarbeiter wissen, wann Druck, Autorität und Geheimhaltung Warnsignale sind."
  }
];

const processSteps = [
  {
    step: "1",
    title: "Risikoaufnahme",
    text: "Kurzes Gespräch mit Geschäftsführung, Buchhaltung oder IT: Zahlungsprozesse, bisherige Vorfälle, Meldewege und Schwachstellen."
  },
  {
    step: "2",
    title: "Mitarbeiterschulung",
    text: "Praxisnahe Schulung zu Phishing, CEO-Fraud, Fake-Rechnungen, Social Engineering, MFA und richtigem Meldeverhalten."
  },
  {
    step: "3",
    title: "Schutzregeln einführen",
    text: "Zahlungsfreigabe-Regel, Meldeprozess, Mitarbeiter-Checkliste und Verdachtsformular werden verständlich bereitgestellt."
  },
  {
    step: "4",
    title: "Management-Nachweis",
    text: "Die Geschäftsführung erhält einen Kurzbericht mit Risiken, Sofortmaßnahmen, Nachweisen und nächsten Schritten."
  }
];

const packages = [
  {
    name: "Kompakt",
    price: "690 €",
    label: "Online",
    features: [
      "90-Minuten Online-Schulung",
      "Mitarbeiter-Checkliste",
      "Schulungsnachweis",
      "Q&A am Ende"
    ]
  },
  {
    name: "Standard",
    price: "990 €",
    label: "Empfohlen",
    highlighted: true,
    features: [
      "Risikoaufnahme",
      "90-Minuten Schulung",
      "Zahlungsfreigabe-Regel",
      "Meldeprozess bei Verdacht",
      "Verdachtsformular",
      "Management-Kurzbericht",
      "Schulungsnachweis"
    ]
  },
  {
    name: "Premium",
    price: "ab 1.500 €",
    label: "Vor Ort",
    features: [
      "Alles aus Standard",
      "Vor-Ort-Schulung",
      "Individuelle Beispiele",
      "Abschlussgespräch",
      "Erweiterte Handlungsempfehlungen"
    ]
  }
];

function App() {
  return (
    <main>
      <nav className="nav">
        <div className="brand">
          <div className="brandIcon"><ShieldCheck size={22} /></div>
          <span>KMU Schutzsystem</span>
        </div>
        <div className="navLinks">
          <a href="#leistung">Leistung</a>
          <a href="#ablauf">Ablauf</a>
          <a href="#preise">Preise</a>
          <a className="navCta" href="#kontakt">Erstgespräch</a>
        </div>
      </nav>

      <section className="hero">
        <div className="heroContent">
          <div className="badge">
            <AlertTriangle size={16} />
            Anti-Phishing · CEO-Fraud · Fake-Rechnungen
          </div>
          <h1>Schützen Sie Ihr Unternehmen vor Phishing, Fake-Rechnungen und CEO-Fraud.</h1>
          <p className="heroText">
            Nicht nur Mitarbeiterschulung: Wir bauen ein einfaches Anti-Betrugs-Schutzsystem
            für KMU — mit Zahlungsfreigabe-Regel, Meldeprozess, Mitarbeiter-Checkliste und
            Management-Nachweis.
          </p>
          <div className="heroActions">
            <a className="primaryBtn" href="#kontakt">
              Kostenloses Erstgespräch anfragen <ArrowRight size={18} />
            </a>
            <a className="secondaryBtn" href="#leistung">Leistung ansehen</a>
          </div>
          <div className="trustRow">
            <span><CheckCircle2 size={16} /> Für kleine Unternehmen</span>
            <span><CheckCircle2 size={16} /> Keine komplizierte IT-Sprache</span>
            <span><CheckCircle2 size={16} /> Dokumentierbarer Nachweis</span>
          </div>
        </div>

        <div className="heroCard">
          <h3>Ihr Schutzsystem enthält:</h3>
          <ul>
            {deliverables.map((item) => (
              <li key={item}><CheckCircle2 size={18} /> {item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section problem">
        <div className="sectionHeader">
          <span className="eyebrow">Das Problem</span>
          <h2>Ein einziger Klick oder eine falsche Zahlung kann reichen.</h2>
          <p>
            Viele Angriffe auf KMU starten nicht mit komplizierter Hackertechnik,
            sondern mit E-Mails, Rechnungen, Telefonanrufen oder angeblichen Chef-Anweisungen.
          </p>
        </div>

        <div className="grid4">
          {risks.map((risk) => (
            <div className="riskCard" key={risk.title}>
              <div className="riskIcon">{risk.icon}</div>
              <h3>{risk.title}</h3>
              <p>{risk.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="leistung" className="section split">
        <div>
          <span className="eyebrow">Ihr USP</span>
          <h2>Keine trockene Cybersecurity-Schulung. Ein praktisches Schutzsystem.</h2>
          <p>
            Ihre Mitarbeitenden lernen nicht nur, Angriffe zu erkennen. Sie wissen danach auch,
            wie Zahlungen geprüft werden, wer bei Verdacht informiert wird und welche Regeln
            im Alltag gelten.
          </p>
        </div>

        <div className="featureList">
          <div className="feature">
            <Users />
            <div>
              <h3>Mitarbeiter schulen</h3>
              <p>Praxisnahe Beispiele zu Phishing, Fake-Rechnungen, CEO-Fraud und Social Engineering.</p>
            </div>
          </div>
          <div className="feature">
            <LockKeyhole />
            <div>
              <h3>Zahlungen absichern</h3>
              <p>Klare Rückbestätigung neuer Bankdaten und 4-Augen-Regel bei kritischen Zahlungen.</p>
            </div>
          </div>
          <div className="feature">
            <ClipboardCheck />
            <div>
              <h3>Meldeweg einführen</h3>
              <p>Einfacher Prozess: stoppen, sichern, melden, prüfen und dokumentieren.</p>
            </div>
          </div>
          <div className="feature">
            <FileCheck2 />
            <div>
              <h3>Nachweis liefern</h3>
              <p>Management-Bericht und Schulungsnachweis für interne Dokumentation.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="ablauf" className="section">
        <div className="sectionHeader">
          <span className="eyebrow">Ablauf</span>
          <h2>In einer Woche von Unsicherheit zu klaren Regeln.</h2>
        </div>
        <div className="steps">
          {processSteps.map((item) => (
            <div className="stepCard" key={item.step}>
              <div className="stepNumber">{item.step}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="preise" className="section">
        <div className="sectionHeader">
          <span className="eyebrow">Pakete</span>
          <h2>Klare Pakete für kleine Unternehmen.</h2>
          <p>Alle Preise netto. Umfang kann je nach Unternehmensgröße angepasst werden.</p>
        </div>

        <div className="pricing">
          {packages.map((pkg) => (
            <div className={`priceCard ${pkg.highlighted ? "highlighted" : ""}`} key={pkg.name}>
              <div className="priceTop">
                <h3>{pkg.name}</h3>
                <span>{pkg.label}</span>
              </div>
              <div className="price">{pkg.price}</div>
              <ul>
                {pkg.features.map((f) => (
                  <li key={f}><CheckCircle2 size={17} /> {f}</li>
                ))}
              </ul>
              <a href="#kontakt" className={pkg.highlighted ? "primaryBtn full" : "secondaryBtn full"}>
                Anfragen
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="section split darkBox">
        <div>
          <span className="eyebrow light">Für wen?</span>
          <h2>Für KMU ohne eigene Security-Abteilung.</h2>
          <p>
            Besonders geeignet für Unternehmen mit vielen E-Mails, Rechnungen, Kundendaten
            und Zahlungsprozessen.
          </p>
        </div>
        <div className="industries">
          {[
            "Steuerkanzleien",
            "Immobilienverwaltungen",
            "Arztpraxen",
            "kleine Kanzleien",
            "Handwerksbetriebe mit Büro",
            "Agenturen",
            "Autohäuser",
            "Pflegedienste",
            "Bauunternehmen"
          ].map((item) => (
            <span key={item}><Building2 size={15} /> {item}</span>
          ))}
        </div>
      </section>

      <section id="kontakt" className="section contact">
        <div className="contactBox">
          <span className="eyebrow">Kontakt</span>
          <h2>Kostenloses Erstgespräch anfragen</h2>
          <p>
            Schreiben Sie kurz, wie viele Mitarbeitende geschult werden sollen und ob die Schulung
            online oder vor Ort stattfinden soll.
          </p>
          <div className="contactActions">
            <a className="primaryBtn" href="mailto:kontakt@deine-domain.de?subject=Anfrage%20Anti-Betrugs-Schutzsystem">
              Anfrage per E-Mail senden <ArrowRight size={18} />
            </a>
            <p className="smallNote">E-Mail-Adresse später durch Ihre echte Adresse ersetzen.</p>
          </div>
        </div>
      </section>

      <footer>
        <p>© 2026 KMU Anti-Betrugs-Schutzsystem · Keine Rechtsberatung · Keine Zertifizierung · Fokus auf Schulung, Prozesse und Nachweise</p>
      </footer>
    </main>
  );
}

export default App;
