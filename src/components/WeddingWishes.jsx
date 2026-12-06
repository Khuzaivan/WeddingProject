
import { useEffect, useState } from "react";
import {
  Heart,
  Send,
  CheckCircle2,
  MessageCircleHeart,
} from "lucide-react";

import { supabase } from "../lib/supabase";
import "./WeddingWishes.css";

function WeddingWishes() {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState("");
  const [message, setMessage] = useState("");

  const [wishes, setWishes] = useState([]);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // =========================================
  // MENGAMBIL UCAPAN DARI DATABASE
  // =========================================

  async function fetchWishes() {
    const { data, error } = await supabase
      .from("wedding_wishes")
      .select("id, name, attendance, message, created_at")
      .order("created_at", { ascending: false })
      .limit(100);

    if (error) {
      throw error;
    }

    return data || [];
  }

  useEffect(() => {
    let active = true;

    async function loadWishes() {
      try {
        const data = await fetchWishes();

        if (active) {
          setWishes(data);
          setErrorMessage("");
        }
      } catch (error) {
        console.error(
          "Gagal mengambil ucapan:",
          error
        );

        if (active) {
          setErrorMessage(
            "Ucapan belum bisa dimuat. Coba refresh halaman."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadWishes();

    return () => {
      active = false;
    };
  }, []);

  // =========================================
  // MENGIRIM UCAPAN KE DATABASE
  // =========================================

  async function handleSubmit(event) {
    event.preventDefault();

    if (submitting) return;

    const cleanName = name.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !attendance || !cleanMessage) {
      alert("Mohon lengkapi semua kolom terlebih dahulu.");
      return;
    }

    if (cleanName.length > 80 || cleanMessage.length > 500) {
      alert("Nama atau ucapan terlalu panjang.");
      return;
    }

    if (
      attendance !== "Hadir" &&
      attendance !== "Tidak Hadir"
    ) {
      alert("Pilihan kehadiran tidak valid.");
      return;
    }

    setSubmitting(true);
    setSuccess(false);
    setErrorMessage("");

    try {
      const { error } = await supabase
        .from("wedding_wishes")
        .insert([
          {
            name: cleanName,
            attendance,
            message: cleanMessage,
          },
        ]);

      if (error) {
        throw error;
      }

      setName("");
      setAttendance("");
      setMessage("");
      setSuccess(true);

      // Perbarui daftar setelah berhasil menyimpan
      try {
        const updatedWishes = await fetchWishes();
        setWishes(updatedWishes);
      } catch (refreshError) {
        console.error(
          "Ucapan tersimpan, tetapi daftar gagal diperbarui:",
          refreshError
        );
      }

      alert("Ucapan berhasil dikirim! ❤️");
    } catch (error) {
      console.error(
        "Gagal menyimpan ucapan:",
        error
      );

      setErrorMessage(
        "Gagal mengirim ucapan. Periksa koneksi dan coba lagi."
      );
    } finally {
      setSubmitting(false);
    }
  }

  // =========================================
  // FORMAT TANGGAL
  // =========================================

  function formatDate(date) {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "";
    }

    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Jakarta",
    }).format(parsedDate);
  }

  // =========================================
  // RENDER
  // =========================================

  return (
    <section className="wishes-section" id="wishes">
      {/* HEADER */}
      <div className="wishes-heading">
        <Heart size={30} strokeWidth={1.2} />

        <p>LEAVE YOUR BLESSINGS</p>

        <h2>Wedding Wishes</h2>

        <span>
          Your kind words mean the world to us.
        </span>
      </div>

      {/* FORM RSVP */}
      <div className="wishes-form-container">
        <div className="wishes-form-heading">
          <h3>RSVP & Wishes</h3>

          <p>
            Kindly confirm your attendance
            and leave your wishes below.
          </p>
        </div>

        <form
          className="wishes-form"
          onSubmit={handleSubmit}
        >
          {/* NAMA */}
          <div className="wishes-form-group">
            <label htmlFor="guest-name">
              Your Name
            </label>

            <input
              id="guest-name"
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSuccess(false);
              }}
              maxLength={80}
              required
            />
          </div>

          {/* KEHADIRAN */}
          <div className="wishes-form-group">
            <label htmlFor="guest-attendance">
              Attendance Confirmation
            </label>

            <select
              id="guest-attendance"
              value={attendance}
              onChange={(e) => {
                setAttendance(e.target.value);
                setSuccess(false);
              }}
              required
            >
              <option value="">
                Select your attendance
              </option>

              <option value="Hadir">
                Will Attend
              </option>

              <option value="Tidak Hadir">
                Unable to Attend
              </option>
            </select>
          </div>

          {/* UCAPAN */}
          <div className="wishes-form-group">
            <label htmlFor="guest-message">
              Your Wishes
            </label>

            <textarea
              id="guest-message"
              placeholder="Write your wishes here..."
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setSuccess(false);
              }}
              rows={5}
              maxLength={500}
              required
            />
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="wishes-submit-button"
            disabled={submitting}
          >
            <Send size={17} />

            {submitting
              ? "Sending..."
              : "Send Wishes"}
          </button>

          {success && (
            <p
              className="wishes-success"
              role="status"
            >
              <CheckCircle2 size={18} />
              Thank you for your wishes!
            </p>
          )}

          {errorMessage && (
            <p role="alert" className="wishes-success">
              {errorMessage}
            </p>
          )}
        </form>
      </div>

      {/* DAFTAR UCAPAN */}
      <div className="wishes-list-container">
        <div className="wishes-list-heading">
          <MessageCircleHeart size={24} />

          <h3>Messages of Love</h3>

          <p>
            {wishes.length}
            {wishes.length === 100 ? "+" : ""} Wishes
          </p>
        </div>

        <div className="wishes-list">
          {loading ? (
            <div className="wishes-empty">
              <p>Loading wishes...</p>
            </div>
          ) : wishes.length === 0 ? (
            <div className="wishes-empty">
              <Heart size={25} />

              <p>
                Be the first to leave a wish
                for the happy couple.
              </p>
            </div>
          ) : (
            wishes.map((wish) => (
              <article
                className="wishes-card"
                key={wish.id}
              >
                <div className="wishes-card-header">
                  <h4>{wish.name}</h4>

                  <span
                    className={
                      wish.attendance === "Hadir"
                        ? "attendance-badge attending"
                        : "attendance-badge not-attending"
                    }
                  >
                    {wish.attendance}
                  </span>
                </div>

                <p>{wish.message}</p>

                <small>
                  {formatDate(wish.created_at)}
                </small>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default WeddingWishes;
