"use client";

import { useId, useState } from "react";
import { motion } from "motion/react";
import { products, whatsappLink } from "@/lib/catalog";
import { WhatsAppIcon } from "@/components/icons";

/**
 * Builds a WhatsApp message from the form and opens wa.me in a new tab.
 * Nothing is sent to any server; the customer reviews and sends the message in WhatsApp.
 */
export function EnquiryForm() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [piece, setPiece] = useState("");
  const [size, setSize] = useState("");
  const [message, setMessage] = useState("");
  const id = useId();

  const text = [
    "Hi Ramanalayas!",
    name && `I'm ${name.trim()}${city ? ` from ${city.trim()}` : ""}.`,
    piece && `I'm interested in ${piece}.`,
    size && `My size is ${size}.`,
    message.trim(),
    !piece && !message.trim() ? "I'd like to know more about your collection." : "Could you please confirm the price, sizes and availability?",
  ]
    .filter(Boolean)
    .join(" ");

  const field = "mt-1.5 w-full border-b border-line bg-ivory px-0 py-3 text-[0.98rem] text-ink placeholder:text-ink-soft/70 focus:border-wine focus:outline-none";

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="text-sm font-medium text-ink">
          <label htmlFor={`${id}-name`}>
            Your name <span className="font-normal text-ink-soft">(optional)</span>
          </label>
          <input id={`${id}-name`} className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" maxLength={60} />
        </div>
        <div className="text-sm font-medium text-ink">
          <label htmlFor={`${id}-city`}>
            City <span className="font-normal text-ink-soft">(optional)</span>
          </label>
          <input id={`${id}-city`} className={field} value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" maxLength={60} />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-[1.6fr_1fr]">
        <div className="text-sm font-medium text-ink">
          <label htmlFor={`${id}-piece`}>A piece you liked</label>
          <select id={`${id}-piece`} className={field} value={piece} onChange={(e) => setPiece(e.target.value)}>
            <option value="">Not sure yet</option>
            {products.map((p) => (
              <option key={p.id} value={`${p.name} (${p.id.toUpperCase()})`}>{p.name}</option>
            ))}
          </select>
        </div>
        <div className="text-sm font-medium text-ink">
          <label htmlFor={`${id}-size`}>Size</label>
          <select id={`${id}-size`} className={field} value={size} onChange={(e) => setSize(e.target.value)}>
            <option value="">Not sure</option>
            {["S", "M", "L", "XL", "XXL", "3XL", "4XL"].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="text-sm font-medium text-ink">
        <label htmlFor={`${id}-msg`}>Message</label>
        <textarea
          id={`${id}-msg`}
          className={`${field} min-h-28 resize-y`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Colours you like, an occasion, or a question about fit"
          maxLength={600}
        />
      </div>
      <div className="rounded-xl bg-petal/60 p-4 text-[0.88rem] leading-relaxed text-ink">
        <p className="text-xs font-semibold text-rose-ink">Your WhatsApp message</p>
        <p className="mt-1">{text}</p>
      </div>
      <motion.button whileTap={{ scale: 0.97 }} type="submit" className="btn btn-primary w-full sm:w-auto sm:justify-self-start">
        <WhatsAppIcon className="size-5" /> Open in WhatsApp
      </motion.button>
      <p className="text-xs text-ink-soft">Opens WhatsApp with this message ready to send. Nothing is stored on this website.</p>
    </form>
  );
}
