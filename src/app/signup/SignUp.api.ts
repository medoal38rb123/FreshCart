"use server"

import { RegisterFormType, RegisterResponseType } from "./SignUp.interface"

export async function SignUpUser(data:RegisterFormType) {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/signup`, {
        method: "post",
        headers: {
            "content-type":"application/json"
        },
        body:JSON.stringify(data)
    })
    const res:RegisterResponseType = await response.json()
    if (!response.ok || res.statusMsg === "fail" || res.message === "Account Already Exists") {
        throw new Error(res.message || "Unable to create your account. Please try again.")
    }
    return res.message
}
