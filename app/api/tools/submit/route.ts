import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, website_url, category, description } = body;

    if (!name || !website_url || !category || !description) {
      return NextResponse.json(
        { error: 'Missing required submission fields.' },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from('tool_submissions')
      .insert([
        {
          name: name.trim(),
          website_url: website_url.trim(),
          category: category.trim(),
          description: description.trim(),
          status: 'pending',
        },
      ])
      .select('id')
      .single();

    if (error) {
      console.error('Supabase error saving submission:', error);
      return NextResponse.json(
        { error: 'Failed to record tool submission in database.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, submissionId: data.id });
  } catch (err: any) {
    console.error('Submission route error:', err);
    return NextResponse.json(
      { error: 'Internal server error processing tool submission.' },
      { status: 500 }
    );
  }
}