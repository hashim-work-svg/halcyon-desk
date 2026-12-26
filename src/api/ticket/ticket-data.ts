import { TicketType } from 'src/types/apps/ticket';
import { http, HttpResponse } from 'msw';

import userImg2 from '@/assets/images/profile/user-2.png';
import userImg3 from '@/assets/images/profile/user-3.png';
import userImg4 from '@/assets/images/profile/user-4.png';
import userImg5 from '@/assets/images/profile/user-5.png';
import userImg6 from '@/assets/images/profile/user-6.png';
import userImg7 from '@/assets/images/profile/user-7.png';
import userImg8 from '@/assets/images/profile/user-8.png';
import userImg10 from '@/assets/images/profile/user-10.png';

let TicketData: TicketType[] = [
  {
    Id: 1,
    ticketTitle: 'SSO SAML assertion fails for EU-West enterprise tenant',
    ticketDescription:
      'Customer reported intermittent InvalidSignature responses after rotating their Okta IdP certificate earlier this morning.',
    Status: 'Closed',
    Label: 'error',
    thumb: userImg10,
    AgentName: 'Liam',
    Date: new Date('2026-12-20T09:15:00Z'),
    deleted: false,
  },
  {
    Id: 2,
    ticketTitle: 'Webhook delivery latency spike on billing events',
    ticketDescription:
      'Outbox worker queue in us-east-1 showed a 42s delay between invoice.paid generation and customer endpoint delivery.',
    Status: 'Pending',
    Label: 'warning',
    thumb: userImg2,
    AgentName: 'Steve',
    Date: new Date('2026-12-20T09:15:00Z'),
    deleted: false,
  },
  {
    Id: 3,
    ticketTitle: 'Enable custom SLA escalation rule for Tier 2 queue',
    ticketDescription:
      'Requesting automated Slack paging when P1 enterprise tickets remain unassigned for more than 10 minutes.',
    Status: 'Open',
    Label: 'success',
    thumb: userImg3,
    AgentName: 'Jack',
    Date: new Date('2026-12-20T09:15:00Z'),
    deleted: false,
  },
  {
    Id: 4,
    ticketTitle: 'Export monthly CSAT survey CSV returns empty header',
    ticketDescription:
      'Operations lead tried exporting Q4 satisfaction scores filtered by EMEA region and received zero columns.',
    Status: 'Closed',
    Label: 'error',
    thumb: userImg4,
    AgentName: 'Steve',
    Date: new Date('2026-12-20T09:15:00Z'),
    deleted: false,
  },
  {
    Id: 5,
    ticketTitle: 'Increase API rate limit for automated ticket sync',
    ticketDescription:
      'Northstar Cloud needs 500 req/min burst capacity for their Zendesk migration batch import job.',
    Status: 'Closed',
    Label: 'error',
    thumb: userImg5,
    AgentName: 'Liam',
    Date: new Date('2026-12-20T09:15:00Z'),
    deleted: false,
  },
  {
    Id: 6,
    ticketTitle: 'Duplicate seat count after SCIM directory resync',
    ticketDescription:
      'Deprovisioned contractor accounts briefly reappeared as active agents during the nightly Azure AD reconciliation.',
    Status: 'Pending',
    Label: 'warning',
    thumb: userImg6,
    AgentName: 'Jack',
    Date: new Date('2026-12-20T09:15:00Z'),
    deleted: false,
  },
  {
    Id: 7,
    ticketTitle: 'Add read-only RBAC role for executive auditors',
    ticketDescription:
      'Compliance team requested dashboard visibility into ticket metrics without permission to edit or delete records.',
    Status: 'Open',
    Label: 'success',
    thumb: userImg7,
    AgentName: 'Steve',
    Date: new Date('2026-12-20T09:15:00Z'),
    deleted: false,
  },
  {
    Id: 8,
    ticketTitle: 'Update billing contact email on annual renewal invoice',
    ticketDescription:
      'Finance requested PDF invoice #INV-2026-4418 be reissued to accounts-payable@kestrelcloud.io.',
    Status: 'Closed',
    Label: 'error',
    thumb: userImg8,
    AgentName: 'John',
    Date: new Date('2026-12-20T09:15:00Z'),
    deleted: false,
  },
];

export const TicketHandlers = [
  http.get('/api/data/ticket/TicketData', () => {
    try {
      return HttpResponse.json({ status: 200, msg: 'Success', data: TicketData });
    } catch (error) {
      return HttpResponse.json({
        status: 400,
        msg: 'Internal server error',
        error,
      });
    }
  }),

  http.delete('/api/data/ticket/delete', async ({ request }) => {
    try {
      const { id } = (await request.json()) as { id: string | number };
      const remainingTickets = TicketData.filter((ticket) => ticket.Id !== id);
      TicketData = remainingTickets;
      return HttpResponse.json({ status: 200, msg: 'Success', data: TicketData });
    } catch (error) {
      return HttpResponse.json({
        status: 400,
        msg: 'Internal server error',
        error,
      });
    }
  }),

  http.post('/api/data/ticket/add', async ({ request }) => {
    try {
      const newTicket = (await request.json()) as TicketType;
      TicketData.push(newTicket);
      return HttpResponse.json({ status: 200, msg: 'Success', data: TicketData });
    } catch (error) {
      return HttpResponse.json({
        status: 400,
        msg: 'Internal server error',
        error,
      });
    }
  }),
];
