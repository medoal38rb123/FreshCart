import type { AddressFormValues } from "./addresses.zod";
import type { AddressesResponseType } from "./addresses.interface";

function getRequestDetails(token: string) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  if (!baseUrl) throw new Error("Address service is not configured.");
  if (!token) throw new Error("Please sign in to manage your addresses.");
  return {
    url: `${baseUrl}/api/v1/addresses`,
    headers: { "content-type": "application/json", token, Authorization: `Bearer ${token}` },
  };
}

async function readError(response: Response) {
  const result = await response.json().catch(() => ({})) as { message?: string };
  return new Error(result.message || "Unable to complete the address request.");
}

export async function getAddresses(token: string): Promise<AddressesResponseType> {
  const { url, headers } = getRequestDetails(token);
  const response = await fetch(url, { headers, cache: "no-store" });
  if (!response.ok) throw await readError(response);
  return await response.json() as AddressesResponseType;
}

export async function createAddress(token: string, values: AddressFormValues) {
  const { url, headers } = getRequestDetails(token);
  const response = await fetch(url, { method: "POST", headers, body: JSON.stringify(values) });
  if (!response.ok) throw await readError(response);
}

export async function updateAddress(token: string, id: string, values: AddressFormValues) {
  const { url, headers } = getRequestDetails(token);
  const response = await fetch(`${url}/${encodeURIComponent(id)}`, { method: "PUT", headers, body: JSON.stringify(values) });
  if (!response.ok) throw await readError(response);
}

export async function deleteAddress(token: string, id: string) {
  const { url, headers } = getRequestDetails(token);
  const response = await fetch(`${url}/${encodeURIComponent(id)}`, { method: "DELETE", headers });
  if (!response.ok) throw await readError(response);
}
