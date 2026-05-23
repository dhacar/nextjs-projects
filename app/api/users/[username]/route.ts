import { NextResponse } from "next/server";

type Props = {
  params: Promise<{
    username: string;
  }>;
};

export async function GET(
  request: Request,
  { params }: Props
) {
  const { username } = await params;

  return NextResponse.json({
    username,
  });
}