import { LegalDocument, LegalSection, LegalSubList, LegalVariant } from "./LegalSection"

export const PrivacyPolicyContent = ({ variant = "page" }: { variant?: LegalVariant }) => {
  return (
    <LegalDocument title="Polityka prywatności" variant={variant}>
      <LegalSection title="1. Postanowienia ogólne" variant={variant}>
        <li>
          Niniejsza Polityka prywatności określa zasady przetwarzania danych osobowych użytkowników serwisu <b>CarFit</b>,
          dostępnego pod adresem{" "}
          <a href="https://www.car-fit.pl" className="underline">www.car-fit.pl</a>, w tym cele, zakres, podstawy prawne
          oraz prawa użytkowników związane z przetwarzaniem danych.
        </li>
        <li>
          Administratorem danych osobowych w rozumieniu przepisów Rozporządzenia Parlamentu Europejskiego i Rady (UE)
          2016/679 z dnia 27 kwietnia 2016 r. („RODO”) jest: <b>Hipolit Roszkowski</b>, współtwórcy
          projektu CarFit.
        </li>
        <li>
          W sprawach dotyczących danych osobowych można się z nami skontaktować pod adresem e-mail:{" "}
          <b>support@car-fit.pl</b>.
        </li>
      </LegalSection>

      <LegalSection title="2. Zakres i cel przetwarzania danych osobowych" variant={variant}>
        <li>
          Serwis CarFit przetwarza dane osobowe użytkowników wyłącznie w zakresie niezbędnym do:
          <LegalSubList>
            <li>utworzenia i obsługi konta użytkownika w serwisie</li>
            <li>umożliwienia rezerwacji usług motoryzacyjnych oferowanych przez warsztaty</li>
            <li>kontaktu z użytkownikiem w sprawach związanych z rezerwacjami</li>
            <li>wysyłania informacji technicznych i powiadomień związanych z funkcjonowaniem serwisu</li>
            <li>realizacji obowiązków prawnych wynikających z przepisów prawa</li>
          </LegalSubList>
        </li>
        <li>
          Dane osobowe, które możemy przetwarzać, to w szczególności:
          <LegalSubList>
            <li>imię i nazwisko</li>
            <li>adres e-mail</li>
            <li>numer telefonu</li>
            <li>dane pojazdu (jeśli podane w procesie rezerwacji)</li>
            <li>dane dotyczące historii rezerwacji</li>
          </LegalSubList>
        </li>
      </LegalSection>

      <LegalSection title="3. Podstawy prawne przetwarzania danych" variant={variant}>
        <li>
          Podstawy prawne przetwarzania danych osobowych przez CarFit to:
          <LegalSubList>
            <li>art. 6 ust. 1 lit. b RODO - niezbędność przetwarzania do wykonania umowy (np. obsługa konta, realizacja rezerwacji)</li>
            <li>art. 6 ust. 1 lit. c RODO - obowiązek prawny (np. przechowywanie danych w celach rozliczeniowych)</li>
            <li>art. 6 ust. 1 lit. f RODO - prawnie uzasadniony interes administratora (np. kontakt z użytkownikiem, zapewnienie bezpieczeństwa serwisu)</li>
            <li>art. 6 ust. 1 lit. a RODO - zgoda użytkownika (np. na komunikację marketingową, jeśli taka zostanie wprowadzona)</li>
          </LegalSubList>
        </li>
      </LegalSection>

      <LegalSection title="4. Udostępnianie danych osobowych" variant={variant}>
        <li>Dane osobowe mogą być przekazywane warsztatom samochodowym, które realizują usługi rezerwowane za pośrednictwem serwisu, wyłącznie w zakresie niezbędnym do realizacji usługi.</li>
        <li>Dane mogą być również przekazywane podmiotom świadczącym usługi IT, hostingowe lub wsparcia technicznego, z którymi CarFit współpracuje.</li>
        <li>Dane osobowe nie są przekazywane do państw trzecich (poza Europejski Obszar Gospodarczy) ani organizacji międzynarodowych.</li>
      </LegalSection>

      <LegalSection title="5. Okres przechowywania danych" variant={variant}>
        <li>Dane osobowe użytkowników przechowywane są przez okres niezbędny do świadczenia usług w ramach serwisu oraz przez czas wymagany przepisami prawa (np. w zakresie roszczeń lub rozliczeń).</li>
        <li>W przypadku usunięcia konta użytkownika dane zostaną usunięte lub zanonimizowane w ciągu maksymalnie 30 dni, o ile ich dalsze przechowywanie nie jest wymagane przez prawo.</li>
      </LegalSection>

      <LegalSection title="6. Prawa użytkownika" variant={variant}>
        <li>
          Każdemu użytkownikowi przysługują następujące prawa w związku z przetwarzaniem jego danych osobowych:
          <LegalSubList>
            <li>prawo dostępu do danych</li>
            <li>prawo ich sprostowania</li>
            <li>prawo do usunięcia („prawo do bycia zapomnianym”)</li>
            <li>prawo do ograniczenia przetwarzania</li>
            <li>prawo do przenoszenia danych</li>
            <li>prawo wniesienia sprzeciwu wobec przetwarzania</li>
            <li>prawo cofnięcia zgody (jeśli przetwarzanie odbywa się na jej podstawie)</li>
          </LegalSubList>
        </li>
        <li>W celu realizacji powyższych praw należy skontaktować się z administratorem pod adresem: <b>support@car-fit.pl</b>.</li>
      </LegalSection>

      <LegalSection title="7. Pliki cookies" variant={variant}>
        <li>Serwis może używać plików cookies w celu zapewnienia prawidłowego działania strony, analizy ruchu oraz dostosowania treści do preferencji użytkowników.</li>
        <li>Użytkownik może w każdej chwili zmienić ustawienia cookies w swojej przeglądarce internetowej. Ograniczenie stosowania cookies może wpłynąć na funkcjonalność serwisu.</li>
      </LegalSection>

      <LegalSection title="8. Bezpieczeństwo danych" variant={variant}>
        <li>CarFit podejmuje odpowiednie środki techniczne i organizacyjne w celu ochrony danych osobowych użytkowników przed nieuprawnionym dostępem, utratą, zmianą lub zniszczeniem.</li>
        <li>Dostęp do danych mają wyłącznie osoby upoważnione przez administratorów i zobowiązane do zachowania ich poufności.</li>
      </LegalSection>

      <LegalSection title="9. Zmiany w Polityce prywatności" variant={variant}>
        <li>Administratorzy zastrzegają sobie prawo do wprowadzania zmian w niniejszej Polityce prywatności.</li>
        <li>Aktualna wersja dokumentu będzie zawsze dostępna w serwisie.</li>
        <li>O istotnych zmianach użytkownicy zostaną poinformowani drogą e-mailową lub poprzez komunikat w serwisie.</li>
      </LegalSection>
    </LegalDocument>
  )
}