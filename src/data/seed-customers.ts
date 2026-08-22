import { Customer } from '../types/customer';

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: "cust-1",
    name: "Eleanor Henderson",
    title: "Marketing Director",
    email: "eleanor.h@innovatesolutions.com",
    phone: "+1 (555) 234-5678",
    company: "Innovate Solutions Inc.",
    status: "Active",
    dealValue: 45000,
    owner: "Sarah Chen",
    lastContactDate: "2023-10-14",
    createdAt: "2022-01-10",
    notes: "Met at TechCrunch Disrupt. Discussed Q4 marketing campaign. Sent proposal. Very engaged. Next meeting scheduled for Oct 20th."
  },
  {
    id: "cust-2",
    name: "John Doe",
    title: "Senior Product Manager",
    email: "john.doe@acmecorp.com",
    phone: "+1 (555) 123-4567",
    company: "Acme Corp",
    status: "Active",
    dealValue: 82000,
    owner: "Alex Morgan",
    lastContactDate: "2023-10-15",
    createdAt: "2022-03-14",
    notes: "Interested in enterprise upgrade. Follow up on compliance checklist next week."
  },
  {
    id: "cust-3",
    name: "Alice Green",
    title: "Chief Operations Officer",
    email: "alicegreen@gmail.com",
    phone: "+1 (374) 748-3877",
    company: "Acme Corp",
    status: "Active",
    dealValue: 62000,
    owner: "Sarah Chen",
    lastContactDate: "2023-11-03",
    createdAt: "2023-02-01",
    notes: "Approved pilot project budget. Onboarding team scheduled for mid-November."
  },
  {
    id: "cust-4",
    name: "Bob Ross",
    title: "Lead Visual Designer",
    email: "bobross.art@gmail.com",
    phone: "+1 (374) 655-2469",
    company: "Globex",
    status: "Active",
    dealValue: 28000,
    owner: "Alex Morgan",
    lastContactDate: "2023-11-03",
    createdAt: "2023-04-12",
    notes: "Reviewed design system integration. Requested custom branding assets."
  },
  {
    id: "cust-5",
    name: "Charlie Davis",
    title: "VP of Engineering",
    email: "charliedavis@starkindustries.com",
    phone: "+1 (373) 844-9576",
    company: "Stark Industries",
    status: "Prospect",
    dealValue: 120000,
    owner: "Sarah Chen",
    lastContactDate: "2023-11-03",
    createdAt: "2023-05-20",
    notes: "Evaluating security compliance and API throughput limits."
  },
  {
    id: "cust-6",
    name: "Earon Ross",
    title: "Infrastructure Lead",
    email: "boaribonen@gmail.com",
    phone: "+1 (374) 683-2621",
    company: "Acme Corp",
    status: "Inactive",
    dealValue: 15000,
    owner: "Alex Morgan",
    lastContactDate: "2023-11-03",
    createdAt: "2022-08-19",
    notes: "Account paused due to internal restructuring. Re-engage in Q1."
  },
  {
    id: "cust-7",
    name: "John Ross",
    title: "Procurement Manager",
    email: "alicextob@gmail.com",
    phone: "+1 (373) 833-5220",
    company: "Globex",
    status: "Lead",
    dealValue: 35000,
    owner: "Sarah Chen",
    lastContactDate: "2023-11-03",
    createdAt: "2023-09-05",
    notes: "Requested quote for 50 seats. Sent pricing breakdown."
  },
  {
    id: "cust-8",
    name: "Bolo Ross",
    title: "Director of IT",
    email: "alicendavis@gmail.com",
    phone: "+1 (373) 632-2337",
    company: "Stark Industries",
    status: "Lead",
    dealValue: 95000,
    owner: "Alex Morgan",
    lastContactDate: "2023-11-03",
    createdAt: "2023-07-22",
    notes: "Attended product demo webinar. High interest in cloud sync."
  },
  {
    id: "cust-9",
    name: "Sophia Martinez",
    title: "Head of People",
    email: "sophia.m@wayneenterprises.com",
    phone: "+1 (555) 987-6543",
    company: "Wayne Enterprises",
    status: "Active",
    dealValue: 110000,
    owner: "Sarah Chen",
    lastContactDate: "2023-12-01",
    createdAt: "2023-01-15",
    notes: "Expanded contract for 200 HR employees. Next review in 6 months."
  },
  {
    id: "cust-10",
    name: "David Kim",
    title: "CTO",
    email: "david.kim@cyberdyne.io",
    phone: "+1 (555) 345-6789",
    company: "Cyberdyne Systems",
    status: "Prospect",
    dealValue: 250000,
    owner: "Alex Morgan",
    lastContactDate: "2023-12-15",
    createdAt: "2023-03-30",
    notes: "In discussions for multi-year enterprise license."
  },
  {
    id: "cust-11",
    name: "Priya Patel",
    title: "Product Manager",
    email: "priya@hooli.com",
    phone: "+1 (555) 789-0123",
    company: "Hooli",
    status: "Active",
    dealValue: 55000,
    owner: "Sarah Chen",
    lastContactDate: "2023-12-20",
    createdAt: "2023-06-10",
    notes: "Requested feature integration for Webhooks."
  },
  {
    id: "cust-12",
    name: "Marcus Vance",
    title: "VP of Sales",
    email: "marcus.vance@piedpiper.io",
    phone: "+1 (555) 678-9012",
    company: "Pied Piper",
    status: "Active",
    dealValue: 75000,
    owner: "Alex Morgan",
    lastContactDate: "2024-01-05",
    createdAt: "2023-08-01",
    notes: "Renewed annual subscription with 20% seat expansion."
  },
  {
    id: "cust-13",
    name: "Emily Watson",
    title: "Chief Risk Officer",
    email: "emily.w@umbrella.com",
    phone: "+1 (555) 432-1098",
    company: "Umbrella Corp",
    status: "Archive",
    dealValue: 18000,
    owner: "Sarah Chen",
    lastContactDate: "2023-08-15",
    createdAt: "2022-05-11",
    notes: "Archived due to non-renewal."
  },
  {
    id: "cust-14",
    name: "Gavin Belson",
    title: "CEO",
    email: "gavin@hooli.com",
    phone: "+1 (555) 888-9999",
    company: "Hooli",
    status: "Inactive",
    dealValue: 300000,
    owner: "Alex Morgan",
    lastContactDate: "2023-09-10",
    createdAt: "2022-11-20",
    notes: "Contract renegotiation stalled."
  },
  {
    id: "cust-15",
    name: "Richard Hendricks",
    title: "Founder & CEO",
    email: "richard@piedpiper.io",
    phone: "+1 (555) 111-2222",
    company: "Pied Piper",
    status: "Active",
    dealValue: 88000,
    owner: "Sarah Chen",
    lastContactDate: "2024-01-12",
    createdAt: "2023-02-14",
    notes: "Great feedback on compressions API sync speed."
  }
];

// Dynamically generate extra 40 realistic customers so total count is ~55+ for solid pagination testing
const extraCompanies = ["Acme Corp", "Innovate Solutions Inc.", "Stark Industries", "Globex", "Wayne Enterprises", "Cyberdyne Systems", "Hooli", "Pied Piper", "Initech", "Massive Dynamic"];
const extraStatuses: Array<Customer["status"]> = ["Active", "Inactive", "Prospect", "Lead", "Archive"];
const extraOwners = ["Sarah Chen", "Alex Morgan", "Jordan Lee"];

for (let i = 16; i <= 60; i++) {
  const comp = extraCompanies[i % extraCompanies.length];
  const stat = extraStatuses[i % extraStatuses.length];
  const own = extraOwners[i % extraOwners.length];
  const month = (i % 12 + 1).toString().padStart(2, '0');
  const day = (i % 28 + 1).toString().padStart(2, '0');
  
  INITIAL_CUSTOMERS.push({
    id: `cust-${i}`,
    name: `Customer ${i} ${['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis'][i % 8]}`,
    title: `Role ${i % 5 + 1}`,
    email: `customer${i}@${comp.toLowerCase().replace(/[^a-z]/g, '')}.com`,
    phone: `+1 (${300 + (i % 700)}) ${100 + (i * 13) % 899}-${1000 + (i * 37) % 8999}`,
    company: comp,
    status: stat,
    dealValue: 15000 + (i * 3500) % 150000,
    owner: own,
    lastContactDate: `2023-${month}-${day}`,
    createdAt: `2022-${month}-${day}`,
    notes: `Notes for customer ${i} regarding CRM integration and service satisfaction.`
  });
}
