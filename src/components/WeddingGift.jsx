
import { useState } from "react";
import { Gift, Copy, Check } from "lucide-react";
import "./WeddingGift.css";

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

      {gifts.map((gift) => {
        const copied = copiedNumber === gift.number;

        return (
          <div className="gift-card" key={gift.number}>
            <p className="gift-bank">{gift.bank}</p>

            <h3>{gift.number}</h3>

            <p>{gift.holder}</p>

            <button
              type="button"
              className="gift-copy-button"
              onClick={() => copyNumber(gift.number)}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Copied!" : "Copy Number"}
            </button>
          </div>
        );
      })}
    </section>
  );
}

export default WeddingGift;
