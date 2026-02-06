import { NextResponse } from "next/server";
import { createSbClient } from "@/lib/supabase/server";

export async function GET(req: Request){
    const {searchParams, origin} = new URL(req.url)
    const code = searchParams.get("code")

    if(code){
        const supabase = await createSbClient()
        await supabase.auth.exchangeCodeForSession(code)
    }

    return NextResponse.redirect(`${origin}/`)
}