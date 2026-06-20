import React from "react";
import { BarChart3, Boxes, PackageCheck, ShoppingBag } from "lucide-react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Footer from "../components/Footer";

const features = [
  { icon: Boxes, title: "Smart inventory", description: "Track stock, low levels, and expiry risks with timely alerts that prevent avoidable waste.", accent: "bg-pine-50 text-pine-700" },
  { icon: PackageCheck, title: "Batch traceability", description: "Follow every product from raw ingredient to finished batch with clear production records.", accent: "bg-amber-50 text-amber-700" },
  { icon: BarChart3, title: "AI forecasting", description: "Turn sales history, seasons, and festival trends into practical production recommendations.", accent: "bg-violet-50 text-violet-700" },
  { icon: ShoppingBag, title: "Direct sales", description: "Reach modern customers through a digital storefront built around local stories.", accent: "bg-rose-50 text-rose-700" },
];

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-cream">
      <Navbar />
      <main>
        <Hero />
        <section className="page-container py-20 sm:py-28">
          <div className="max-w-2xl">
            <p className="eyebrow">ONE CONNECTED PLATFORM</p>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.04em] text-pine-950 sm:text-5xl">Better decisions, from the factory floor to the customer.</h2>
            <p className="mt-5 text-base leading-8 text-slate-500">Purpose-built tools give the HimShakti team a clear view of operations while preserving the authenticity behind every product.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{features.map((feature) => <Card key={feature.title} {...feature} />)}</div>
        </section>
        <section className="bg-pine-50">
          <div className="page-container grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-24">
            <div className="overflow-hidden rounded-[2.5rem] shadow-soft"><img src="/assets/himshakti-hero.png" alt="Himalayan ingredients" className="aspect-[4/3] w-full object-cover" /></div>
            <div><p className="eyebrow">ROOTED IN UTTARAKHAND</p><h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.04em] text-pine-950">Local ingredients deserve a larger market.</h2><p className="mt-6 text-base leading-8 text-slate-600">From buransh and apricot to millet and Himalayan red rice, HimShakti connects traditional produce with modern quality and commerce.</p></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
