"use client";

import { signOut } from "next-auth/react";
import Template from "./menu/Template";

export default function Page() {
    async function handleSair() {
        await signOut({
            redirectTo: "/",
        })
    }

    return (
        <Template>
            <div className="h-screen w-full flex justify-center items-center mx-auto">
                <h4 className="font-bold text-4xl xl:text-5xl text-verde-escuro">Em desenvolvimento...</h4>
            </div>
        </Template>
    )
}