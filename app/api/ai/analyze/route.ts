import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { generateDeploymentConfig } from '@/lib/ai';

export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const { appDescription } = await req.json();

    if (!appDescription) {
      return NextResponse.json(
        { error: 'App description required' },
        { status: 400 }
      );
    }

    const config = await generateDeploymentConfig(appDescription);

    return NextResponse.json({
      success: true,
      config,
    });
  } catch (error: any) {
    console.error('AI analyze error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze application' },
      { status: 500 }
    );
  }
}
