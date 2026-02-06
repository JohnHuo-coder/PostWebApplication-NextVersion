export const dynamic = "force-dynamic"
export const fetchCache = "force-no-store"

import { createReadOnlyClient } from "@/lib/supabase/server-readonly";
import Users from "@/components/Users"
import SearchBar from "@/components/DiscoverSearchBar"

function normalizeUsername(str: string) {
  return str
    .toLowerCase()
    .replace(/\s+/g, ""); 
}

export default async function page({searchParams}: {
  searchParams: Promise<{ q?: string }>
})  {
    const { q = "" } = await searchParams
    const supabase = await createReadOnlyClient()
    const trimmed = q.trim()
    const normalized = normalizeUsername(trimmed)
    const {data, error} = await supabase.from("user_public_info").select("*").like("normalized_username", `%${normalized}%`).limit(20)

    if (error) {
        throw new Error(error.message);
    }
    return (
        <div className="bg-gray-900 py-16 sm:py-24 h-full w-full">
			<div className="mx-auto max-w-8xl px-6 py-6 sm:py-8 lg:px-8">
                <SearchBar />
                <Users initialUsers={data} />
            </div>
        </div>
    )
}