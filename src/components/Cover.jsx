import { MailOpen } from "lucide-react";

// =========================================
// MENGAMBIL NAMA TAMU DARI URL
// =========================================

function getGuestName() {
  // Tetap mendukung format lama ?to=
  const params = new URLSearchParams(
    window.location.search
  );

  const queryName = params.get("to")?.trim();

  if (queryName) {
    return queryName.slice(0, 100);
  }

  // Format baru: /nama-tamu/
  const path = window.location.pathname;

  const segments = path
    .split("/")
    .filter(Boolean);

  if (segments.length === 0) {
    return "Tamu Undangan";
  }

  const slug = segments[segments.length - 1];

  let decodedName;

  try {
    decodedName = decodeURIComponent(slug);
  } catch {
    return "Tamu Undangan";
  }

  // Ubah tanda hubung menjadi spasi
  const formattedName = decodedName
    .replace(/-/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 100);

  if (!formattedName) {
    return "Tamu Undangan";
  }

  // Huruf awal tiap kata menjadi kapital
  return formattedName
    .split(" ")
    .map((word) => {
      if (!word) return "";

      return (
        word.charAt(0).toLocaleUpperCase("id-ID") +
        word.slice(1)
      );
    })
    .join(" ");
}

// =========================================
// COVER COMPONENT
// =========================================

function Cover({ onOpen }) {
  const guestName = getGuestName();

  return (
    <section className="invite-cover">
      {/* FOTO COVER */}
      <div
        className="invite-cover__background"
        aria-hidden="true"
      />

      {/* GRADIENT */}
      <div
        className="invite-cover__overlay"
        aria-hidden="true"
      />

      <div className="invite-cover__content">
        {/* BAGIAN ATAS */}
        <div className="invite-cover__top">
          <p className="invite-cover__label">
            THE WEDDING OF
          </p>

          <h1 className="invite-cover__names">
            <span className="invite-cover__person-name">
              Pandji
            </span>

            <span className="invite-cover__ampersand">
              &amp;
            </span>

            <span className="invite-cover__person-name">
              Agung
            </span>
          </h1>
        </div>

        {/* BAGIAN BAWAH */}
        <div className="invite-cover__bottom">
          <div className="invite-cover__recipient">
            <p>Kepada Yth.</p>
            <h3>{guestName}</h3>
          </div>

          <button
            type="button"
            className="invite-cover__button"
            onClick={onOpen}
          >
            <MailOpen size={17} />
            Open Invitation
          </button>
        </div>
      </div>
    </section>
  );
}

export default Cover;
