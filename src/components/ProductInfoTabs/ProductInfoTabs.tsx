"use client";

import { Box, Refresh, ShieldTick, Star, TickCircle, TruckFast } from "iconsax-reactjs";
import { useState } from "react";
import type { Review } from "../../app/(home)/ProductDetails/ProductDetails.interface";
import ProductReviews from "../ProductReviews/ProductReviews";

type ProductInfoTabsProps = {
  productId: string;
  description: string;
  category: string;
  brand: string;
  inStock: boolean;
  reviews: Review[];
  fallbackAverage: number;
  fallbackCount: number;
};

const shippingDetails = [
  { title: "Shipping Information", Icon: TruckFast, lines: ["Free shipping on orders over $50", "Standard delivery: 3-5 business days", "Express delivery available (1-2 business days)", "Track your order in real-time"] },
  { title: "Returns & Refunds", Icon: Refresh, lines: ["30-day hassle-free returns", "Full refund or exchange available", "Free return shipping on defective items", "Easy online return process"] },
];

export default function ProductInfoTabs(props: ProductInfoTabsProps) {
  const [activeTab, setActiveTab] = useState<"details" | "reviews" | "shipping">("details");
  const reviewCount = props.reviews.length || props.fallbackCount;
  const tabs = [
    { id: "details" as const, label: "Product Details", Icon: Box },
    { id: "reviews" as const, label: `Reviews (${reviewCount})`, Icon: Star },
    { id: "shipping" as const, label: "Shipping & Returns", Icon: TruckFast },
  ];

  return (
    <section className="mt-14 overflow-hidden rounded-2xl border border-[#edf0f2] bg-white shadow-[0_2px_6px_rgb(20_36_56/5%)] sm:mt-20">
      <div role="tablist" aria-label="Product information" className="flex overflow-x-auto border-b border-[#e8ebee]">
        {tabs.map(({ id, label, Icon }) => <button key={id} id={`${id}-tab`} type="button" role="tab" aria-selected={activeTab === id} aria-controls={`${id}-panel`} onClick={() => setActiveTab(id)} className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-5 py-4 text-sm font-semibold transition-colors sm:px-7 ${activeTab === id ? "border-[#10ae58] bg-[#f0fbf4] text-[#10a957]" : "border-transparent text-[#536174] hover:bg-slate-50"}`}><Icon size={18} variant={activeTab === id ? "Bold" : "Linear"} />{label}</button>)}
      </div>

      <div id="details-panel" role="tabpanel" aria-labelledby="details-tab" hidden={activeTab !== "details"} className="p-5 sm:p-7">
        <h2 className="mb-4 text-lg font-bold text-[#18273a]">Product Information</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          <div><h3 className="mb-2 font-semibold text-[#18273a]">Description</h3><p className="text-sm leading-7 text-[#697586]">{props.description}</p></div>
          <dl className="grid grid-cols-[120px_1fr] content-start gap-y-3 text-sm"><dt className="text-[#8a929c]">Category</dt><dd className="text-[#29384a]">{props.category}</dd><dt className="text-[#8a929c]">Brand</dt><dd className="text-[#29384a]">{props.brand}</dd><dt className="text-[#8a929c]">Availability</dt><dd className="text-[#29384a]">{props.inStock ? "In Stock" : "Out of Stock"}</dd></dl>
        </div>
      </div>

      <div id="reviews-panel" role="tabpanel" aria-labelledby="reviews-tab" hidden={activeTab !== "reviews"}>
        <ProductReviews productId={props.productId} initialReviews={props.reviews} fallbackAverage={props.fallbackAverage} fallbackCount={props.fallbackCount} />
      </div>

      <div id="shipping-panel" role="tabpanel" aria-labelledby="shipping-tab" hidden={activeTab !== "shipping"} className="space-y-6 p-5 sm:p-7">
        <div className="grid gap-5 lg:grid-cols-2">
          {shippingDetails.map(({ title, Icon, lines }) => <section key={title} className="rounded-xl bg-[#e8fbef] p-5 sm:p-7">
            <h2 className="flex items-center gap-3 font-bold text-[#18273a]"><span className="grid h-12 w-12 place-items-center rounded-full bg-[#10a957] text-white"><Icon size={24} variant="Bold" /></span>{title}</h2>
            <ul className="mt-4 space-y-3 text-sm text-[#536174]">{lines.map((line) => <li key={line} className="flex items-start gap-2"><TickCircle size={18} className="mt-0.5 shrink-0 text-[#10a957]" />{line}</li>)}</ul>
          </section>)}
        </div>
        <div className="flex items-center gap-4 rounded-xl bg-[#f6f7f8] p-5 sm:p-7"><span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#e6e8eb] text-[#536174]"><ShieldTick size={27} variant="Bold" /></span><div><h2 className="font-bold text-[#18273a]">Buyer Protection Guarantee</h2><p className="mt-1 text-sm leading-6 text-[#536174]">Get a full refund if your order doesn’t arrive or isn’t as described. We ensure your shopping experience is safe and secure.</p></div></div>
      </div>
    </section>
  );
}
