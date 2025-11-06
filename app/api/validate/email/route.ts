import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const EMAIL_VALIDATION_STATUSES = ['valid', 'invalid', 'catch-all', 'unknown', 'spamtrap', 'abuse', 'do_not_mail'];

function validateEmail(email: string) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailRegex.test(email)) {
    return {
      email,
      status: 'invalid',
      sub_status: 'mailbox_not_found',
      account: email.split('@')[0] || '',
      domain: email.split('@')[1] || '',
      did_you_mean: null,
      free_email: false,
      mx_found: false,
      smtp_provider: null,
      processed_at: new Date().toISOString()
    };
  }

  const domain = email.split('@')[1].toLowerCase();
  const freeEmailDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'aol.com'];
  const isFreeEmail = freeEmailDomains.includes(domain);

  const randomStatus = EMAIL_VALIDATION_STATUSES[Math.floor(Math.random() * EMAIL_VALIDATION_STATUSES.length)];
  const status = domain.includes('fake') || domain.includes('invalid') ? 'invalid' : randomStatus;

  return {
    email,
    status,
    sub_status: status === 'valid' ? 'none' : 'mailbox_not_found',
    account: email.split('@')[0],
    domain,
    did_you_mean: status === 'invalid' && domain.includes('gmial') ? email.replace('gmial', 'gmail') : null,
    free_email: isFreeEmail,
    mx_found: status !== 'invalid',
    smtp_provider: status !== 'invalid' ? domain.split('.')[0] : null,
    processed_at: new Date().toISOString()
  };
}

export async function POST(request: NextRequest) {
  try {
    const { email, userId } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    const result = validateEmail(email);

    if (userId) {
      const historyPath = path.join(process.cwd(), 'data', 'validation-history.json');
      let history = [];
      
      if (fs.existsSync(historyPath)) {
        const fileContent = fs.readFileSync(historyPath, 'utf-8');
        history = JSON.parse(fileContent);
      }

      history.push({
        id: Date.now().toString(),
        userId,
        ...result
      });

      fs.writeFileSync(historyPath, JSON.stringify(history, null, 2));

      const usersPath = path.join(process.cwd(), 'data', 'users.json');
      if (fs.existsSync(usersPath)) {
        const usersContent = fs.readFileSync(usersPath, 'utf-8');
        const users = JSON.parse(usersContent);
        const userIndex = users.findIndex((u: { id: string }) => u.id === userId);
        if (userIndex !== -1) {
          users[userIndex].validationsUsed = (users[userIndex].validationsUsed || 0) + 1;
          users[userIndex].credits = Math.max(0, (users[userIndex].credits || 0) - 1);
          fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));
        }
      }
    }

    return NextResponse.json({
      success: true,
      data: result
    });
  } catch {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
