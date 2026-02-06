import PostDetail from "../../../components/PostDetail"
import { createReadOnlyClient } from "@/lib/supabase/server-readonly";
type Props = {
  params: Promise<{id: string}>
}
export default async function page({params}: Props){
    const {id} = await params;
    const supabase = await createReadOnlyClient();
    const {data, error} = await supabase
    .from("posts")
    .select(`
        id,
        title,
        show_info,
        created_at,
        tasks (
            task_name,
            duration,
            description
        )
    `)
    .eq("id", id)
    .single()
    if (error) {
        throw new Error(error.message);
    }

    return <PostDetail detail = {data}/>
}