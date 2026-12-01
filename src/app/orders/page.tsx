import Link from "next/link";
import RouteHeading from "../../components/RouteHeading/RouteHeading";

export default function OrdersPage() {
  return (
    <>
      <RouteHeading title="My Orders" />
      <section className="mx-auto min-h-[45vh] w-[calc(100%-32px)] max-w-360 py-10 sm:w-[calc(100%-48px)]">
        <div className="rounded-2xl border border-[#edf0f2] bg-white px-5 py-14 text-center">
          <h2 className="text-lg font-semibold text-[#263548]">No orders yet</h2>
          <p className="mt-2 text-sm text-[#84909e]">Your orders will appear here after checkout.</p>
          <Link href="/shop" className="mt-5 inline-flex h-11 items-center justify-center rounded-lg bg-[#10a957] px-5 text-sm font-semibold text-white hover:bg-[#078e47]">Start Shopping</Link>
        </div>
      </section>
    </>
  );
}
