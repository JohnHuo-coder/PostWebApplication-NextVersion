

export async function GET(req: Request){
    const conversationId = new URL(req.url).searchParams.get("id")

    const messages = await db.message.findMany({
        where: { conversationId },
        orderBy: { createdAt: "asc" },
    })

  return Response.json(messages)
}