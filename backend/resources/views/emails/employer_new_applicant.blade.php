<p>You have a new applicant for <strong>{{ $application->job->title }}</strong>.</p>
<ul>
  <li>Name: {{ $application->full_name }}</li>
  <li>Email: {{ $application->email }}</li>
  <li>Phone: {{ $application->phone }}</li>
  <li>Cover Letter: {{ Str::limit($application->cover_letter, 200) }}</li>
  <li>CV: {{ $application->cv_path ? url(Storage::url($application->cv_path)) : 'N/A' }}</li>
  </ul>
