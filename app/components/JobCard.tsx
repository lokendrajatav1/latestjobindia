type Job = {
  id: string;
  title: string;
  company: string;
  location?: string;
  salary?: string;
  datePosted?: string;
  description?: string;
  applyLink?: string;
};

export default function JobCard({ job }: { job: Job }) {
  return (
    <article className="border rounded-md p-4 shadow-sm hover:shadow-md transition">
      <header className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-semibold">{job.title}</h2>
          <p className="text-sm text-gray-600">{job.company}</p>
        </div>
        <div className="text-right text-sm text-gray-500">
          {job.location && <div>{job.location}</div>}
          {job.salary && <div>{job.salary}</div>}
        </div>
      </header>

      {job.description && (
        <p className="mt-3 text-sm text-gray-700">{job.description}</p>
      )}

      <footer className="mt-4 flex items-center justify-between text-xs text-gray-500">
        <span>{job.datePosted ?? "Posted recently"}</span>
        {job.applyLink ? (
          <a
            className="text-blue-600 hover:underline"
            href={job.applyLink}
            target="_blank"
            rel="noreferrer"
          >
            Apply
          </a>
        ) : (
          <span className="italic">No application link</span>
        )}
      </footer>
    </article>
  );
}
