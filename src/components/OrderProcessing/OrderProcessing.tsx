"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import toast from "react-hot-toast";
import { getBackendToken } from "@/src/lib/auth";
import { useCart } from "../CartProvider/CartProvider";

interface OrderFormValues {
  details: string;
  phone: string;
  city: string;
  postalCode: string;
  paymentMethod: "cash" | "online";
}

function priceLabel(price: number) {
  return `${price.toLocaleString("en-EG")} EGP`;
}

export default function OrderProcessing() {
  const { cartId, items, isLoading, error, refresh, clear } = useCart();
  const router = useRouter();
  const [submitError, setSubmitError] = useState("");
  const hasRetriedCartRef = useRef(false);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<OrderFormValues>({
    defaultValues: {
      details: "",
      phone: "",
      city: "",
      postalCode: "",
      paymentMethod: "cash",
    },
  });
  useEffect(() => {
    if (isLoading || (items.length > 0 && cartId) || hasRetriedCartRef.current) return;
    hasRetriedCartRef.current = true;
    void refresh();
  }, [cartId, isLoading, items.length, refresh]);

  const submitOrder: SubmitHandler<OrderFormValues> = async (values) => {
    setSubmitError("");
    try {
      const token = await getBackendToken();
      if (!token) throw new Error("Please sign in before placing an order.");
      if (!cartId) throw new Error("The backend did not return a cart ID. Refresh your cart and try again.");

      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
      if (!baseUrl) throw new Error("The order service is not configured.");

      const response = await fetch(
        `${baseUrl}/api/v2/orders/${encodeURIComponent(cartId)}`,
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            token,
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            shippingAddress: {
              details: values.details,
              phone: values.phone,
              city: values.city,
              postalCode: values.postalCode,
            },
          }),
        },
      );
      const result = await response.json().catch(() => ({})) as {
        message?: string;
        statusMsg?: string;
      };

      if (!response.ok || result.statusMsg === "fail") {
        throw new Error(result.message || "Unable to submit your order.");
      }

      let cartClearFailed = false;
      try {
        await clear();
      } catch {
        cartClearFailed = true;
      }
      await refresh();
      if (cartClearFailed) {
        toast.error("Your order was submitted, but the cart could not be cleared. Please review your cart.");
      } else {
        toast.success("Your order has been submitted.");
      }
      router.push("/cart");
      router.refresh();
    } catch (requestError) {
      const message = requestError instanceof Error
        ? requestError.message
        : "Unable to submit your order. Please try again.";
      setSubmitError(message);
      toast.error(message);
    }
  };

  if (isLoading) {
    return (
      <div role="status" className="mx-auto my-10 max-w-4xl animate-pulse rounded-2xl border border-[#edf0f2] bg-white p-8 text-sm text-[#697586]">
        Loading order details...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto my-10 w-[calc(100%-32px)] max-w-3xl rounded-2xl border border-[#edf0f2] bg-white px-6 py-12 text-center sm:px-10">
        <h1 className="text-xl font-bold text-[#18273a]">
          {error ? "Unable to load your cart" : "Your cart is empty"}
        </h1>
        <p className="mt-2 text-sm text-[#697586]">
          {error || "Add items to your cart before processing an order."}
        </p>
        <Link href="/cart" className="mt-6 inline-flex h-11 items-center rounded-lg bg-[#10a957] px-5 text-sm font-semibold text-white hover:bg-[#078e47]">Back to Cart</Link>
      </section>
    );
  }

  const total = items.reduce((sum, item) => sum + item.price * item.count, 0);
  const itemCount = items.reduce((sum, item) => sum + item.count, 0);

  return (
    <section className="mx-auto w-[calc(100%-32px)] max-w-5xl py-7 sm:w-[calc(100%-48px)] sm:py-10">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-[#84909e]">
        <Link href="/" className="hover:text-[#10a957]">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/cart" className="hover:text-[#10a957]">Shopping Cart</Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#29384a]">Process Order</span>
      </nav>

      <header className="mb-7">
        <h1 className="text-2xl font-bold text-[#18273a] sm:text-3xl">Complete Your Order</h1>
        <p className="mt-2 text-sm text-[#697586]">Enter your delivery details to place one order for your entire cart.</p>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(300px,.8fr)]">
        <form
          onSubmit={handleSubmit(submitOrder)}
          className="rounded-2xl border border-[#e9edf0] bg-white p-5 shadow-[0_2px_7px_rgb(20_36_56/5%)] sm:p-7"
        >
          <h2 className="text-lg font-bold text-[#18273a]">Delivery Details</h2>
          <p className="mt-1 text-sm text-[#84909e]">Where should we deliver your order?</p>

          <div className="mt-6 space-y-5">
            <div>
              <label htmlFor="delivery-details" className="mb-2 block text-sm font-semibold text-[#354255]">Details</label>
              <textarea id="delivery-details" rows={4} placeholder="Street, building, apartment, or delivery instructions" aria-invalid={Boolean(errors.details)} aria-describedby={errors.details ? "delivery-details-error" : undefined} {...register("details", { required: "Enter your delivery details." })} className="w-full resize-y rounded-lg border border-[#dfe4e8] px-3.5 py-3 text-sm text-[#29384a] outline-none placeholder:text-[#a2abb7] focus:border-[#10a957] focus:ring-2 focus:ring-[#10a957]/10" />
              {errors.details && <p id="delivery-details-error" className="mt-1 text-xs text-red-600">{errors.details.message}</p>}
            </div>
            <div>
              <label htmlFor="delivery-phone" className="mb-2 block text-sm font-semibold text-[#354255]">Phone</label>
              <input id="delivery-phone" type="tel" placeholder="Enter your phone number" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "delivery-phone-error" : undefined} {...register("phone", { required: "Enter a phone number." })} className="h-12 w-full rounded-lg border border-[#dfe4e8] px-3.5 text-sm text-[#29384a] outline-none placeholder:text-[#a2abb7] focus:border-[#10a957] focus:ring-2 focus:ring-[#10a957]/10" />
              {errors.phone && <p id="delivery-phone-error" className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="delivery-city" className="mb-2 block text-sm font-semibold text-[#354255]">City</label>
                <input id="delivery-city" type="text" placeholder="Enter your city" aria-invalid={Boolean(errors.city)} aria-describedby={errors.city ? "delivery-city-error" : undefined} {...register("city", { required: "Enter your city." })} className="h-12 w-full rounded-lg border border-[#dfe4e8] px-3.5 text-sm text-[#29384a] outline-none placeholder:text-[#a2abb7] focus:border-[#10a957] focus:ring-2 focus:ring-[#10a957]/10" />
                {errors.city && <p id="delivery-city-error" className="mt-1 text-xs text-red-600">{errors.city.message}</p>}
              </div>
              <div>
                <label htmlFor="delivery-postal-code" className="mb-2 block text-sm font-semibold text-[#354255]">Postal Code</label>
                <input id="delivery-postal-code" type="text" inputMode="numeric" placeholder="Enter postal code" aria-invalid={Boolean(errors.postalCode)} aria-describedby={errors.postalCode ? "delivery-postal-code-error" : undefined} {...register("postalCode", { required: "Enter your postal code." })} className="h-12 w-full rounded-lg border border-[#dfe4e8] px-3.5 text-sm text-[#29384a] outline-none placeholder:text-[#a2abb7] focus:border-[#10a957] focus:ring-2 focus:ring-[#10a957]/10" />
                {errors.postalCode && <p id="delivery-postal-code-error" className="mt-1 text-xs text-red-600">{errors.postalCode.message}</p>}
              </div>
            </div>
          </div>

          <fieldset className="mt-8 border-t border-[#edf0f2] pt-6">
            <legend className="text-base font-bold text-[#18273a]">Payment Method</legend>
            <p className="mt-1 text-sm text-[#84909e]">Choose how you would like to pay.</p>
            <input type="hidden" {...register("paymentMethod")} />
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button type="submit" disabled={isSubmitting} onClick={() => setValue("paymentMethod", "cash")} className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#10a957] bg-[#effbf4] px-4 text-sm font-semibold text-[#078e47] transition-colors hover:bg-[#e2f8eb] disabled:cursor-wait disabled:opacity-60">
                <span aria-hidden="true">💵</span> Cash Order
              </button>
              <button type="submit" disabled={isSubmitting} onClick={() => setValue("paymentMethod", "online")} className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#dfe4e8] bg-white px-4 text-sm font-semibold text-[#354255] transition-colors hover:border-[#10a957] hover:text-[#078e47] disabled:cursor-wait disabled:opacity-60">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18M7 15h3" /></svg>
                Online Order
              </button>
            </div>
            {submitError && <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{submitError}</p>}
          </fieldset>
        </form>

        <aside className="overflow-hidden rounded-2xl border border-[#e9edf0] bg-white shadow-[0_2px_7px_rgb(20_36_56/5%)]">
          <h2 className="bg-[#111827] px-5 py-4 text-base font-bold text-white">Order Summary</h2>
          <div className="p-5">
            <div className="space-y-4">
              {items.map(({ product, count, price }) => (
                <div key={product._id} className="flex gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#f0f2f4] bg-[#fafbfc]">
                    <Image src={product.imageCover} alt={product.title} fill sizes="80px" className="object-contain p-2" />
                  </div>
                  <div className="min-w-0 py-1">
                    <h3 className="line-clamp-2 text-sm font-semibold text-[#29384a]">{product.title}</h3>
                    {product.category?.name && <p className="mt-2 text-xs text-[#84909e]">{product.category.name}</p>}
                    <p className="mt-2 text-xs text-[#697586]">{count} × {priceLabel(price)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 space-y-3 border-t border-[#edf0f2] pt-4 text-sm">
              <div className="flex justify-between gap-3 text-[#697586]"><span>Subtotal ({itemCount} items)</span><span>{priceLabel(total)}</span></div>
              <div className="flex justify-between gap-3 text-[#697586]"><span>Shipping</span><span className="text-[#10a957]">Calculated at checkout</span></div>
              <div className="flex justify-between gap-3 border-t border-[#edf0f2] pt-4 font-bold text-[#18273a]"><span>Total</span><span className="text-[#10a957]">{priceLabel(total)}</span></div>
            </div>
            <Link href="/cart" className="mt-5 flex h-11 items-center justify-center rounded-lg border border-[#dfe4e8] text-sm font-semibold text-[#536174] transition-colors hover:border-[#10a957] hover:text-[#078e47]">Back to Cart</Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
