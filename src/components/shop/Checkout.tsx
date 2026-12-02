"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { bySlug, imageFor, naira } from "@/content/products";
import { site } from "@/content/site";
import { useShop, bagSubtotal, lineTotal, placeOrder, orderText, setQty, removeLine, type Order } from "@/lib/shop";
import { Qty } from "./Chrome";
import { Check } from "./icons";

/** Set NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY to take card / transfer payments with Paystack. */
const PAYSTACK_KEY = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY ?? "";

const DELIVERY = [
  {
    id: "pickup",
    label: "Pick up at Eleventh HQ",
    note: `${site.address}, ${site.area}`,
    price: "Free",
  },
  {
    id: "abuja",
    label: "Delivery within Abuja",
    note: "We’ll confirm the fee for your area before it ships",
    price: "Fee confirmed",
  },
  {
    id: "nigeria",
    label: "Delivery outside Abuja",
    note: "We’ll confirm availability and the fee with you",
    price: "Fee confirmed",
  },
] as const;
type DeliveryId = (typeof DELIVERY)[number]["id"];

type PaystackPop = new () => {
  newTransaction(o: {
    key: string;
    email: string;
    amount: number;
    currency: string;
    reference: string;
    metadata?: Record<string, unknown>;
    onSuccess: (t: { reference: string }) => void;
    onCancel: () => void;
    onError?: (e: { message: string }) => void;
  }): void;
};

const newReference = () => `ELV${Date.now()}${Math.floor(Math.random() * 1000)}`;

function loadPaystack(): Promise<PaystackPop> {
  const w = window as unknown as { PaystackPop?: PaystackPop };
  if (w.PaystackPop) return Promise.resolve(w.PaystackPop);
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://js.paystack.co/v2/inline.js";
    s.async = true;
    s.onload = () => (w.PaystackPop ? resolve(w.PaystackPop) : reject(new Error("Paystack did not load")));
    s.onerror = () => reject(new Error("Paystack did not load"));
    document.head.appendChild(s);
  });
}

export function Checkout() {
  const shop = useShop();
  const [delivery, setDelivery] = useState<DeliveryId>("pickup");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<Order | null>(null);

  if (done) return <Confirmation order={done} />;

  const subtotal = bagSubtotal(shop.bag);
  const option = DELIVERY.find((d) => d.id === delivery)!;
  const needsAddress = delivery !== "pickup";

  if (shop.bag.length === 0) {
    return (
      <div className="empty">
        <h1 className="h2">Checkout</h1>
        <p className="h3">Your bag is empty.</p>
        <p className="dim">Add a piece or two, then come back to check out.</p>
        <Link href="/shop" className="cta">
          <span>Shop the drop</span>
        </Link>
      </div>
    );
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const customer = {
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      address: needsAddress ? get("address") : undefined,
      city: needsAddress ? get("city") : undefined,
      note: get("note") || undefined,
    };
    const base = {
      lines: shop.bag,
      subtotal,
      delivery: `${option.label}${needsAddress ? " (fee to confirm)" : ""}`,
      customer,
    };

    if (!PAYSTACK_KEY) {
      setDone(placeOrder({ ...base, paid: false }));
      window.scrollTo({ top: 0 });
      return;
    }

    setBusy(true);
    try {
      const Pop = await loadPaystack();
      const reference = newReference();
      new Pop().newTransaction({
        key: PAYSTACK_KEY,
        email: customer.email,
        amount: subtotal * 100,
        currency: "NGN",
        reference,
        metadata: {
          name: customer.name,
          phone: customer.phone,
          delivery: base.delivery,
          items: shop.bag.map((l) => `${l.qty} x ${bySlug(l.slug)?.name} (${l.colour}, ${l.size})`).join("; "),
        },
        onSuccess: (t) => {
          setDone(placeOrder({ ...base, paid: true, reference: t.reference }));
          setBusy(false);
          window.scrollTo({ top: 0 });
        },
        onCancel: () => setBusy(false),
        onError: (err) => {
          setError(err.message || "Payment could not start. Please try again.");
          setBusy(false);
        },
      });
    } catch {
      setError("We couldn’t reach the payment provider. Check your connection and try again.");
      setBusy(false);
    }
  };

  return (
    <>
      <header className="page__head page__head--tight">
        <p className="mono">Checkout</p>
        <h1 className="h2">Lock it in.</h1>
      </header>
      <form className="checkout" onSubmit={submit}>
        <div className="checkout__form">
          <section className="fset">
            <h2 className="mono">01 · Contact</h2>
            <div className="fields">
              <label className="field field--full">
                <span className="mono">Full name</span>
                <input name="name" required autoComplete="name" />
              </label>
              <label className="field">
                <span className="mono">Email</span>
                <input name="email" type="email" required autoComplete="email" />
              </label>
              <label className="field">
                <span className="mono">Phone / WhatsApp</span>
                <input name="phone" type="tel" required autoComplete="tel" pattern="[0-9+ ]{7,}" placeholder="080..." />
              </label>
            </div>
          </section>

          <section className="fset">
            <h2 className="mono">02 · Delivery</h2>
            <div className="radios" role="radiogroup" aria-label="Delivery method">
              {DELIVERY.map((d) => (
                <label key={d.id} className={`radio ${delivery === d.id ? "is-on" : ""}`}>
                  <input type="radio" name="delivery" value={d.id} checked={delivery === d.id} onChange={() => setDelivery(d.id)} />
                  <span className="radio__dot" />
                  <span className="radio__body">
                    <span>{d.label}</span>
                    <span className="mono dim">{d.note}</span>
                  </span>
                  <span className="mono">{d.price}</span>
                </label>
              ))}
            </div>
            {needsAddress && (
              <div className="fields">
                <label className="field field--full">
                  <span className="mono">Street address</span>
                  <input name="address" required autoComplete="street-address" />
                </label>
                <label className="field field--full">
                  <span className="mono">City / area</span>
                  <input name="city" required autoComplete="address-level2" defaultValue={delivery === "abuja" ? "Abuja" : ""} />
                </label>
              </div>
            )}
            <label className="field field--full">
              <span className="mono">Order note (optional)</span>
              <textarea name="note" rows={3} placeholder="Anything we should know?" />
            </label>
          </section>

          <section className="fset">
            <h2 className="mono">03 · Payment</h2>
            <p className="dim">
              {PAYSTACK_KEY
                ? `Pay ${naira(subtotal)} securely by card, bank transfer or USSD with Paystack.${needsAddress ? " We’ll send the delivery fee separately once it’s confirmed." : ""}`
                : "Place your order and we’ll reach out on WhatsApp or Instagram to confirm and take payment by transfer."}
            </p>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="cta cta--full" disabled={busy}>
              <span>{busy ? "Opening payment…" : PAYSTACK_KEY ? `Pay ${naira(subtotal)}` : "Place order"}</span>
              <span>{naira(subtotal)}</span>
            </button>
          </section>
        </div>

        <aside className="checkout__summary" aria-label="Order summary">
          <h2 className="mono">Order summary</h2>
          <ul className="lines">
            {shop.bag.map((l) => {
              const p = bySlug(l.slug);
              if (!p) return null;
              return (
                <li key={l.id} className="line">
                  <span className="line__img">
                    <Image src={imageFor(p, l.colour)} alt={p.name} fill sizes="80px" />
                  </span>
                  <div className="line__body">
                    <div className="line__top">
                      <span className="line__name">{p.name}</span>
                      <span className="mono">{naira(lineTotal(l))}</span>
                    </div>
                    <p className="mono dim">
                      {l.colour} · {l.size}
                    </p>
                    <div className="line__actions">
                      <Qty value={l.qty} onChange={(q) => setQty(l.id, q)} label={p.name} />
                      <button type="button" className="mono tlink" onClick={() => removeLine(l.id)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="sum sum--line">
            <span>Subtotal</span>
            <span>{naira(subtotal)}</span>
          </div>
          <div className="sum sum--line">
            <span>Delivery</span>
            <span className="mono">{option.price}</span>
          </div>
          <div className="sum sum--total">
            <span>Total</span>
            <span>
              {naira(subtotal)}
              {needsAddress && <small className="mono dim"> + delivery</small>}
            </span>
          </div>
        </aside>
      </form>
    </>
  );
}

function Confirmation({ order }: { order: Order }) {
  const [copied, setCopied] = useState(false);
  const text = orderText(order);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="confirm">
      <span className="confirm__tick">
        <Check />
      </span>
      <p className="mono dim">Order {order.id}</p>
      <h1 className="h2">
        {order.paid ? "Paid. " : ""}You’re in the <span className="script">club.</span>
      </h1>
      <p className="body-lg narrow">
        {order.paid
          ? `Thanks, ${order.customer.name.split(" ")[0]}. Your payment went through. We’ll message you on ${order.customer.phone} when your order is ready.`
          : `Thanks, ${order.customer.name.split(" ")[0]}. Send us your order on Instagram so we can confirm it and take payment. Copy it below and paste it into the DM.`}
      </p>
      <pre className="confirm__text mono">{text}</pre>
      <div className="contact__ctas">
        <button type="button" className="cta" onClick={copy}>
          <span>{copied ? "Copied" : "Copy order"}</span>
          {copied && <Check />}
        </button>
        <a className="cta cta--ghost" href={site.dm} target="_blank" rel="noreferrer" onClick={copy}>
          <span>Send on Instagram</span>
        </a>
        <Link className="cta cta--ghost" href="/shop">
          <span>Keep shopping</span>
        </Link>
      </div>
    </div>
  );
}
