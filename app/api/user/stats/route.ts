import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    const historyPath = path.join(process.cwd(), 'data', 'validation-history.json');
    let history = [];
    
    if (fs.existsSync(historyPath)) {
      const fileContent = fs.readFileSync(historyPath, 'utf-8');
      history = JSON.parse(fileContent);
    }

    const userHistory = history.filter((h: { userId: string }) => h.userId === userId);

    const stats: Record<string, number | string | unknown[]> = {
      totalValidations: userHistory.length,
      validEmails: userHistory.filter((h: { status: string }) => h.status === 'valid').length,
      invalidEmails: userHistory.filter((h: { status: string }) => h.status === 'invalid').length,
      catchAllEmails: userHistory.filter((h: { status: string }) => h.status === 'catch-all').length,
      unknownEmails: userHistory.filter((h: { status: string }) => h.status === 'unknown').length,
      spamtraps: userHistory.filter((h: { status: string }) => h.status === 'spamtrap').length,
      recentValidations: userHistory.slice(-10).reverse()
    };

    const usersPath = path.join(process.cwd(), 'data', 'users.json');
    if (fs.existsSync(usersPath)) {
      const usersContent = fs.readFileSync(usersPath, 'utf-8');
      const users = JSON.parse(usersContent);
      const user = users.find((u: { id: string; credits?: number; plan?: string }) => u.id === userId);
      if (user) {
        stats.creditsRemaining = user.credits || 0;
        stats.plan = user.plan || 'free';
      }
    }

    return NextResponse.json({
      success: true,
      stats
    });
  } catch {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
