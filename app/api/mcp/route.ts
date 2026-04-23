import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { supabaseServer } from '@/lib/supabase';

interface MCPRequest {
  action: string;
  params: Record<string, any>;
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

    const body: MCPRequest = await req.json();
    const { action, params } = body;

    // Handle different MCP actions
    switch (action) {
      case 'list_deployments':
        return handleListDeployments(decoded.userId);

      case 'get_deployment':
        return handleGetDeployment(decoded.userId, params.deployment_id);

      case 'create_deployment':
        return handleCreateDeployment(decoded.userId, params);

      case 'update_deployment':
        return handleUpdateDeployment(decoded.userId, params.deployment_id, params);

      case 'get_analytics':
        return handleGetAnalytics(decoded.userId, params.deployment_id);

      case 'get_logs':
        return handleGetLogs(decoded.userId, params.deployment_id);

      default:
        return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
    }
  } catch (error: any) {
    console.error('MCP error:', error);
    return NextResponse.json(
      { error: 'MCP request failed' },
      { status: 500 }
    );
  }
}

async function handleListDeployments(userId: string) {
  const { data, error } = await supabaseServer
    .from('deployments')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return NextResponse.json({
    data: data || [],
    total: data?.length || 0,
  });
}

async function handleGetDeployment(userId: string, deploymentId: string) {
  const { data, error } = await supabaseServer
    .from('deployments')
    .select('*')
    .eq('id', deploymentId)
    .eq('user_id', userId)
    .single();

  if (error) throw error;
  if (!data) {
    return NextResponse.json({ error: 'Deployment not found' }, { status: 404 });
  }

  return NextResponse.json({ data });
}

async function handleCreateDeployment(userId: string, params: any) {
  const { name, description, git_repo_url, branch = 'main' } = params;

  if (!name) {
    return NextResponse.json({ error: 'Name required' }, { status: 400 });
  }

  const deploymentUrl = `${name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.rlpad.dev`;

  const { data, error } = await supabaseServer
    .from('deployments')
    .insert([
      {
        user_id: userId,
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

  return NextResponse.json({ data: data[0] }, { status: 201 });
}

async function handleUpdateDeployment(userId: string, deploymentId: string, params: any) {
  const { data, error } = await supabaseServer
    .from('deployments')
    .update(params)
    .eq('id', deploymentId)
    .eq('user_id', userId)
    .select();

  if (error) throw error;
  if (!data || data.length === 0) {
    return NextResponse.json({ error: 'Deployment not found' }, { status: 404 });
  }

  return NextResponse.json({ data: data[0] });
}

async function handleGetAnalytics(userId: string, deploymentId: string) {
  // Placeholder for analytics data
  const { data: deployment, error } = await supabaseServer
    .from('deployments')
    .select('*')
    .eq('id', deploymentId)
    .eq('user_id', userId)
    .single();

  if (error) throw error;
  if (!deployment) {
    return NextResponse.json({ error: 'Deployment not found' }, { status: 404 });
  }

  return NextResponse.json({
    data: {
      deployment_id: deploymentId,
      uptime: 99.9,
      requests: 125000,
      bandwidth: 2400,
      errors: 12,
      avg_response_time: 145,
    },
  });
}

async function handleGetLogs(userId: string, deploymentId: string) {
  const { data: deployment, error } = await supabaseServer
    .from('deployments')
    .select('*')
    .eq('id', deploymentId)
    .eq('user_id', userId)
    .single();

  if (error) throw error;
  if (!deployment) {
    return NextResponse.json({ error: 'Deployment not found' }, { status: 404 });
  }

  return NextResponse.json({
    data: {
      deployment_id: deploymentId,
      logs: deployment.logs || '',
    },
  });
}
