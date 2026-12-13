"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ClipboardList,
  Clock3,
  Download,
  HeartPulse,
  Pill,
  Stethoscope,
  UserRound,
  ArrowUpRight,
} from "lucide-react";
import { VisitTimeline } from "@/components/dashboard/VisitTimeline";

const steps = [
  [
    "Book a visit",
    "Choose a doctor and a time. Review the request before sending it.",
  ],
  [
    "Confirm in the queue",
    "See the same request as the doctor and confirm the appointment.",
  ],
  [
    "View a past visit",
    "Open a separate completed visit and download its sample prescription.",
  ],
] as const;

const tools = [
  {
    name: "Find a doctor",
    href: "/doctors",
    icon: Stethoscope,
    detail: "Browse by name or specialty.",
  },
  {
    name: "Medicine directory",
    href: "/medicines",
    icon: Pill,
    detail: "Search medicines by category.",
  },
  {
    name: "Symptom checker",
    href: "/patient/symptoms",
    icon: HeartPulse,
    detail: "Explore rule-based matches for information only.",
  },
];

export default function Home() {
  const [doctor, setDoctor] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [past, setPast] = useState(false);
  const person = doctor ? "Arif Khan" : "Dr. Sara Rahman";
  const muted = "text-slate-600 dark:text-slate-300";
  const panel =
    "rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900";
  const primary =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-sky-700 px-5 py-3 font-semibold text-white transition hover:bg-sky-800";
  return (
    <div className="mv-home">
      <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 py-12 sm:px-6 md:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div>
          <p className="mb-5 flex items-center gap-2 text-sm font-semibold text-sky-800 dark:text-sky-300">
            <HeartPulse size={20} /> MediVantage for patients and doctors
          </p>
          <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.045em] sm:text-[56px]">
            One appointment,
            <br />
            from booking to{" "}
            <span className="text-sky-700 dark:text-sky-400">follow-up.</span>
          </h1>
          <p className={"mt-5 max-w-md text-lg leading-8 " + muted}>
            Book a consultation, follow its status and find your prescription
            after the visit. Try both sides with a demo account.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/login?demo=patient" className={primary}>
              Try patient demo <ArrowRight size={18} />
            </Link>
            <Link
              href="/login?demo=doctor"
              className={
                panel +
                " inline-flex items-center gap-2 px-4 py-3 font-semibold hover:border-sky-500"
              }
            >
              <ClipboardList size={18} /> View doctor queue
            </Link>
          </div>
          <p className={"mt-5 text-sm " + muted}>
            New here?{" "}
            <Link
              href="/register"
              className="font-semibold underline underline-offset-4"
            >
              Create an account
            </Link>
          </p>
        </div>
        <div
          id="preview"
          className={
            panel +
            " min-w-0 scroll-mt-24 p-4 shadow-xl shadow-sky-950/10 sm:p-7"
          }
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-700 dark:text-sky-300">
              Sample visit
            </span>
            <div className="flex rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              {["Patient", "Doctor"].map((name, i) => (
                <button
                  key={name}
                  aria-pressed={doctor === !!i}
                  onClick={() => setDoctor(!!i)}
                  className="min-h-11 rounded-md px-4 text-sm font-semibold aria-pressed:bg-white aria-pressed:text-sky-800 dark:aria-pressed:bg-sky-950 dark:aria-pressed:text-sky-200"
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
          <div aria-live="polite">
            <h2 className="mb-5 text-xl font-bold tracking-tight">
              {past
                ? "Past visit"
                : doctor
                  ? "Appointment Queue"
                  : "Next appointment"}
            </h2>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-sky-100 p-3 text-sky-800">
                {doctor ? <UserRound /> : <Stethoscope />}
              </span>
              <div>
                <p className="font-bold">{person}</p>
                <p className={"text-sm " + muted}>
                  General medicine ·{" "}
                  {past ? "Previous consultation" : "Follow-up"}
                </p>
              </div>
            </div>
            <div className="my-5 flex flex-wrap gap-4 rounded-lg bg-slate-50 p-4 text-sm font-semibold dark:bg-slate-800">
              <span className="flex items-center gap-2">
                <CalendarDays size={17} />
                {past ? "12 May" : "15 May"}
              </span>
              <span className="flex items-center gap-2">
                <Clock3 size={17} />
                10:00 AM · Dhaka
              </span>
            </div>
            <VisitTimeline
              status={past ? "completed" : confirmed ? "confirmed" : "pending"}
            />
            <div className="mt-3 flex min-h-12 items-center gap-2 text-sm">
              {past ? (
                <a className={primary} href="/sample-visit.pdf" download>
                  <Download size={16} /> Sample prescription
                </a>
              ) : confirmed ? (
                <>
                  <Check className="text-emerald-600" /> Appointment confirmed
                </>
              ) : doctor ? (
                <button className={primary} onClick={() => setConfirmed(true)}>
                  Confirm sample request
                </button>
              ) : (
                <button
                  className="min-h-11 font-semibold text-sky-700 dark:text-sky-300"
                  onClick={() => setDoctor(true)}
                >
                  Awaiting confirmation · See doctor view →
                </button>
              )}
            </div>
          </div>
          <div
            className={
              "mt-4 flex items-center justify-between border-t border-slate-200 pt-2 text-sm dark:border-slate-700 " +
              muted
            }
          >
            <button
              className="min-h-11 underline"
              onClick={() => setPast(!past)}
            >
              {past ? "Back to current visit" : "View completed visit"}
            </button>
            <button
              className="min-h-11"
              onClick={() => {
                setPast(false);
                setConfirmed(false);
                setDoctor(false);
              }}
            >
              Reset
            </button>
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <section className="border-y border-slate-200 py-10 dark:border-slate-800">
          <h2 className="text-2xl font-bold tracking-tight">
            Walk through a visit
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {steps.map(([title, detail], i) => (
              <a
                key={title}
                href={
                  i === 0
                    ? "/login?demo=patient&from=%2Fpatient%2Fbookings%3Fnew%3D1"
                    : "#preview"
                }
                onClick={() => {
                  setDoctor(i === 1);
                  setPast(i === 2);
                  setConfirmed(false);
                }}
                className="group flex gap-4"
              >
                <span className="text-lg font-bold text-sky-700 dark:text-sky-300">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-semibold group-hover:underline">
                    {title} <ArrowUpRight className="inline" size={16} />
                  </h3>
                  <p className={"mt-2 text-sm leading-6 " + muted}>{detail}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
        <section className="py-12">
          <h2 className="text-2xl font-bold">Explore MediVantage</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {tools.map(({ name, href, icon: Icon, detail }) => (
              <Link
                key={href}
                href={href}
                className={panel + " p-5 hover:border-sky-500"}
              >
                <Icon className="mb-4 text-sky-600" />
                <h3 className="font-bold">{name}</h3>
                <p className={"mt-1 text-sm " + muted}>{detail}</p>
              </Link>
            ))}
          </div>
        </section>
        <footer
          className={
            "flex flex-wrap justify-between gap-4 pb-10 text-sm " + muted
          }
        >
          <strong>MediVantage</strong>
          <span>
            Administrators review doctor profiles and manage the medicine
            directory.
          </span>
        </footer>
      </div>
    </div>
  );
}
