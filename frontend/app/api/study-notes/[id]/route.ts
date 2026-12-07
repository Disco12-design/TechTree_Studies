import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { studyNotes } from '@/app/types/assets';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { userId, sessionClaims } = await auth();

  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const note = studyNotes.find((n) => n.id === id);

  if (!note) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  // Check subscription access for Premium notes
  if (note.access === 'Premium') {
    const userPlan = sessionClaims?.plan as string | undefined;
    const hasAccess = userPlan === 'student' || userPlan === 'premium';

    if (!hasAccess) {
      return NextResponse.json(
        { error: 'Upgrade to Premium or Student plan to access this content' },
        { status: 403 }
      );
    }
  }

  return NextResponse.json(note);
}
