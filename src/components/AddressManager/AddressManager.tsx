"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Add, Buildings, Call, CloseSquare, Edit2, Location, Trash } from "iconsax-reactjs";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { createAddress, deleteAddress, getAddresses, updateAddress } from "../../app/profile/addresses/addresses.api";
import type { AddressesResponseType, Daum } from "../../app/profile/addresses/addresses.interface";
import { addressSchema, type AddressFormValues } from "../../app/profile/addresses/addresses.zod";
import { getBackendToken } from "@/src/lib/auth";

const emptyAddress: AddressFormValues = { name: "", details: "", phone: "", city: "" };
const inputClass = "mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:ring-2 focus:ring-green-100";

export default function AddressManager() {
  const [addresses, setAddresses] = useState<Daum[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Daum | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [deletingId, setDeletingId] = useState("");
  const form = useForm<AddressFormValues>({ resolver: zodResolver(addressSchema), defaultValues: emptyAddress });

  const loadAddresses = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const token = (await getBackendToken()) || "";
      const result: AddressesResponseType = await getAddresses(token);
      setAddresses(Array.isArray(result.data) ? result.data : []);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Unable to load your addresses.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeout = window.setTimeout(() => { void loadAddresses(); }, 0);
    return () => window.clearTimeout(timeout);
  }, [loadAddresses]);

  function openCreateForm() {
    setEditingAddress(null);
    form.reset(emptyAddress);
    setErrorMessage("");
    setSuccessMessage("");
    setIsFormOpen(true);
  }

  function openEditForm(address: Daum) {
    setEditingAddress(address);
    form.reset({ name: address.name, details: address.details, phone: address.phone, city: address.city });
    setErrorMessage("");
    setSuccessMessage("");
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingAddress(null);
    form.reset(emptyAddress);
  }

  async function submitAddress(values: AddressFormValues) {
    setIsSaving(true);
    setErrorMessage("");
    try {
      const token = (await getBackendToken()) || "";
      if (editingAddress) await updateAddress(token, editingAddress._id, values);
      else await createAddress(token, values);
      closeForm();
      setSuccessMessage(editingAddress ? "Address updated successfully." : "Address added successfully.");
      await loadAddresses();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Unable to save this address.");
    } finally {
      setIsSaving(false);
    }
  }

  async function removeAddress(address: Daum) {
    setDeletingId(address._id);
    setErrorMessage("");
    setSuccessMessage("");
    try {
      const token = (await getBackendToken()) || "";
      await deleteAddress(token, address._id);
      setSuccessMessage("Address deleted successfully.");
      await loadAddresses();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Unable to delete this address.");
    } finally {
      setDeletingId("");
    }
  }

  return (
    <main className="min-w-0">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div><h2 className="text-xl font-bold text-[#263548]">My Addresses</h2><p className="mt-1 text-sm text-[#84909e]">Manage your saved delivery addresses</p></div>
        <button type="button" onClick={openCreateForm} className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#10a957] px-5 text-sm font-semibold text-white shadow-[0_3px_9px_rgb(16_169_87/20%)] transition hover:bg-[#078e47]"><Add size={18} />Add Address</button>
      </div>

      {successMessage && <p role="status" className="mb-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">{successMessage}</p>}
      {errorMessage && !isFormOpen && <p role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{errorMessage}</p>}

      {isLoading ? <div className="rounded-2xl border border-[#edf0f2] bg-white px-5 py-12 text-center text-sm text-[#84909e]">Loading addresses...</div>
        : addresses.length ? <div className="grid gap-4 xl:grid-cols-2">
          {addresses.map((address) => (
            <article key={address._id} className="flex min-w-0 gap-4 rounded-2xl border border-[#edf0f2] bg-white p-5 shadow-[0_2px_6px_rgb(20_36_56/6%)]">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-green-50 text-green-600"><Location size={23} variant="Bold" /></span>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-bold text-[#263548]">{address.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-[#647286]">{address.details}</p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#647286]">
                  <span className="inline-flex items-center gap-1.5"><Call size={15} />{address.phone}</span>
                  <span className="inline-flex items-center gap-1.5"><Buildings size={15} />{address.city}</span>
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                <button type="button" onClick={() => openEditForm(address)} aria-label={`Edit ${address.name}`} className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-green-100 hover:text-green-700"><Edit2 size={18} /></button>
                <button type="button" onClick={() => void removeAddress(address)} disabled={deletingId === address._id} aria-label={`Delete ${address.name}`} className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-red-100 hover:text-red-700 disabled:cursor-wait disabled:opacity-50"><Trash size={18} /></button>
              </div>
            </article>
          ))}
        </div> : <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-[#edf0f2] bg-white px-5 py-12 text-center">
          <span className="grid h-20 w-20 place-items-center rounded-full bg-[#f1f3f5] text-[#9aa4b2]"><Location size={30} /></span>
          <h3 className="mt-5 text-base font-bold text-[#263548]">No Addresses Yet</h3>
          <p className="mt-2 max-w-sm text-sm leading-6 text-[#84909e]">Add your first delivery address to make checkout faster and easier.</p>
          <button type="button" onClick={openCreateForm} className="mt-6 inline-flex h-12 items-center gap-2 rounded-xl bg-[#10a957] px-5 text-sm font-semibold text-white shadow-[0_3px_9px_rgb(16_169_87/20%)] hover:bg-[#078e47]"><Add size={18} />Add Your First Address</button>
        </div>}

      {isFormOpen && <div className="fixed inset-0 z-100 grid place-items-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) closeForm(); }}>
        <section role="dialog" aria-modal="true" aria-labelledby="address-form-title" className="my-auto w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl sm:p-9">
          <div className="mb-6 flex items-center justify-between gap-4"><h2 id="address-form-title" className="text-xl font-bold text-[#202b3b]">{editingAddress ? "Edit Address" : "Add New Address"}</h2><button type="button" onClick={closeForm} aria-label="Close address form" className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200"><CloseSquare size={22} /></button></div>
          {errorMessage && <p role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{errorMessage}</p>}
          <form onSubmit={form.handleSubmit(submitAddress)} className="space-y-5">
            <label className="block text-sm font-medium text-slate-700">Address Name<input {...form.register("name")} placeholder="e.g. Home, Office" className={inputClass} />{form.formState.errors.name && <span role="alert" className="mt-1 block text-xs text-red-600">{form.formState.errors.name.message}</span>}</label>
            <label className="block text-sm font-medium text-slate-700">Full Address<textarea {...form.register("details")} rows={3} placeholder="Street, building, apartment..." className={`${inputClass} resize-y`} />{form.formState.errors.details && <span role="alert" className="mt-1 block text-xs text-red-600">{form.formState.errors.details.message}</span>}</label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-slate-700">Phone Number<input {...form.register("phone")} type="tel" autoComplete="tel" placeholder="01xxxxxxxxx" className={inputClass} />{form.formState.errors.phone && <span role="alert" className="mt-1 block text-xs text-red-600">{form.formState.errors.phone.message}</span>}</label>
              <label className="block text-sm font-medium text-slate-700">City<input {...form.register("city")} placeholder="Cairo" className={inputClass} />{form.formState.errors.city && <span role="alert" className="mt-1 block text-xs text-red-600">{form.formState.errors.city.message}</span>}</label>
            </div>
            <div className="grid gap-3 pt-1 sm:grid-cols-2"><button type="button" onClick={closeForm} className="h-12 rounded-xl bg-slate-100 font-semibold text-slate-700 transition hover:bg-slate-200">Cancel</button><button type="submit" disabled={isSaving} className="h-12 rounded-xl bg-[#10a957] font-semibold text-white shadow-[0_5px_12px_rgb(16_169_87/24%)] transition hover:bg-[#078e47] disabled:cursor-wait disabled:opacity-60">{isSaving ? "Saving..." : editingAddress ? "Save Changes" : "Add Address"}</button></div>
          </form>
        </section>
      </div>}
    </main>
  );
}
