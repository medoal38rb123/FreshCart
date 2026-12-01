import * as zod from "zod";

export const addressSchema = zod.object({
  name: zod.string().trim().min(1, "Enter an address name."),
  details: zod.string().trim().min(1, "Enter the full address."),
  phone: zod.string().trim().min(1, "Enter a phone number."),
  city: zod.string().trim().min(1, "Enter a city."),
});

export type AddressFormValues = zod.infer<typeof addressSchema>;
