import { useState, useEffect, useRef } from "react";

export default function BookCallButton() {
  const [open, setOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const overlayRef = useRef(null);

  // Disable background scroll when modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "unset";
      };
    }
  }, [open]);

  const handleBackdropClick = (e) => {
    if (overlayRef.current && e.target === overlayRef.current) {
      closeOverlay();
    }
  };

  const closeOverlay = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      setOpen(false);
    }, 300);
  };

  // Prevent scroll/interaction outside iframe
  const handleOverlayWheel = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleOverlayTouchMove = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="relative overflow-hidden bg-gradient-to-tr from-red-400 via-red-600 to-black text-white font-bold px-12 py-5 rounded-xl shadow-lg transform transition-all duration-500 hover:scale-105 hover:shadow-2xl"
      >
        Book a Call
      </button>

{open && (
  <div
    ref={overlayRef}
    onClick={handleBackdropClick}
    onWheel={handleOverlayWheel}
    onTouchMove={handleOverlayTouchMove}
    className={`fixed inset-0 z-50 flex items-center justify-center bg-black/80 transition-all duration-300 ${
      isClosing ? "opacity-0 backdrop-blur-none" : "opacity-100 backdrop-blur-sm"
    }`}
    style={{ touchAction: "none" }}
  >
    <div
      className={`bg-white rounded-xl w-full max-w-3xl xs:max-w-[90%] relative transition-transform duration-300 overflow-hidden ${
        isClosing ? "scale-95" : "scale-100"
      }`}
      style={{ height: "90vh", maxHeight: "700px" }}
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
    >
      <button
        onClick={closeOverlay}
        className="absolute top-2 right-2 text-black font-bold text-lg sm:text-xl"
      >
        ✕
      </button>
      <iframe
        src="https://calendar.google.com/calendar/u/0/appointments/schedules/YOUR_BOOKING_LINK"
        style={{ border: 0, height: "100%" }}
        width="100%"
        frameBorder="0"
        scrolling="no"
      />
    </div>
  </div>
)}

    </>
  );
}
