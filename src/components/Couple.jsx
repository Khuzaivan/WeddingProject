import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { wedding } from "../data/wedding";
import "./Couple.css";

gsap.registerPlugin(ScrollTrigger);

// =========================================
// INSTAGRAM USERNAME
// Isi username tanpa @
// =========================================

const INSTAGRAM = {
  bride: "pandjimalinau",
  groom: "agungrayaaa",
};

// Terima username biasa, @username, atau link profil Instagram.
// Parameter tracking pada URL (?...) tidak ditampilkan.
function getInstagramUsername(value) {
  const raw = String(value || "").trim();
  if (!raw) return "";

  let candidate = raw;
  if (/^(https?:\/\/)?(www\.)?instagram\.com\//i.test(raw)) {
    try {
      const withProtocol = /^https?:\/\//i.test(raw)
        ? raw
        : `https://${raw}`;
      const url = new URL(withProtocol);
      candidate = url.pathname.split("/").filter(Boolean)[0] || "";
    } catch {
      return "";
    }
  }

  candidate = candidate.replace(/^@/, "").split(/[/?#]/)[0];
  return /^[a-zA-Z0-9._]{1,30}$/.test(candidate) ? candidate : "";
}

function Couple() {
  const sectionRef = useRef(null);

  // =========================================
  // COUPLE DATA
  // =========================================

  const coupleData = [
    {
      role: "THE BRIDE",
      type: "bride",
      ...wedding.bride,
    },
    {
      role: "THE GROOM",
      type: "groom",
      ...wedding.groom,
    },
  ];

  // =========================================
  // ORIGINAL GSAP ANIMATION
  // =========================================

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) return;

      const persons = gsap.utils.toArray(
        ".couple-person"
      );

      persons.forEach((person) => {
        const isGroom =
          person.dataset.type === "groom";

        const photo = person.querySelector(
          ".couple-photo-wrap img"
        );

        const role = person.querySelector(
          ".couple-role"
        );

        const name = person.querySelector(
          ".couple-info h3"
        );

        const divider = person.querySelector(
          ".couple-divider"
        );

        const parents = person.querySelector(
          ".couple-parents"
        );

        // PHOTO ANIMATION
        if (photo) {
          gsap.fromTo(
            photo,
            {
              scale: isGroom ? 1 : 1.3,
            },
            {
              scale: isGroom ? 1.3 : 1,
              ease: "none",
              scrollTrigger: {
                trigger: person,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // TEXT ANIMATION
        const direction = isGroom ? -75 : 75;

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: person,
            start: "top 65%",
            toggleActions: "play none none reverse",
          },
        });

        if (role) {
          timeline.fromTo(
            role,
            {
              opacity: 0,
              x: direction,
            },
            {
              opacity: 1,
              x: 0,
              duration: 0.7,
              ease: "power3.out",
            }
          );
        }

        if (name) {
          timeline.fromTo(
            name,
            {
              opacity: 0,
              x: direction,
            },
            {
              opacity: 1,
              x: 0,
              duration: 1.2,
              ease: "power3.out",
            },
            "-=0.35"
          );
        }

        if (divider) {
          timeline.fromTo(
            divider,
            {
              scaleX: 0,
              transformOrigin: isGroom
                ? "left center"
                : "right center",
            },
            {
              scaleX: 1,
              duration: 0.8,
              ease: "power2.out",
            },
            "-=0.65"
          );
        }

        if (parents) {
          timeline.fromTo(
            parents,
            {
              opacity: 0,
              x: direction,
            },
            {
              opacity: 1,
              x: 0,
              duration: 1,
              ease: "power3.out",
            },
            "-=0.45"
          );
        }
      });
    },
    { scope: sectionRef }
  );

  // =========================================
  // RENDER
  // =========================================

  return (
    <section
      className="couple-section"
      ref={sectionRef}
    >
      {/* OPENING GREETING */}
      <div className="couple-heading">
        <div className="couple-bismillah">
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </div>

        <h2 className="couple-greeting">
          Assalamu’alaikum Wr. Wb.
        </h2>

        <p className="couple-opening-text">
          Tanpa mengurangi rasa hormat,
          perkenankan kami mengundang
          Bapak/Ibu/Saudara/i, serta kerabat
          sekalian, untuk menghadiri acara
          pernikahan kami:
        </p>
      </div>

      {/* BRIDE & GROOM */}
      <div className="couple-container">
        {coupleData.map((person) => {
          const cleanUsername = getInstagramUsername(
            INSTAGRAM[person.type]
          );

          return (
            <article
              className="couple-person"
              data-type={person.type}
              key={person.type}
            >
              {/* FULLSCREEN PHOTO */}
              <div className="couple-photo-wrap">
                <img
                  src={person.photo}
                  alt={person.fullName}
                  loading="lazy"
                />
              </div>

              {/* TEXT OVER PHOTO */}
              <div className="couple-info">
                <p className="couple-role">
                  {person.role}
                </p>

                <h3>{person.fullName}</h3>

                <div className="couple-divider" />

                <p className="couple-parents">
                  {person.parents}
                </p>

                {/* INSTAGRAM LINK */}
                {cleanUsername && (
                  <a
                    className="couple-instagram"
                    style={{
                      display: "inline-flex",
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                      width: "fit-content",
                      maxWidth: "100%",
                      minHeight: "42px",
                      marginTop: "20px",
                      padding: "10px 18px",
                      border: "1px solid rgba(255,255,255,0.4)",
                      borderRadius: "999px",
                      background: "rgba(255,255,255,0.17)",
                      backdropFilter: "blur(8px)",
                      WebkitBackdropFilter: "blur(8px)",
                      color: "#fff",
                      fontFamily: '"Lora", Georgia, serif',
                      fontSize: "13px",
                      lineHeight: 1.3,
                      textDecoration: "none",
                      whiteSpace: "nowrap",
                      boxSizing: "border-box",
                    }}
                    href={`https://www.instagram.com/${cleanUsername}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Instagram ${person.fullName}`}
                  >
                    <svg
                      width="18"
                      height="18"
                      style={{ display: "block", flexShrink: 0 }}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>

                    <span style={{ display: "inline-block", whiteSpace: "nowrap" }}>
                      @{cleanUsername}
                    </span>
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Couple;
