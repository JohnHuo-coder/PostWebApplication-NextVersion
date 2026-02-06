import Chatroom from "../../../components/Chatroom"

interface Props{
    params:{
        id: string
    }
}


export default function Page({ params }: Props) {
  const conversationId = params.id

  return <Chatroom conversationId={conversationId} />
}
