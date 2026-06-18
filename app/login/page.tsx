"use client"
import { createClient } from "@/utils/supabase/client";

export default function Loginpage() {
    const supabase = createClient();
    async function signIn() {
        await supabase.auth.signInWithOAuth({
            provider: "google",
            options: { redirectTo: `${location.origin}/auth/callback` },
        });
    }


    return (



        <div className="flex justify-center h-dvh color-green-600">

            <button onClick={() => signIn()}>
                continue with google </button>

        </div>




    )
}