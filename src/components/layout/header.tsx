"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Dialog } from "radix-ui";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { Wordmark } from "@/components/brand/wordmark";
import { LineSprig } from "@/components/brand/ornaments";
import { WhatsAppIcon, InstagramIcon, YouTubeIcon } from "@/components/icons";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/catalog";

export const nav = [
  { href: "/shop", label: "The collection" },
  { href: "/shop?style=Frock", label: "Frocks" },
  { href: "/shop?occasion=Festive+%26+party", label: "Festive" },
  { href: "/about", label: "Our story" },
  { href: "/contact", label: "Visit us" },
];

const hello = whatsappLink("Hi Ramanalayas! I'd like to know more about your collection.");
const easeDrawer = [0.32, 0.72, 0, 1] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On the homepage the header sits on the wine hero until the visitor scrolls.
  const dark = pathname === "/" && !scrolled;
  const isActive = (href: string) => (href === "/shop" ? pathname === "/shop" : pathname === href.split("?")[0] && !href.includes("?"));
  const linkTone = dark ? "text-ivory/85 hover:text-ivory" : "text-ink hover:text-wine";

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow,color] duration-300 ${
        dark ? "bg-wine-deep" : scrolled ? "bg-ivory/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : "bg-ivory"
      }`}
    >
      <div className="container-page grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-3 md:h-[4.75rem]">
        {/* Left: menu (mobile) / first links (desktop) */}
        <div className="flex items-center">
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger
              className={`-ml-2 flex h-11 items-center gap-2 rounded-full px-2 text-[0.9rem] lg:hidden ${dark ? "text-ivory" : "text-ink"}`}
              aria-label="Open menu"
            >
              <span aria-hidden className="flex w-5 flex-col gap-[5px]">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-3/4 bg-current" />
              </span>
              Menu
            </Dialog.Trigger>
            <AnimatePresence mode="wait">
              {open ? (
                <Dialog.Portal forceMount>
                  <Dialog.Overlay asChild forceMount>
                    <motion.div
                      className="fixed inset-0 z-50 bg-wine-deep/40 data-[state=closed]:pointer-events-none"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    />
                  </Dialog.Overlay>
                  <Dialog.Content asChild forceMount>
                    <motion.div
                      className="fixed inset-0 z-50 flex flex-col overflow-hidden overscroll-contain bg-wine-deep text-ivory data-[state=closed]:pointer-events-none"
                      initial={{ y: "-100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "-100%" }}
                      transition={{ duration: 0.5, ease: easeDrawer }}
                    >
                      <Dialog.Title className="sr-only">Menu</Dialog.Title>
                      <Dialog.Description className="sr-only">Site navigation and contact links</Dialog.Description>
                      <LineSprig className="pointer-events-none absolute -right-10 bottom-24 h-[55%] text-champagne/25" />
                      <div className="container-page flex h-16 items-center justify-between">
                        <Wordmark size="sm" tone="light" />
                        <Dialog.Close className="-mr-2 grid size-11 place-items-center rounded-full" aria-label="Close menu">
                          <X className="size-5" strokeWidth={1.4} />
                        </Dialog.Close>
                      </div>
                      <nav className="container-page relative mt-10 flex flex-col" aria-label="Main">
                        {nav.map((item, i) => (
                          <motion.div
                            key={item.href}
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: 0.18 + i * 0.05 }}
                          >
                            <Link
                              href={item.href}
                              onClick={() => setOpen(false)}
                              className="block border-b border-ivory/12 py-4 font-display text-[2.3rem] leading-none text-ivory"
                            >
                              {item.label}
                            </Link>
                          </motion.div>
                        ))}
                      </nav>
                      <div className="safe-bottom container-page mt-auto space-y-4 pb-4 pt-8">
                        <a href={hello} target="_blank" rel="noopener noreferrer" className="btn w-full bg-ivory text-wine">
                          <WhatsAppIcon className="size-5" /> Chat on WhatsApp
                        </a>
                        <div className="flex justify-center gap-2 text-ivory/70">
                          <a href={site.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center" aria-label="Ramanalayas on Instagram">
                            <InstagramIcon className="size-5" />
                          </a>
                          <a href={site.contact.youtubeUrl} target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center" aria-label="Ramanalayas on YouTube">
                            <YouTubeIcon className="size-5" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  </Dialog.Content>
                </Dialog.Portal>
              ) : null}
            </AnimatePresence>
          </Dialog.Root>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Shop">
            {nav.slice(0, 3).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`link-underline py-1 text-[0.92rem] transition-colors ${linkTone} ${isActive(item.href) ? "[background-size:100%_1px]" : ""}`}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <Link href="/" aria-label="Ramanalayas home" className="justify-self-center">
          <Wordmark size="md" tone={dark ? "light" : "dark"} />
        </Link>

        <nav className="flex items-center justify-end gap-8" aria-label="About and contact">
          {nav.slice(3).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`link-underline hidden py-1 text-[0.92rem] transition-colors lg:inline ${linkTone} ${isActive(item.href) ? "[background-size:100%_1px]" : ""}`}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={hello}
            target="_blank"
            rel="noopener noreferrer"
            className={`-mr-2 grid size-11 place-items-center rounded-full transition-colors md:mr-0 ${dark ? "text-ivory hover:bg-ivory/10" : "text-wine hover:bg-petal"}`}
            aria-label="Chat with Ramanalayas on WhatsApp"
          >
            <WhatsAppIcon className="size-[1.3rem]" />
          </a>
        </nav>
      </div>
    </header>
  );
}
