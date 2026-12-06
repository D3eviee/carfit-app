import { LegalDocument, LegalSection, LegalSubList, LegalVariant } from "./LegalSection"

export const TermsOfServiceContent = ({ variant = "page" }: { variant?: LegalVariant }) => {
  return (
    <LegalDocument title="Regulamin serwisu" variant={variant}>
      <LegalSection title="1. Postanowienia ogólne" variant={variant}>
        <li>
          Niniejszy regulamin określa zasady korzystania z internetowej platformy CarFit dostępnej pod adresem{" "}
          <a href="https://www.car-fit.pl" className="underline">www.car-fit.pl</a>, umożliwiającej użytkownikom
          rezerwację usług motoryzacyjnych świadczonych przez niezależne warsztaty i mechaników.
        </li>
        <li>Serwis jest projektem testowym prowadzonym w charakterze niekomercyjnym i nie stanowi działalności gospodarczej w rozumieniu przepisów prawa.</li>
        <li>Właściciel serwisu nie jest stroną umów zawieranych pomiędzy użytkownikami a warsztatami i nie ponosi odpowiedzialności za wykonanie usług przez warsztaty.</li>
        <li>Korzystanie z serwisu oznacza akceptację niniejszego regulaminu.</li>
      </LegalSection>

      <LegalSection title="2. Definicje" variant={variant} ordered={false}>
        <li><b>Serwis</b> - platforma internetowa CarFit, umożliwiająca rezerwację usług motoryzacyjnych.</li>
        <li><b>Użytkownik</b> - osoba fizyczna lub prawna, która korzysta z funkcji serwisu, w tym zakłada konto i dokonuje rezerwacji.</li>
        <li><b>Warsztat</b> - niezależny podmiot (firma lub osoba), który oferuje usługi motoryzacyjne dostępne w serwisie.</li>
        <li><b>Rezerwacja</b> - zgłoszenie chęci skorzystania z usługi warsztatu przez użytkownika za pośrednictwem serwisu.</li>
      </LegalSection>

      <LegalSection title="3. Zakres usług" variant={variant}>
        <li>Serwis umożliwia użytkownikom przeglądanie ofert warsztatów oraz składanie rezerwacji usług bezpośrednio poprzez platformę.</li>
        <li>Serwis nie pobiera opłat od użytkowników za korzystanie z podstawowych funkcji.</li>
        <li>Serwis nie świadczy samodzielnie usług motoryzacyjnych i nie jest stroną umów zawieranych pomiędzy użytkownikiem a warsztatem.</li>
      </LegalSection>

      <LegalSection title="4. Rejestracja i konto użytkownika" variant={variant}>
        <li>Korzystanie z funkcji rezerwacyjnych wymaga założenia konta w serwisie.</li>
        <li>Użytkownik zobowiązuje się do podawania prawdziwych i aktualnych danych podczas rejestracji.</li>
        <li>Konto użytkownika jest przypisane do jednej osoby i nie może być udostępniane osobom trzecim.</li>
        <li>Użytkownik może w każdej chwili usunąć swoje konto, kontaktując się z administratorem serwisu.</li>
      </LegalSection>

      <LegalSection title="5. Rezerwacje usług" variant={variant}>
        <li>Dokonanie rezerwacji oznacza wyrażenie chęci skorzystania z usługi oferowanej przez wybrany warsztat.</li>
        <li>Szczegółowe warunki realizacji usługi (termin, cena, zakres) ustalane są indywidualnie między użytkownikiem a warsztatem.</li>
        <li>Serwis nie ponosi odpowiedzialności za jakość usług świadczonych przez warsztaty ani za niewykonanie lub nienależyte wykonanie umowy.</li>
      </LegalSection>

      <LegalSection title="6. Odpowiedzialność" variant={variant}>
        <li>Serwis działa jako platforma pośrednicząca i nie jest stroną umowy pomiędzy użytkownikiem a warsztatem.</li>
        <li>
          Serwis nie ponosi odpowiedzialności za:
          <LegalSubList>
            <li>działania lub zaniechania warsztatów</li>
            <li>szkody powstałe w wyniku korzystania z usług warsztatów</li>
            <li>problemy techniczne uniemożliwiające korzystanie z serwisu</li>
          </LegalSubList>
        </li>
      </LegalSection>

      <LegalSection title="7. Dane osobowe" variant={variant}>
        <li>Serwis może przetwarzać dane osobowe użytkowników wyłącznie w zakresie niezbędnym do świadczenia usług platformy.</li>
        <li>
          Szczegółowe zasady przetwarzania danych osobowych określa{" "}
          <a href="/policy" className="font-bold">Polityka prywatności</a> dostępna w serwisie.
        </li>
      </LegalSection>

      <LegalSection title="8. Postanowienia końcowe" variant={variant}>
        <li>Administrator zastrzega sobie prawo do wprowadzania zmian w regulaminie. O zmianach użytkownicy zostaną poinformowani z odpowiednim wyprzedzeniem.</li>
        <li>W sprawach nieuregulowanych niniejszym regulaminem zastosowanie mają odpowiednie przepisy prawa polskiego.</li>
        <li>Korzystanie z serwisu jest równoznaczne z akceptacją niniejszego regulaminu.</li>
      </LegalSection>
    </LegalDocument>
  )
}