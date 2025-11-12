

import JobCard from "./components/JobCard";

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

const jobs: Job[] = [
  {
    id: "1",
    title: "Front-end Developer",
    company: "Example Tech Pvt Ltd",
    location: "Remote / India",
    salary: "₹40,000 - ₹70,000",
    datePosted: "2 days ago",
    description:
      "Looking for a React/Next.js developer with experience in TypeScript and Tailwind CSS.",
    applyLink: "https://example.com/apply/1",
  },
  {
    id: "2",
    title: "Backend Engineer",
    company: "Acme Solutions",
    location: "Bengaluru, Karnataka",
    salary: "₹60,000 - ₹120,000",
    datePosted: "1 week ago",
    description: "Node.js / Express / PostgreSQL experience preferred.",
    applyLink: "https://example.com/apply/2",
  },
  {
    id: "3",
    title: "UI/UX Designer",
    company: "Creative Co",
    location: "Hyderabad",
    datePosted: "3 days ago",
    description: "Strong Figma portfolio and interaction design skills.",
  },
];

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <main>
        <h1 className="text-2xl font-bold mb-4">Welcome to LatestJobIndia</h1>

        <section className="grid gap-4">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </section>
      </main>
    </div>
  );
}
