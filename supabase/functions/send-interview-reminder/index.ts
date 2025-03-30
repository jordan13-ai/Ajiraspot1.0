import { createClient } from 'npm:@supabase/supabase-js@2.39.7';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

interface ReminderData {
  applicationId: string;
  jobTitle: string;
  companyName: string;
  interviewDate: string;
  interviewType: string;
  interviewLocation?: string;
  applicantEmail: string;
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

    const { data } = await req.json() as { data: ReminderData };
    const {
      applicationId,
      jobTitle,
      companyName,
      interviewDate,
      interviewType,
      interviewLocation,
      applicantEmail,
      applicantName,
    } = data;

    const formattedDate = new Date(interviewDate).toLocaleString('en-US', {
      dateStyle: 'full',
      timeStyle: 'short',
    });

    // Send email reminder
    const { error: emailError } = await supabase.auth.admin.sendEmail(applicantEmail, {
      template: 'interview-reminder',
      template_data: {
        jobTitle,
        companyName,
        interviewDate: formattedDate,
        interviewType,
        interviewLocation,
        applicantName,
      },
    });

    if (emailError) throw emailError;

    // Update reminder status
    const { error: updateError } = await supabase
      .from('job_applications')
      .update({ reminder_sent: true })
      .eq('id', applicationId);

    if (updateError) throw updateError;

    return new Response(
      JSON.stringify({ message: 'Interview reminder sent successfully' }),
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