import { createClient } from 'npm:@supabase/supabase-js@2.39.7';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

interface EmailData {
  to: string;
  jobTitle: string;
  companyName: string;
  interviewDate: string;
  applicantName: string;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const { data } = await req.json() as { data: EmailData };
    const { to, jobTitle, companyName, interviewDate, applicantName } = data;

    const formattedDate = new Date(interviewDate).toLocaleString('en-US', {
      dateStyle: 'full',
      timeStyle: 'short',
    });

    const { error: emailError } = await supabase.auth.admin.sendEmail(to, {
      template: 'interview-scheduled',
      template_data: {
        jobTitle,
        companyName,
        interviewDate: formattedDate,
        applicantName,
      },
    });

    if (emailError) throw emailError;

    return new Response(
      JSON.stringify({ message: 'Interview notification sent successfully' }),
      {
        headers: {
          'Content-Type': 'application/json',
          ...corsHeaders,
        },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 400,
        headers: {
          'Content-Type': 'application/json',
          ...corsHeaders,
        },
      }
    );
  }
});