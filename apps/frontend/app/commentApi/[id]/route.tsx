import { getPostComments } from "@/lib/actions/commentAction"
import { NextRequest } from "next/server"

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const postId = Number(params.id)
  const page = Number(req.headers.get("page") ?? 1)

  const result = await getPostComments({
    postId,
    skip: (page - 1) * 12,
    take: 12
  })

  return Response.json(result)
}

