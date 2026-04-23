import { NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase';
import { verifyToken } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.replace('Bearer ', '');
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const { data: deployments, error } = await supabaseServer
      .from('deployments')
      .select('*')
      .eq('user_id', decoded.userId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return NextResponse.json({ deployments });
  } catch (error: any) {
    console.error('Get deployments error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch deployments' },
      { status: 500 }
    );
  }
}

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

    const body = await req.json();
    const { name, description, git_repo_url, branch = 'main' } = body;

    if (!name) {
      return NextResponse.json({ error: 'Name required' }, { status: 400 });
    }

    const deploymentUrl = `${name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.rlpad.dev`;

    const { data, error } = await supabaseServer
      .from('deployments')
      .insert([
        {
          user_id: decoded.userId,
          name,
          description,
          git_repo_url,
          branch,
          deployment_url: deploymentUrl,
          status: 'draft',
        },
      ])
      .select();

    if (error) throw error;

    return NextResponse.json(
      { deployment: data[0] },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Create deployment error:', error);
    return NextResponse.json(
      { error: 'Failed to create deployment' },
      { status: 500 }
    );
  }
}
