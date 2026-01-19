"use server"

import { redirect } from "next/navigation";
import { fetchGraphQL } from "../fetchGraphQL";
import { CREATE_USER_MUTATION, SIGN_IN_MUTATION } from "../gqlQueries";
import { SignUpFormState } from "../types/formState";
import { SignUpFormSchema } from "../zodSchemas/signUpFormSchema";
import { print } from "graphql";
import { LoginFormSchema } from "../zodSchemas/loginFormSchema";
import { revalidatePath } from "next/cache";
import { createSession } from "../session.server";

export async function signUp(
    state: SignUpFormState | undefined,
    formData: FormData
): Promise<SignUpFormState> {
    const validatedFields = SignUpFormSchema.safeParse(
        Object.fromEntries(formData.entries())
    )
    
    if(!validatedFields.success)
        return {
            data: Object.fromEntries(formData.entries()),
            errors: validatedFields.error.flatten().fieldErrors
        }

    const data = await fetchGraphQL(print(CREATE_USER_MUTATION), {
        input:{
            ...validatedFields.data
        }
    })

    if (data.errors) 
        return {
            data: Object.fromEntries(formData.entries()),
            message: "Something went wrong"
        }
        
    redirect("/auth/signin")
}

export async function signIn(
    state: SignUpFormState | undefined,
    formData: FormData
): Promise<SignUpFormState>{
    const validationFields = LoginFormSchema.safeParse(
        Object.fromEntries(formData.entries())
    )

    if(!validationFields.success)
        return {
            data: Object.fromEntries(formData.entries()),
            errors: validationFields.error.flatten().fieldErrors
        }

    const data = await fetchGraphQL(print(SIGN_IN_MUTATION),{
        input:{
            ...validationFields.data
        }
    })

    if(data.errors){
        return {
            data: Object.fromEntries(formData.entries()),
            message: "Invalid credentials"
        }
    }
    //create session cuman kalo signIn 
    await createSession({
        user: {
            id:data.signIn.id,
            name:data.signIn.name,
            avatar:data.signIn.avatar
        },
        accessToken: data.signIn.accessToken
    })

    revalidatePath("/")
    redirect("/")
}