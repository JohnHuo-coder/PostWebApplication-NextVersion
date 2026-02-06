import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { createSbClient } from "@/lib/supabase/server";
export async function POST(request: Request){
    const authorId = req.profileId
    const {title, tasks, showInfo} = await request.json();
    if (!tasks || tasks.length === 0) {
      return NextResponse.json(
        { error: "Please post at least one task" },
        { status: 400 }
      )
    }
    const supabase = await createSbClient()
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }
    try{
        const {data: post, error: postError} = await supabase
        .from("posts")
        .insert([{author_uid: user.id, title: title, show_info: showInfo, author_id: authorId}])
        .select()
        .single()
        if (postError) {
            console.error("Insert post error:", postError);
            return NextResponse.json(
                { error: "Post insert failed" }, 
                {"status": 403}
            );
        }
        const tasksToInsert = tasks.map((task: any) => ({
            post_id: post.id,
            task_name: task.title,
            description: task.description,
            duration: task.duration
        }))
        const { error: tasksError } = await supabase
        .from("tasks")
        .insert(tasksToInsert);

        if (tasksError) {
            console.error("Insert tasks error:", tasksError);
            return NextResponse.json(
                { error: "Tasks insert failed" },
                {"status": 403}
            );
        }
        return NextResponse.json(post, { status: 200 })
    }catch(e){
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        )
    }

}
    