export const dynamic = "force-dynamic"
export const fetchCache = "force-no-store"

import { createReadOnlyClient } from "@/lib/supabase/server-readonly";
import Posts from "@/components/Posts"
import SearchBar from "@/components/PostsSearchBar";

function serializePost(post: any) {
    const base = {
    id: post.id,
    title: post.title,
    created_at: post.created_at,
    };

    if (!post.show_info) {
        return {
            ...base,
            user_public_info: {
                id: null,
                avatar_path: null,
                username: null,
                university_name: post.user_public_info.university_name,
                school: post.user_public_info.school,
                major: post.user_public_info.major,
                graduation_year: post.user_public_info.graduation_year,
            },
        };
    }
    return {
        ...base,
        user_public_info: {
                id: post.user_public_info.id,
                avatar_path: post.user_public_info.avatar_path,
                username: post.user_public_info.username,
                university_name: post.user_public_info.university_name,
                school: post.user_public_info.school,
                major: post.user_public_info.major,
                graduation_year: post.user_public_info.graduation_year,
            },
    };
}

export default async function Page({searchParams}: {
  searchParams: Promise<{ q?: string }>
}) {
    const {q = ""} =await searchParams
    const trimmed = q.trim()
    const supabase = await createReadOnlyClient()
    console.log(q)
    if (trimmed) {
        const {data, error} = await supabase.rpc('search_posts_v2', { q: trimmed })
        console.log("here")
        console.log("RPC data:", JSON.stringify(data))
        if (error) {
            throw new Error(error.message);
        }
        const posts = data.map(serializePost);
        console.log("posts:", JSON.stringify(posts))
        return (
            <div className="bg-gray-900 py-16 sm:py-24 h-full w-full">
                <div className="mx-auto max-w-8xl px-6 py-6 sm:py-8 lg:px-8">
                    <SearchBar />
                    <Posts initialPosts={posts} />
                </div>
            </div>
        )
    }
  
    const {data, error} = await supabase
    .from("posts")
    .select(`
        id,
        title,
        show_info,
        created_at,
        user_public_info (
            id,
            avatar_path,
            username,
            university_name,
            school,
            major,
            graduation_year
        )
    `)
    .order("created_at", { ascending: false });
    if (error) {
        throw new Error(error.message);
    }
    const posts = data.map(serializePost);
    return (
        <div className="bg-gray-900 py-16 sm:py-24 h-full w-full">
            <div className="mx-auto max-w-8xl px-6 py-6 sm:py-8 lg:px-8">
                <SearchBar />
                <Posts initialPosts={posts} />
            </div>
        </div>
    )
}       