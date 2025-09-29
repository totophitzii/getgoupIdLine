export async function POST(req) {
  const body = await req.json();

  body.events.forEach((event) => {
    if (event.source.type === "group") {
      console.log("✅ Group ID:", event.source.groupId);
    } else if (event.source.type === "room") {
      console.log("✅ Room ID:", event.source.roomId);
    } else {
      console.log("✅ User ID:", event.source.userId);
    }
  });

  return new Response(JSON.stringify({ status: "ok" }), { status: 200 });
}

export async function GET() {
  return new Response("Webhook is working!", { status: 200 });
}
