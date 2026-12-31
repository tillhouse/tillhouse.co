"use client";

import { ReactNode, Suspense, useEffect, useRef, useState, type Ref } from "react";
import { useSearchParams } from "next/navigation";
import { useTrackOnView, useVerdancy } from "@verdancy/sdk/react";
import { Button } from "@/components/Button";
import { packages } from "@/data/build";

// Keys are the values accepted in ?interest= links. Labels go in the email subject.
const interests = {
  advise: "Advice or coaching",
  build: "Something built",
  lead: "Product leadership",
  other: "Something else",
};
type Interest = keyof typeof interests;

const isInterest = (value: string | null): value is Interest =>
  value !== null && Object.hasOwn(interests, value);

const emptyFields = { name: "", email: "", company: "", message: "" };
type Field = keyof typeof emptyFields;
type Errors = Partial<Record<"interest" | Field, string>>;

function findErrors(interest: Interest | "", fields: typeof emptyFields): Errors {
  const errors: Errors = {};
  const email = fields.email.trim();
  if (!interest) errors.interest = 'Choose one, even if it\'s "Something else".';
  if (!fields.name.trim()) errors.name = "Enter your name.";
  if (!email) errors.email = "Enter your email so I can reply.";
  else if (!/^\S+@\S+\.\S+$/.test(email))
    errors.email = "That email doesn't look right. Check for a typo.";
  if (fields.message.trim().length < 20)
    errors.message = "Add a little more, at least 20 characters.";
  return errors;
}

/**
 * Reads ?interest= and ?package= from the address. It's a separate component
 * because useSearchParams needs a Suspense boundary, and this way the form
 * itself still renders on the server.
 */
function FromAddress({ onChange }: { onChange: (interest: Interest | "", message: string) => void }) {
  const params = useSearchParams();
  const interest = params.get("interest");
  const packageId = params.get("package");
  useEffect(() => {
    const pkg = interest === "build" && packages.find((p) => p.id === packageId);
    onChange(
      isInterest(interest) ? interest : "",
      pkg ? `I'd like to ask about a ${pkg.name}. ` : ""
    );
  }, [interest, packageId, onChange]);
  return null;
}

function ErrorText({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mb-1 text-red-700 font-medium">
      {children}
    </p>
  );
}

const inputStyle =
  "w-full px-4 py-2.5 bg-white border border-gray-500 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent";

export function ContactForm() {
  const { close, track, widget } = useVerdancy();
  const formRef = useTrackOnView<HTMLFormElement>("contact_form_viewed");
  const sentRef = useRef<HTMLDivElement>(null);

  // Question cards cover the form on phones, so put them away once it's in
  // view. Waiting questions stay available from the leaf.
  useEffect(() => {
    const form = formRef.current;
    if (!form || !widget) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // Leave the card up if they've started an answer. Focus can't tell us:
        // the widget focuses its own text box when a question opens.
        const inputs = widget.shadowRoot?.querySelectorAll<
          HTMLInputElement | HTMLTextAreaElement
        >("textarea, input");
        const answering = Array.from(inputs ?? []).some((input) =>
          input instanceof HTMLInputElement ? input.checked : input.value.trim()
        );
        if (answering) return;
        close();
        // Closing the intro opens the next question; this stops that.
        close();
      },
      { threshold: 0.5 }
    );
    observer.observe(form);
    return () => observer.disconnect();
  }, [close, formRef, widget]);

  const [interest, setInterest] = useState<Interest | "">("");
  const [fields, setFields] = useState(emptyFields);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed" | "sent">("idle");
  const [sentTo, setSentTo] = useState("");

  // What the last link filled in, so the next one never replaces the visitor's own words.
  const prefilled = useRef("");
  const fillFromAddress = useRef((nextInterest: Interest | "", message: string) => {
    setInterest(nextInterest);
    const previous = prefilled.current;
    prefilled.current = message;
    setFields((f) =>
      f.message.trim() === "" || f.message === previous ? { ...f, message } : f
    );
  }).current;

  useEffect(() => {
    if (status !== "sent") return;
    // Focusing alone can leave the heading behind the sticky header, because
    // the confirmation is much shorter than the form it replaces.
    sentRef.current?.focus({ preventScroll: true });
    sentRef.current?.scrollIntoView({ block: "nearest" });
  }, [status]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;

    const found = findErrors(interest, fields);
    setErrors(found);
    setStatus("idle");
    const first = (["interest", "name", "email", "message"] as const).find((k) => found[k]);
    if (first || !interest) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    const label = interests[interest];
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          ...fields,
          interest: label,
          subject: `${label}: new message from ${fields.name} via tillhouse.co`,
        }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
    } catch {
      setStatus("failed");
      return;
    }
    setSentTo(fields.email.trim());
    setStatus("sent");
    track("contact_submitted");
  };

  if (status === "sent") {
    return (
      <div ref={sentRef} tabIndex={-1} className="scroll-mt-24 border-l-4 border-green-700 pl-5 outline-none">
        <h2 className="text-2xl font-bold text-gray-900">Message sent</h2>
        <p className="mt-2 text-gray-700">
          Thanks. It&apos;s in my inbox, and I&apos;ll reply to{" "}
          <span className="font-medium break-all">{sentTo}</span> within two working days.
        </p>
        <Button href="/work" variant="outline" className="mt-6">
          See my work
        </Button>
      </div>
    );
  }

  const field = (
    name: Field,
    label: ReactNode,
    input: { type?: string; autoComplete?: string; multiline?: boolean }
  ) => {
    const props = {
      id: name,
      name,
      value: fields[name],
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { value } = e.target;
        setFields((f) => ({ ...f, [name]: value }));
      },
      autoComplete: input.autoComplete,
      "aria-required": name !== "company",
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? `${name}-error` : undefined,
      className: inputStyle,
    };
    return (
      <div>
        <label htmlFor={name} className="block mb-1 font-medium text-gray-900">
          {label}
        </label>
        <ErrorText id={`${name}-error`}>{errors[name]}</ErrorText>
        {input.multiline ? <textarea rows={5} {...props} /> : <input type={input.type} {...props} />}
      </div>
    );
  };

  return (
    <form
      // Same React 18 ref cast as AskOnView.
      ref={formRef as Ref<HTMLFormElement>}
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6"
    >
      <Suspense fallback={null}>
        <FromAddress onChange={fillFromAddress} />
      </Suspense>

      {status === "failed" && (
        <div role="alert" className="border-l-4 border-red-700 pl-4 text-gray-900">
          <p className="font-semibold">Your message didn&apos;t send.</p>
          <p>
            What you wrote is still here. Try again, or email{" "}
            <a href="mailto:jeremy@tillhouse.co" className="text-accent underline">
              jeremy@tillhouse.co
            </a>
            .
          </p>
        </div>
      )}

      <fieldset aria-describedby={errors.interest ? "interest-error" : undefined}>
        <legend className="mb-2 font-medium text-gray-900">What are you looking for?</legend>
        <ErrorText id="interest-error">{errors.interest}</ErrorText>
        <div className="space-y-1">
          {(Object.keys(interests) as Interest[]).map((key) => (
            <label key={key} className="flex items-center gap-3 py-1.5 text-gray-900 cursor-pointer">
              <input
                type="radio"
                name="interest"
                value={key}
                checked={interest === key}
                onChange={() => setInterest(key)}
                aria-describedby={errors.interest ? "interest-error" : undefined}
                className="w-5 h-5 accent-accent flex-shrink-0"
              />
              {interests[key]}
            </label>
          ))}
        </div>
      </fieldset>

      {field("name", "Your name", { type: "text", autoComplete: "name" })}
      {field("email", "Email", { type: "email", autoComplete: "email" })}
      {field(
        "company",
        <>
          Company <span className="font-normal text-gray-600">(optional)</span>
        </>,
        { type: "text", autoComplete: "organization" }
      )}
      {field("message", "What's going on?", { multiline: true })}

      <Button type="submit" disabled={status === "sending"} className="w-full sm:w-auto">
        {status === "sending" ? "Sending..." : "Send message"}
      </Button>
    </form>
  );
}
