import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: "Datenschutzerklärung für nanachimi.digital gemäß DSGVO.",
  alternates: { canonical: "/de/datenschutz/" },
};

const { address } = SITE_CONFIG;

export default function DatenschutzPage() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl prose prose-gray">
          <h1 className="text-3xl font-bold">Datenschutzerklärung</h1>

          <h2>1. Verantwortlicher</h2>
          <p>
            Achille Nana Chimi, NanaChimi Digital
            <br />
            {address.street}, {address.postalCode} {address.city}
            <br />
            E-Mail: {SITE_CONFIG.contactEmail}
          </p>

          <h2>2. Das Wichtigste in Kürze</h2>
          <ul>
            <li>Diese Website setzt keine Cookies und kein Tracking ein.</li>
            <li>
              Personenbezogene Daten verarbeiten wir nur, wenn Sie einen Termin
              buchen, eine Projektanfrage senden oder uns per WhatsApp bzw.
              E-Mail kontaktieren.
            </li>
            <li>
              Termindaten löschen wir 90 Tage nach dem Gespräch, Projektanfragen
              90 Tage nach Eingang automatisch.
            </li>
          </ul>

          <h2>3. Hosting und Auslieferung der Website</h2>
          <p>
            Die Website wird über Cloudflare ausgeliefert (Cloudflare, Inc., 101
            Townsend St., San Francisco, CA 94107, USA). Beim Aufruf verarbeitet
            Cloudflare technisch notwendige Daten wie IP-Adresse, Datum und
            Uhrzeit, aufgerufene Seite und Browser-Informationen, um die Website
            sicher und schnell bereitzustellen und Angriffe abzuwehren.
          </p>
          <p>
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes
            Interesse an einem sicheren, stabilen Betrieb). Mit Cloudflare
            besteht ein Auftragsverarbeitungsvertrag. Cloudflare ist unter dem
            EU-US Data Privacy Framework zertifiziert; ergänzend gelten die
            EU-Standardvertragsklauseln. Weitere Informationen:{" "}
            <a href="https://www.cloudflare.com/de-de/privacypolicy/" target="_blank" rel="noopener noreferrer">
              cloudflare.com/privacypolicy
            </a>
            .
          </p>

          <h3>Reichweitenmessung</h3>
          <p>
            Um zu erfahren, über welche Websites und Links Besucher zu uns
            kommen, zählt unser Server beim ersten Seitenaufruf eines Besuchs
            folgende Angaben: Datum, aufgerufene Seite, die Domain der
            verweisenden Website (nicht deren vollständige Adresse),
            Kampagnenparameter im Link (utm_source, utm_medium, utm_campaign),
            das Land, das Cloudflare aus der IP-Adresse ableitet, und den
            Gerätetyp (Mobilgerät oder Desktop).
          </p>
          <p>
            Die IP-Adresse selbst und die vollständige Browserkennung werden
            dabei nicht gespeichert. Es werden keine Cookies gesetzt, keine
            Skripte dafür geladen, keine Daten auf Ihrem Gerät gespeichert oder
            ausgelesen und keine Nutzerprofile gebildet; die Angaben lassen
            sich keiner Person zuordnen. Sie werden in einer Datenbank bei
            Cloudflare mit Speicherort in Westeuropa gespeichert und nach 13
            Monaten gelöscht. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO
            (berechtigtes Interesse, die Reichweite der Website und die
            Wirkung von Verweisen zu messen).
          </p>

          <h2>4. Cookies</h2>
          <p>
            Diese Website verwendet keine Cookies und speichert keine Daten in
            Ihrem Browser. Ein Cookie-Banner ist deshalb nicht erforderlich.
          </p>

          <h2>5. Terminbuchung und Projektanfrage</h2>
          <p>
            Wenn Sie über unsere Website einen Termin buchen, verarbeiten wir
            Name, E-Mail-Adresse, Telefonnummer, gewählten Termin sowie freiwillig
            Ihren Betrieb und Ihr Anliegen. Zur Missbrauchsabwehr speichern wir
            außerdem einen nicht rückrechenbaren Hashwert Ihrer IP-Adresse.
          </p>
          <p>
            Zweck ist die Vereinbarung und Durchführung des Gesprächs.
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche
            Maßnahmen auf Ihre Anfrage). Die Daten werden in einer Datenbank von
            Cloudflare mit Speicherort in Westeuropa gespeichert und uns per
            E-Mail mitgeteilt. Wir löschen sie automatisch 90 Tage nach dem
            Termin, sofern daraus kein Auftrag entsteht.
          </p>

          <h3>Projektanfrage</h3>
          <p>
            Wenn Sie über das Formular &bdquo;Projekt anfragen&ldquo; eine Anfrage
            senden, verarbeiten wir Name, E-Mail-Adresse, Ihre Beschreibung des
            Vorhabens, den gewählten Budgetrahmen sowie freiwillig Unternehmen,
            Telefonnummer, Themen, gewünschten Start, Einsatzmodell und
            Einsatzort. Zur Missbrauchsabwehr speichern wir außerdem einen nicht
            rückrechenbaren Hashwert Ihrer IP-Adresse.
          </p>
          <p>
            Zweck ist die Prüfung und Beantwortung Ihrer Anfrage.
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche
            Maßnahmen auf Ihre Anfrage). Die Daten werden wie bei der
            Terminbuchung bei Cloudflare mit Speicherort in Westeuropa
            gespeichert und uns per E-Mail mitgeteilt. Wir löschen sie
            automatisch 90 Tage nach Eingang, sofern daraus kein Auftrag
            entsteht.
          </p>

          <h2>6. Kontakt per WhatsApp</h2>
          <p>
            Über die Schaltflächen &bdquo;Per WhatsApp anfragen&ldquo; öffnen
            Sie einen Chat mit uns in WhatsApp. Erst durch diesen Klick wird eine
            Verbindung zu WhatsApp (WhatsApp Ireland Limited, Merrion Road,
            Dublin 4, Irland, eine Tochter der Meta Platforms, Inc.) hergestellt.
            WhatsApp verarbeitet dabei Daten nach eigenen Bedingungen, unter
            Umständen auch in den USA. Wenn Sie uns schreiben, verarbeiten wir
            Ihre Telefonnummer, Ihren Namen und den Inhalt Ihrer Nachrichten, um
            Ihre Anfrage zu beantworten (Art. 6 Abs. 1 lit. b DSGVO). Sie können
            uns alternativ jederzeit per E-Mail erreichen.
          </p>

          <h2>7. Kontakt per E-Mail</h2>
          <p>
            Wenn Sie uns per E-Mail kontaktieren, speichern wir Ihre Angaben zur
            Bearbeitung der Anfrage und für Anschlussfragen (Art. 6 Abs. 1 lit. b
            bzw. f DSGVO). Die Daten löschen wir, sobald sie nicht mehr
            erforderlich sind und keine gesetzlichen Aufbewahrungspflichten
            bestehen.
          </p>

          <h2>8. Videogespräche</h2>
          <p>
            Für das Erstgespräch nutzen wir einen Videokonferenzdienst. Dabei werden
            Name, ggf. Bild und Ton sowie technische Verbindungsdaten
            verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Welchen
            Dienst wir verwenden, teilen wir Ihnen mit der Einladung mit.
          </p>

          <h2>9. Ihre Rechte</h2>
          <p>
            Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art.
            16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18),
            Datenübertragbarkeit (Art. 20) und Widerspruch gegen Verarbeitungen
            auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (Art. 21). Wenden Sie
            sich dazu an {SITE_CONFIG.contactEmail}.
          </p>
          <p>
            Sie haben außerdem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde
            zu beschweren, zum Beispiel beim Landesbeauftragten für den
            Datenschutz und die Informationsfreiheit Rheinland-Pfalz.
          </p>

          <h2>10. SSL-/TLS-Verschlüsselung</h2>
          <p>
            Diese Website nutzt aus Sicherheitsgründen eine TLS-Verschlüsselung.
            Sie erkennen eine verschlüsselte Verbindung an &bdquo;https://&ldquo;
            in der Adresszeile Ihres Browsers.
          </p>

          <p className="text-sm text-muted-foreground">Stand: Dezember 2026</p>
        </div>
      </div>
    </section>
  );
}
