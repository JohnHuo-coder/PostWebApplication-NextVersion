import { createReadOnlyClient } from "@/lib/supabase/server-readonly";
import Profile from "@/components/Profile"

type Props = {
    params: Promise<{ id: string }>
}
export default async function page({params}: Props){
    const {id} = await params
    const supabase = await createReadOnlyClient();
    const {data: userInfo, error: infoError} = await supabase
    .from("user_public_info")
    .select("*")
    .eq("id", id)
    .maybeSingle()
    if (infoError) {
        throw new Error(infoError.message);
    }
    
    const {data: posts, error: postsError} = await supabase
    .from("posts")
    .select(`
    *,
    tasks (
    task_name,
    description,
    duration
    )
    `)
    .eq("author_id", id)
    .eq("show_info", true)
    if (postsError) {
        throw new Error(postsError.message);
    }
    
    return <Profile userProfile = {userInfo} posts = {posts}/>
}