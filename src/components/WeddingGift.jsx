
import { useState } from "react";
import { Gift, Copy, Check } from "lucide-react";
import "./WeddingGift.css";

// =========================================
// DATA REKENING - TETAP SEPERTI ASLINYA
// =========================================

const gifts = [
  {
    bank: "BRI",
    number: "0104-01070193508",
    holder: "AGUNG RAYA",
  },
  {
    bank: "Bank Mandiri",
    number: "1770016948686",
    holder: "PANDJI NOERYANDIZNA",
  },
];

function WeddingGift() {
  const [copiedNumber, setCopiedNumber] = useState(null);

  // =========================================
  // COPY ACCOUNT NUMBER
  // =========================================

  async function copyNumber(number) {
    try {
      await navigator.clipboard.writeText(number);
      setCopiedNumber(number);
    } catch {
      setCopiedNumber(null);
      window.alert("Gagal menyalin. Coba lagi.");
    }
  }

  return (
    <section className="wedding-gift">
      {/* HEADING - TIDAK DIUBAH */}

      <div className="gift-heading">
        <Gift size={30} strokeWidth={1.2} />

        <p>SHARING HAPPINESS</p>

        <h2>Wedding Gift</h2>

        <span>
          Your love and blessings mean the world to us.
        </span>
      </div>

      <p className="gift-description">
        For those who wish to send a wedding gift,
        we have provided the following information.
      </p>

      {/* REKENING */}

      <div className="gift-list">
        {gifts.map((gift) => {
          const copied = copiedNumber === gift.number;

          return (
            <article className="gift-card" key={gift.number}>
              <div className="gift-card-content">
                {/* NAMA PEMILIK */}

                <p className="gift-holder">
                  {gift.holder}
                </p>

                {/* BANK DAN NOMOR REKENING */}

                <div className="gift-account">
                  <p className="gift-bank">
                    {gift.bank}
                  </p>

                  <p className="gift-number">
                    {gift.number}
                  </p>
                </div>

                {/* COPY BUTTON */}

                <button
                  type="button"
                  className="gift-copy-button"
                  onClick={() => copyNumber(gift.number)}
                  aria-label={
                    copied
                      ? `Nomor rekening ${gift.bank} berhasil disalin`
                      : `Salin nomor rekening ${gift.bank}`
                  }
                  title={copied ? "Copied!" : "Copy Number"}
                >
                  {copied ? (
                    <Check size={20} strokeWidth={1.7} />
                  ) : (
                    <Copy size={20} strokeWidth={1.7} />
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default WeddingGift;
