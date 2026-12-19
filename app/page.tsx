import Link from "next/link";
import { getProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { Hero, Collections, FeatureStrip, PopularPicks, FeaturedBuyBox, Newsletter } from "@/components/HomeSections";

export const dynamic = "force-dynamic";

// Section order follows the Emoll/Apario/Coutq demo homepages (Apario skin).
export default async function HomePage() {
  const products = await getProducts();
  const featured = products.find((p) => p.featured) ?? products[0];
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);

  return (
    <>
      <Hero />
      <Collections />
      <FeatureStrip />
      <PopularPicks products={products} />

      {/* About split (Emoll/Apario) */}
      <section id="about" className="mx-auto grid max-w-7xl items-stretch gap-6 px-4 sm:px-6 lg:grid-cols-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/placeholders/look.svg" alt="About our store" className="h-full min-h-[380px] w-full rounded-[28px] object-cover" />
        <div className="flex flex-col justify-center rounded-[28px] bg-peach p-10">
          <p className="uppercase tracking-[0.3em] text-tan">Our Story</p>
          <h2 className="mt-2 text-4xl font-bold uppercase text-cocoa">Made for Every Day, Styled for Every Moment</h2>
          <p className="mt-4 leading-relaxed text-cocoa/70">
            We started with one belief: beautiful clothing should be comfortable, honest in price,
            and easy to order from anywhere in Bangladesh. Every piece is checked by hand before dispatch.
          </p>
          <Link href="/shop" className="mt-6 w-fit rounded-full bg-cocoa px-8 py-3.5 font-semibold text-cream hover:bg-tan">Learn More</Link>
        </div>
      </section>

      {featured && <FeaturedBuyBox product={featured} />}

      {/* Promo banner (Apario/Emoll) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[28px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/placeholders/hero.svg" alt="Festive collection" className="h-[380px] w-full object-cover" />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-cocoa/60 via-transparent p-8 sm:p-12">
            <p className="uppercase tracking-[0.3em] text-cream/90">Wear the Moment</p>
            <h2 className="mt-2 text-4xl font-bold uppercase text-cream">Style That Speaks Before You Do</h2>
            <Link href="/shop" className="mt-5 w-fit rounded-full bg-cream px-8 py-3.5 font-semibold text-cocoa hover:bg-tan hover:text-white">Discover the Drop</Link>
          </div>
        </div>
      </section>

      {/* Best Sellers (Apario) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-bold uppercase text-tan sm:text-4xl">Best Sellers</h2>
          <Link href="/shop" className="font-medium text-cocoa underline">View All</Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
          {bestSellers.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {/* Shop The Look masonry (Emoll/Apario) */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-bold uppercase text-tan sm:text-4xl">Shop The Look</h2>
          <Link href="/shop" className="font-medium text-cocoa underline">View All</Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {[["New Arrivals", "row-span-2 aspect-[3/5]"], ["Casual Edit", "aspect-[4/3]"], ["Minimal Mood", "aspect-square"], ["Street Style", "aspect-square"], ["Signature Style", "col-span-2 aspect-[16/7]"]].map(([label, cls], i) => (
            <div key={label} className={`relative overflow-hidden rounded-card ${cls}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/placeholders/${["women", "look", "accessories", "men", "hero"][i]}.svg`} alt={label} className="absolute inset-0 h-full w-full object-cover" />
              <Link href="/shop" className="absolute bottom-4 left-4 rounded-full bg-cream px-5 py-2.5 font-semibold text-cocoa shadow">{label}</Link>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials (Coutq) */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <h2 className="text-center text-3xl font-bold uppercase text-tan sm:text-4xl">Client&apos;s Testimonial</h2>
        <p className="mt-3 text-center text-cocoa/60">What our customers across Bangladesh say.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[["Fatema Rahman", "Dhaka", "The maroon three-piece colour is exactly like the photo. Fabric quality is very good for the price."],
            ["Sharmin Akter", "Chattogram", "Ordered on Cash on Delivery, received in two days. Size chart was accurate."],
            ["Nusrat Jahan", "Sylhet", "Beautiful dupatta work. I have already ordered a second colour."]].map(([name, city, quote]) => (
            <figure key={name} className="rounded-card bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-peach text-2xl font-bold text-tan">{name[0]}</div>
              <p className="mt-4 text-amber-500" aria-label="5 star rating">★★★★★</p>
              <blockquote className="mt-3 text-cocoa/80">“{quote}”</blockquote>
              <figcaption className="mt-4 font-semibold text-cocoa">{name}<span className="block text-sm font-normal text-cocoa/50">{city}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Journal (Emoll/Apario) */}
      <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-bold uppercase text-tan sm:text-4xl">From The Journal</h2>
          <Link href="/shop" className="font-medium text-cocoa underline">View All</Link>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {[["How to style a three-piece for Eid", "Style Guide"], ["Choosing fabric for Bangladesh summer", "Fabric Care"], ["5 colours that suit every skin tone", "Trends"]].map(([title, tag], i) => (
            <article key={title}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/placeholders/${["three-piece", "women", "look"][i]}.svg`} alt={title} className="aspect-[16/10] w-full rounded-card object-cover" />
              <p className="mt-4 text-xs uppercase tracking-widest text-tan">{tag}</p>
              <h3 className="mt-1 text-xl font-bold text-cocoa">{title}</h3>
              <p className="mt-2 text-cocoa/60">Simple, practical ideas from our styling desk.</p>
              <span className="mt-2 inline-block font-medium text-cocoa underline">Read More</span>
            </article>
          ))}
        </div>
      </section>

      <Newsletter />

      {/* Instagram strip (Emoll/Coutq) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-center text-3xl font-bold uppercase text-tan">Follow Us on Instagram</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {["women", "three-piece", "accessories", "look"].map((x) => (
            <figure key={x} className="overflow-hidden rounded-card bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/placeholders/${x}.svg`} alt="Instagram post" className="aspect-square w-full object-cover" />
              <figcaption className="py-3 text-center text-sm font-medium text-cocoa underline">@jasminegallery</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
