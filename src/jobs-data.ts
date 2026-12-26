// Private boards data — the ONE file to edit for weekly updates.
// Edit src/jobs-data.json (add leads/deadlines, bump lastUpdated), then
// `npm run build` + commit + push; Netlify auto-deploys. The prerender
// script reads the same JSON, so /jobs/ (jobLeads) and /contests/
// (artDeadlines) HTML stay in sync automatically.
import data from './jobs-data.json';

export interface JobLead {
  title: string;
  company: string;
  location: string;
  pay?: string;
  why: string;
  note?: string;
  url: string;
  dateFound: string; // YYYY-MM-DD
  deadline?: string; // ISO datetime with offset
  deadlineLabel?: string;
}

export interface ArtDeadline {
  name: string;
  org: string;
  detail: string;
  note?: string;
  url: string;
  deadline: string; // ISO datetime with offset
  deadlineLabel: string;
}

export const jobsLastUpdated: string = data.lastUpdated;
export const jobLeads: JobLead[] = data.jobLeads as JobLead[];
export const artDeadlines: ArtDeadline[] = data.artDeadlines as ArtDeadline[];
