import React, { useCallback, useEffect, useRef, useState } from "react";
import "../pixel/pixelIntro.css";

const TEXT = "92 KA MÊ RA";
const BLOCKS = 12;
// Cánh hoa rụng: 7 cánh đào bên trái, 7 cánh mai bên phải
const PETALS = Array.from({ length: 14 }, (_, i) => {
  const left = i < 7;
  const k = i % 7;
  return {
    cls: left ? "pxi-petal dao" : "pxi-petal mai",
    style: {
      left: `${(left ? 4 : 62) + k * 5}%`,
      animationDuration: `${3.2 + (k % 3) * 0.7}s`,
      animationDelay: `-${(k * 1.3 + (left ? 0 : 0.6)).toFixed(1)}s`,
      "--dx": `${(left ? 1 : -1) * (30 + (k % 4) * 18)}px`,
    },
  };
});
const MSG = ["Đang bật đèn tiệm...", "Đang lau ống kính...", "Đang sạc pin cho máy...", "Sắp xong rồi bro!"];

/** Intro mở tiệm: gõ tên tiệm, thanh tải 12 ô, loé flash rồi vào trang. Chạm / Enter để bỏ qua. */
export default function SplashScreen({ onDone }) {
  const [typed, setTyped] = useState(0);
  const [filled, setFilled] = useState(0);
  const [flash, setFlash] = useState(false);
  const doneRef = useRef(false);
  const cbRef = useRef(onDone);
  useEffect(() => { cbRef.current = onDone; }, [onDone]);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    cbRef.current?.();
  }, []);

  useEffect(() => {
    const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const t = setTimeout(finish, 500);
      return () => clearTimeout(t);
    }
    let k = 0;
    let bar;
    let end;
    const type = setInterval(() => setTyped((n) => Math.min(n + 1, TEXT.length)), 80);
    const start = setTimeout(() => {
      bar = setInterval(() => {
        k += 1;
        setFilled(k);
        if (k >= BLOCKS) {
          clearInterval(bar);
          setFlash(true);
          end = setTimeout(finish, 450);
        }
      }, 140);
    }, 700);
    return () => { clearInterval(type); clearTimeout(start); clearInterval(bar); clearTimeout(end); };
  }, [finish]);

  const ready = filled >= BLOCKS;
  const status = ready ? "Tiệm đã mở cửa!" : `${MSG[Math.min(3, Math.floor(filled / 4))]} ${Math.round((filled / BLOCKS) * 100)}%`;

  return (
    <div
      className="pxi" role="button" tabIndex={0} aria-label="Bỏ qua intro"
      onClick={finish}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " " || e.key === "Escape") { e.preventDefault(); finish(); } }}
    >
      <svg className="pxi-tet l" viewBox="0 0 42 32" aria-hidden="true"><path fill="#8a5a36" d="M0 3h2v2h-2zM1 4h2v2h-2zM2 4h2v2h-2zM3 4h2v2h-2zM4 5h2v2h-2zM5 6h2v2h-2zM6 6h2v2h-2zM7 6h2v2h-2zM8 7h2v2h-2zM9 8h2v2h-2zM10 8h2v2h-2zM10 8h2v2h-2zM11 8h2v2h-2zM12 9h2v2h-2zM13 9h2v2h-2zM14 9h2v2h-2zM15 10h2v2h-2zM16 10h2v2h-2zM17 10h2v2h-2zM18 11h2v2h-2zM19 11h2v2h-2zM19 11h2v2h-2zM20 12h2v2h-2zM21 13h2v2h-2zM22 14h2v2h-2zM23 15h2v2h-2zM24 16h2v2h-2zM25 17h2v2h-2zM26 18h2v2h-2zM27 19h2v2h-2zM27 19h2v2h-2zM28 19h2v2h-2zM29 20h2v2h-2zM30 20h2v2h-2zM31 20h2v2h-2zM32 21h2v2h-2zM33 21h2v2h-2zM34 21h2v2h-2zM35 22h2v2h-2zM36 22h2v2h-2z" /><path fill="#8a5a36" d="M10 8h1v1h-1zM10 9h1v1h-1zM11 10h1v1h-1zM11 11h1v1h-1zM11 12h1v1h-1zM12 13h1v1h-1zM12 14h1v1h-1zM13 15h1v1h-1zM13 16h1v1h-1zM13 17h1v1h-1zM14 18h1v1h-1zM14 19h1v1h-1zM14 19h1v1h-1zM14 20h1v1h-1zM14 21h1v1h-1zM14 22h1v1h-1zM14 23h1v1h-1zM13 24h1v1h-1zM13 25h1v1h-1zM13 26h1v1h-1zM13 27h1v1h-1z" /><path fill="#8a5a36" d="M19 11h1v1h-1zM20 11h1v1h-1zM21 10h1v1h-1zM22 10h1v1h-1zM23 10h1v1h-1zM24 10h1v1h-1zM25 9h1v1h-1zM26 9h1v1h-1zM27 9h1v1h-1zM28 8h1v1h-1zM29 8h1v1h-1zM29 8h1v1h-1zM30 8h1v1h-1zM31 8h1v1h-1zM32 9h1v1h-1zM33 9h1v1h-1zM34 9h1v1h-1zM35 10h1v1h-1zM36 10h1v1h-1zM37 10h1v1h-1z" /><path fill="#ff8fb1" d="M7 2h2v2h2v2h-2v2h-2v-2h-2v-2h2z" /><rect x="7" y="4" width="2" height="2" fill="#8e1b1b" /><path fill="#ff8fb1" d="M17 13h2v2h2v2h-2v2h-2v-2h-2v-2h2z" /><rect x="17" y="15" width="2" height="2" fill="#8e1b1b" /><path fill="#ff8fb1" d="M29 4h2v2h2v2h-2v2h-2v-2h-2v-2h2z" /><rect x="29" y="6" width="2" height="2" fill="#8e1b1b" /><path fill="#ff8fb1" d="M37 20h2v2h2v2h-2v2h-2v-2h-2v-2h2z" /><rect x="37" y="22" width="2" height="2" fill="#8e1b1b" /><path fill="#ff8fb1" d="M12 25h2v2h2v2h-2v2h-2v-2h-2v-2h2z" /><rect x="12" y="27" width="2" height="2" fill="#8e1b1b" /><path fill="#ff8fb1" d="M27 19h2v2h2v2h-2v2h-2v-2h-2v-2h2z" /><rect x="27" y="21" width="2" height="2" fill="#8e1b1b" /><rect x="23" y="5" width="2" height="2" fill="#ff8fb1" /><rect x="38" y="13" width="2" height="2" fill="#ff8fb1" /><rect x="9" y="19" width="2" height="2" fill="#ff8fb1" /><rect x="33" y="28" width="2" height="2" fill="#ff8fb1" /><rect x="21" y="26" width="2" height="2" fill="#ff8fb1" /><rect x="13" y="6" width="2" height="1" fill="#5f8f3e" /><rect x="24" y="13" width="2" height="1" fill="#5f8f3e" /><rect x="32" y="18" width="2" height="1" fill="#5f8f3e" /><rect x="10" y="15" width="2" height="1" fill="#5f8f3e" /></svg>
      <svg className="pxi-tet r" viewBox="0 0 42 32" aria-hidden="true"><path fill="#8a5a36" d="M0 3h2v2h-2zM1 4h2v2h-2zM2 4h2v2h-2zM3 4h2v2h-2zM4 5h2v2h-2zM5 6h2v2h-2zM6 6h2v2h-2zM7 6h2v2h-2zM8 7h2v2h-2zM9 8h2v2h-2zM10 8h2v2h-2zM10 8h2v2h-2zM11 8h2v2h-2zM12 9h2v2h-2zM13 9h2v2h-2zM14 9h2v2h-2zM15 10h2v2h-2zM16 10h2v2h-2zM17 10h2v2h-2zM18 11h2v2h-2zM19 11h2v2h-2zM19 11h2v2h-2zM20 12h2v2h-2zM21 13h2v2h-2zM22 14h2v2h-2zM23 15h2v2h-2zM24 16h2v2h-2zM25 17h2v2h-2zM26 18h2v2h-2zM27 19h2v2h-2zM27 19h2v2h-2zM28 19h2v2h-2zM29 20h2v2h-2zM30 20h2v2h-2zM31 20h2v2h-2zM32 21h2v2h-2zM33 21h2v2h-2zM34 21h2v2h-2zM35 22h2v2h-2zM36 22h2v2h-2z" /><path fill="#8a5a36" d="M10 8h1v1h-1zM10 9h1v1h-1zM11 10h1v1h-1zM11 11h1v1h-1zM11 12h1v1h-1zM12 13h1v1h-1zM12 14h1v1h-1zM13 15h1v1h-1zM13 16h1v1h-1zM13 17h1v1h-1zM14 18h1v1h-1zM14 19h1v1h-1zM14 19h1v1h-1zM14 20h1v1h-1zM14 21h1v1h-1zM14 22h1v1h-1zM14 23h1v1h-1zM13 24h1v1h-1zM13 25h1v1h-1zM13 26h1v1h-1zM13 27h1v1h-1z" /><path fill="#8a5a36" d="M19 11h1v1h-1zM20 11h1v1h-1zM21 10h1v1h-1zM22 10h1v1h-1zM23 10h1v1h-1zM24 10h1v1h-1zM25 9h1v1h-1zM26 9h1v1h-1zM27 9h1v1h-1zM28 8h1v1h-1zM29 8h1v1h-1zM29 8h1v1h-1zM30 8h1v1h-1zM31 8h1v1h-1zM32 9h1v1h-1zM33 9h1v1h-1zM34 9h1v1h-1zM35 10h1v1h-1zM36 10h1v1h-1zM37 10h1v1h-1z" /><path fill="#ffd23f" d="M7 2h2v2h2v2h-2v2h-2v-2h-2v-2h2z" /><rect x="7" y="4" width="2" height="2" fill="#d9641e" /><path fill="#ffd23f" d="M17 13h2v2h2v2h-2v2h-2v-2h-2v-2h2z" /><rect x="17" y="15" width="2" height="2" fill="#d9641e" /><path fill="#ffd23f" d="M29 4h2v2h2v2h-2v2h-2v-2h-2v-2h2z" /><rect x="29" y="6" width="2" height="2" fill="#d9641e" /><path fill="#ffd23f" d="M37 20h2v2h2v2h-2v2h-2v-2h-2v-2h2z" /><rect x="37" y="22" width="2" height="2" fill="#d9641e" /><path fill="#ffd23f" d="M12 25h2v2h2v2h-2v2h-2v-2h-2v-2h2z" /><rect x="12" y="27" width="2" height="2" fill="#d9641e" /><path fill="#ffd23f" d="M27 19h2v2h2v2h-2v2h-2v-2h-2v-2h2z" /><rect x="27" y="21" width="2" height="2" fill="#d9641e" /><rect x="23" y="5" width="2" height="2" fill="#ffd23f" /><rect x="38" y="13" width="2" height="2" fill="#ffd23f" /><rect x="9" y="19" width="2" height="2" fill="#ffd23f" /><rect x="33" y="28" width="2" height="2" fill="#ffd23f" /><rect x="21" y="26" width="2" height="2" fill="#ffd23f" /><rect x="13" y="6" width="2" height="1" fill="#5f8f3e" /><rect x="24" y="13" width="2" height="1" fill="#5f8f3e" /><rect x="32" y="18" width="2" height="1" fill="#5f8f3e" /><rect x="10" y="15" width="2" height="1" fill="#5f8f3e" /></svg>
      {PETALS.map((p, i) => <i key={i} className={p.cls} style={p.style} aria-hidden="true" />)}
      <svg className="pxi-cam" viewBox="0 0 40 30" role="img" aria-label="Máy ảnh pixel">
        <rect x="4" y="27" width="32" height="1" fill="#24140f" />
        <rect x="3" y="10" width="34" height="16" fill="#24140f" />
        <rect x="15" y="5" width="10" height="6" fill="#24140f" />
        <rect x="5" y="7" width="5" height="3" fill="#24140f" />
        <rect x="13" y="10" width="14" height="14" fill="#24140f" />
        <rect x="14" y="11" width="12" height="12" fill="#8e1b1b" />
        <rect x="17" y="14" width="6" height="6" fill="#ecdcb0" />
        <rect x="19" y="16" width="2" height="2" fill="#24140f" />
        <rect x="31" y="12" width="3" height="2" fill="#f3e2b3" />
      </svg>
      <div className="pxi-logo">
        <span className="pxi-br l" />
        <div className="pxi-tw">
          <h1 className={typed < TEXT.length ? "t" : ""} aria-label={TEXT}>{TEXT.slice(0, typed)}</h1>
          <i className={"pxi-rec" + (typed >= TEXT.length ? " on" : "")} />
        </div>
        <span className="pxi-br r" />
      </div>
      <p className="pxi-sub">Cho thuê máy ảnh khu vực Núi Thành, Tam Kỳ</p>
      <div className="pxi-load" aria-hidden="true">
        {Array.from({ length: BLOCKS }, (_, i) => <i key={i} className={i < filled ? "f" : ""} />)}
      </div>
      <div className="pxi-st" role="status">{status}</div>
      <p className="pxi-skip">Chạm để bỏ qua</p>
      {flash && <div className="pxi-flash" />}
    </div>
  );
}
