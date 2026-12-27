import "./Galeria2026.css";
import { lazy, Suspense, useState, useRef } from "react";
import intibs from "./assets/wycieczka.jpg";
import wcss from "./assets/wycieczka1.jpg";
import mierzejImg from './assets/mierzej.png';
import ciorgaImg from './assets/ciorga.png';
import zaleskiImg from './assets/TommyZaleski.png';
import logo0 from "./assets/Logos/logo-pwr.png";
import logo1 from "./assets/Logos/logo-wppt.png";
import logo2 from "./assets/Logos/logo-kfd.png";
import logo3 from "./assets/Logos/logo-ptf.png";
import logo4 from "./assets/Logos/logo-solaris.png";
import logo5 from "./assets/Logos/logo-quantumAI.jpg";
import logo6 from "./assets/Logos/pssf-logo.png";
import logo7 from "./assets/Logos/logo-redbull.png";
import logo8 from "./assets/Logos/logo-kolejkowo.png";
import logo9 from "./assets/Logos/logo-skyblue.png";

const partners = [
  [logo0, "Politechnika Wrocławska", "https://pwr.edu.pl/"],
  [logo1, "Wydział Podstawowych Problemów Techniki PWr", "https://wppt.pwr.edu.pl/"],
  [logo2, "Katedra Fizyki Doświadczalnej Politechniki Wrocławskiej", "https://kfd.pwr.edu.pl/"],
  [logo3, "Polskie Towarzystwo Fizyczne", "https://www.ptf.net.pl/"],
  [logo4, "Narodowe Centrum Promieniowania Synchrotronowego SOLARIS", "https://synchrotron.uj.edu.pl/"],
  [logo5, "Quantum AI Foundation", "https://www.qaif.org/"],
  [logo6, "Polskie Stowarzyszenie Studentów Fizyki", "https://pssf.edu.pl/"],
  [logo7, "Red Bull", "https://www.redbull.com/pl-pl/"],
  [logo8, "Kolejkowo", "https://kolejkowo.pl/"],
  [logo9, "Skyblue", "https://skyblue.education/"],
];

const programDays = [
  {
    id: 'friday',
    day: 'PIĄTEK',
    date: '25.09',
    events: [
      {
        start: '10:00',
        end: '13:00',
        title: 'Wycieczka do INTiBS',
        target: 'wycieczki',
      },
      {
        start: '11:30',
        end: '13:00',
        title: 'Wycieczka do WCSS',
        target: 'wycieczki',
      },
      {
        start: '13:00',
        end: '14:00',
        title: 'Otwarcie konferencji',
      },
      {
        start: '14:00',
        end: '15:30',
        title: 'Obiad',
      },
      {
        start: '15:30',
        end: '16:30',
        title: 'Wykład – prof. Marcin Mierzejewski',
        target: 'mierzejewski',
      },
      {
        start: '16:30',
        end: '17:30',
        title: 'Sesja prezentacyjna',
      },
      {
        start: '17:30',
        end: '19:00',
        title: 'μForFiz',
        target: 'mikroforfiz',
      },
    ],
  },
  {
    id: 'saturday',
    day: 'SOBOTA',
    date: '26.09',
    events: [
      {
        start: '09:00',
        end: '09:30',
        title: 'Kawka na start dnia',
      },
      {
        start: '09:30',
        end: '11:00',
        title: 'Sesja prezentacyjna',
      },
      {
        start: '11:00',
        end: '12:00',
        title: 'Wykład – prof. Tomasz Zaleski',
        target: 'zaleski',
      },
      {
        start: '12:00',
        end: '13:00',
        title: 'Przerwa kawowa',
      },
      {
        start: '13:00',
        end: '14:00',
        title: 'Sesja prezentacyjna',
      },
      {
        start: '14:00',
        end: '15:30',
        title: 'Obiad',
      },
      {
        start: '15:30',
        end: '17:00',
        title: 'Sesja posterowa',
      },
      {
        start: '17:00',
        end: '19:00',
        title: 'Integracja',
        href: 'https://www.facebook.com/PrzekretPubStudencki/?locale=pl_PL',
      },
    ],
  },
  {
    id: 'sunday',
    day: 'NIEDZIELA',
    date: '27.09',
    events: [
      {
        start: '09:00',
        end: '09:30',
        title: 'Kawka na start dnia',
      },
      {
        start: '09:30',
        end: '11:00',
        title: 'Sesja prezentacyjna',
      },
      {
        start: '11:00',
        end: '12:00',
        title: 'Wykład – prof. Mariusz Ciorga',
        target: 'ciorga',
      },
      {
        start: '12:00',
        end: '13:00',
        title: 'Sesja prezentacyjna',
      },
      {
        start: '13:00',
        end: '13:30',
        title: 'Przerwa kawowa',
      },
      {
        start: '13:30',
        end: '15:30',
        title: 'Zamknięcie konferencji',
      },
    ],
  },
];

const speakers = [
  {
    "photo": mierzejImg,
    "id": "mierzejewski",
    "name": "Prof. Marcin Mierzejewski",
    "title": "W jaki sposób makroskopowe układy zapominają o swojej przeszłości i czy jest to nieuniknione?",
    "bio": "Jest specjalistą w dziedzinie teoretycznej fizyki materii skondensowanej i układów silnie skorelowanych. Jego badania koncentrują się na dynamice nierównowagowej, transporcie kwantowym oraz właściwościach niskowymiarowych układów kwantowych, łącząc zaawansowane metody analityczne i numeryczne.",
    "abstract": [
      "Zjawisko termalizacji występuje powszechnie w otaczającym nas świecie złożonym z obiektów makroskopowych. Chociaż obiekty takie mają ogromną liczbę stopni swobody, po dostatecznie długim czasie ich własności fizyczne określone są przez stosunkowo niewielką liczbę parametrów takich jak temperatura, liczba cząsteczek czy magnetyzacja.",
      "Pozostałe informacje o stanie początkowym takich układów są tracone w trakcie ewolucji. Ponieważ termalizacja układów makroskopowych jest nierozłącznie związana z utratą informacji, szczególnym zainteresowaniem w ostatnich latach cieszyły się układy kwantowe, które nie wykazują termalizacji.",
      "W tym kontekście badano układy, w których brak termalizacji wynika z dodatkowych praw zachowania, oraz takie, gdzie silny nieporządek jest przyczyną braku termalizacji. W trakcie wykładu zostanie omówiona hipoteza wyjaśniająca powody termalizacji typowych, makroskopowych układów kwantowych oraz wybrane własności tych układów, które jej nie wykazują."
    ]
  },
  {
    "photo": ciorgaImg,
    "id": "ciorga",
    "name": "Prof. Mariusz Ciorga",
    "title": "Generacja i kontrolowanie prądów spinowych w półprzewodnikach: droga do realizacji tranzystora spinowego",
    "bio": "Zajmuje się eksperymentalną fizyką półprzewodników, transportem kwantowym i spintroniką. Jego badania obejmują transport spinowy oraz właściwości nowoczesnych nanostruktur i materiałów dwuwymiarowych, ze szczególnym uwzględnieniem zjawisk związanych ze spinem i oddziaływaniem spin-orbita.",
    "abstract": []
  },
  {
    "photo": zaleskiImg,
    "id": "zaleski",
    "name": "Prof. Tomasz Zaleski",
    "title": "Fizyka ciała stałego w sieciach optycznych",
    "bio": "Jest specjalistą w dziedzinie teoretycznej fizyki materii skondensowanej i układów silnie skorelowanych. Jego badania koncentrują się m.in. na ultrazimnych atomach w sieciach optycznych, które pozwalają badać zjawiska znane z fizyki ciała stałego w precyzyjnie kontrolowanych układach kwantowych. Jest również zastępcą dyrektora ds. naukowych INTiBS PAN.",
    "abstract": [
      "Własności wielu materiałów - od magnetyków po nadprzewodniki wysokotemperaturowe - wynikają z silnych oddziaływań między elektronami, których opis teoretyczny pozostaje jednym z najtrudniejszych problemów współczesnej fizyki. Ultrazimne atomy uwięzione w sieciach optycznych, czyli „kryształach ze światła\", pozwalają podejść do niego inaczej: zamiast rozwiązywać model, można go zbudować w laboratorium, kontrolując geometrię sieci, siłę oddziaływań, a nawet sztuczne pole magnetyczne. Wykład pokaże, jak powstaje taki sztuczny kryształ, jak obserwuje się w nim kwantowe przemiany fazowe i jak opisuje się je teoretycznie."
    ]
  },
];

const MikroForFiz = lazy(() => import("./components/MikroForFiz.jsx"));
const files = import.meta.glob("./assets/galeria/*.jpg", {
  eager: true, import: "default", query: "?url&no-inline",
});
const photos = Array.from({ length: 10 }, (_, index) => {
  const number = index + 1;
  const name = `${number}.jpg`;
  return { number, name, url: files[`./assets/galeria/${name}`] };
});
const books = import.meta.glob("./assets/abstrakty*.pdf", {
  eager: true, import: "default", query: "?url&no-inline",
});
const bookOral = books["./assets/abstrakty-ustne.pdf"];
const bookPoster = books["./assets/abstrakty-postery.pdf"];

function jump(target) {
  const panel = document.getElementById("ka26-" + target);
  if (!panel) return;
  if (panel.tagName === "DETAILS") panel.open = true;
  const control = panel.querySelector("summary, a");
  control?.focus({ preventScroll: true });
  panel.scrollIntoView({ block: "start" });
}

function Schedule() {
  const [day, selectDay] = useState(programDays[0]);
  return (
    <div className="ka-plan">
      <h3>Harmonogram</h3>
      <div className="ka-days" role="group" aria-label="Dzień konferencji">
        {programDays.map(d => (
          <button type="button" key={d.id} aria-pressed={day.id === d.id}
            onClick={() => selectDay(d)}>{d.day} <span>{d.date}</span></button>
        ))}
      </div>
      <ol aria-label={day.day + " " + day.date}>
        {day.events.map(e => (
          <li key={e.start + e.title}>
            <span>{e.start}–{e.end}</span>
            {e.target ? (
              <button type="button" onClick={() => jump(e.target)}>{e.title} ↗</button>
            ) : e.href ? <a href={e.href} target="_blank" rel="noopener noreferrer">{e.title} ↗</a>
              : <span>{e.title}</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Fold({ id, title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <details id={id} className="ka-fold" onToggle={e => setOpen(e.currentTarget.open)}>
      <summary>{title}</summary>
      {open && <Suspense fallback={<p role="status">Wczytywanie…</p>}>{children}</Suspense>}
    </details>
  );
}

export default function Archive2026() {
  const dialogRef = useRef(null);
  const touchStart = useRef(null);
  const [activePhoto, setActivePhoto] = useState(0);

  const availablePhotos = photos.filter(photo => photo.url);

  const openPhoto = (number) => {
    const index = availablePhotos.findIndex(
      photo => photo.number === number
    );

    if (index === -1) return;

    setActivePhoto(index);
    dialogRef.current?.showModal();
  };

  const closePhoto = () => {
    dialogRef.current?.close();
  };

  const nextPhoto = () => {
    if (!availablePhotos.length) return;

    setActivePhoto(
      prev => (prev + 1) % availablePhotos.length
    );
  };

  const prevPhoto = () => {
    if (!availablePhotos.length) return;

    setActivePhoto(
      prev =>
        (prev - 1 + availablePhotos.length) %
        availablePhotos.length
    );
  };
  return (
    <div className="ka-body">
      <h3>Zaproszeni prelegenci</h3>
      <div className="ka-people">
        {speakers.map(s => (
          <details id={"ka26-" + s.id} key={s.id}>
            <summary>
              <img src={s.photo} alt="" loading="lazy" />
              <strong>{s.name}</strong>
              <span>{s.title}</span>
            </summary>
            <p>{s.bio}</p>
            {s.abstract.length > 0 && <h4>Abstrakt wykładu</h4>}
            {s.abstract.map(t => <p key={t}>{t}</p>)}
          </details>
        ))}
      </div>
      <Schedule />
      {(bookOral || bookPoster) && (
  <div className="ka-books-section">
    <h3>Książki abstraktów</h3>

    <div className="ka-books">

      {bookOral && (
        <a
          className="ka-book"
          href={bookOral}
          target="_blank"
          rel="noopener noreferrer"
        >
          Prezentacje ustne
          <span>PDF ↗</span>
        </a>
      )}

      {bookPoster && (
        <a
          className="ka-book"
          href={bookPoster}
          target="_blank"
          rel="noopener noreferrer"
        >
          Sesja posterowa
          <span>PDF ↗</span>
        </a>
      )}

    </div>
  </div>
)}
      <div id="ka26-wycieczki">
        <h3>Wycieczki</h3>
        <div className="ka-trips">
          <a href="https://www.intibs.pl/" target="_blank" rel="noopener noreferrer">
            <img src={intibs} alt="" loading="lazy" />
            <strong>INTiBS PAN ↗</strong>
            <span>Instytut Niskich Temperatur i Badań Strukturalnych PAN we Wrocławiu</span>
          </a>
          <a href="https://wcss.pl/" target="_blank" rel="noopener noreferrer">
            <img src={wcss} alt="" loading="lazy" />
            <strong>WCSS ↗</strong>
            <span>Wrocławskie Centrum Sieciowo-Superkomputerowe, superkomputer LEM i komputer kwantowy Odra 5</span>
          </a>
        </div>
      </div>
      <Fold title="μForFiz" id="ka26-mikroforfiz"><MikroForFiz /></Fold>
      <h3>Patronaty i partnerzy</h3>
      <div className="ka-logos">
        {partners.map(([logo, name, url]) => (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer">
            <img src={logo} alt={name} title={name} loading="lazy" />
          </a>
        ))}
      </div>
      <Fold title="Galeria zdjęć" id="ka26-galeria">
  <div className="ka26-gallery">

    {photos.map(({ number, name, url }) =>
      url ? (
        <button
          key={name}
          type="button"
          className="ka26-thumbnail"
          onClick={() => openPhoto(number)}
          aria-label={`Powiększ zdjęcie nr ${number}`}
        >
          <img
            src={url}
            alt={`KRASNAL 2026 – zdjęcie nr ${number}`}
            loading="lazy"
          />
        </button>
      ) : (
        <div key={name} className="ka26-empty">
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <circle cx="8" cy="8" r="1.5" />
            <path d="M3 17l5-5 4 4 4-6 5 7" />
          </svg>

          <span>{name}</span>
        </div>
      )
    )}

  </div>

  <dialog
    ref={dialogRef}
    className="ka26-lightbox"
    aria-label="Galeria zdjęć KRASNAL 2026"
    onClick={(e) => {
      if (e.target === e.currentTarget) closePhoto();
    }}
    onKeyDown={(e) => {
      if (e.key === "ArrowRight") nextPhoto();
      if (e.key === "ArrowLeft") prevPhoto();
    }}
    onTouchStart={(e) => {
      touchStart.current = e.touches[0].clientX;
    }}
    onTouchEnd={(e) => {
      if (touchStart.current === null) return;

      const distance =
        touchStart.current - e.changedTouches[0].clientX;

      if (distance > 60) nextPhoto();
      if (distance < -60) prevPhoto();

      touchStart.current = null;
    }}
  >

    <button
      type="button"
      className="ka26-close"
      onClick={closePhoto}
      aria-label="Zamknij galerię"
    >
      ×
    </button>

    {availablePhotos.length > 1 && (
      <button
        type="button"
        className="ka26-arrow ka26-prev"
        onClick={prevPhoto}
        aria-label="Poprzednie zdjęcie"
      >
        ‹
      </button>
    )}

    {availablePhotos[activePhoto] && (
      <img
        className="ka26-full-photo"
        src={availablePhotos[activePhoto].url}
        alt={`KRASNAL 2026 – zdjęcie ${
          availablePhotos[activePhoto].number
        }`}
      />
    )}

    {availablePhotos.length > 1 && (
      <button
        type="button"
        className="ka26-arrow ka26-next"
        onClick={nextPhoto}
        aria-label="Następne zdjęcie"
      >
        ›
      </button>
    )}

    <div className="ka26-counter" aria-live="polite">
      {activePhoto + 1} / {availablePhotos.length}
    </div>

  </dialog>
</Fold>
    </div>
  );
}
