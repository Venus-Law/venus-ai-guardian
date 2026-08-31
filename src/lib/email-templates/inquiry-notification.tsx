import React from 'react'
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from '@react-email/components'
import type { TemplateEntry } from './registry'

interface Props {
  name?: string
  email?: string
  company?: string
  serviceArea?: string
  message?: string
}

const Email = ({ name, email, company, serviceArea, message }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>{`New inquiry from ${name || 'a website visitor'}`}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={eyebrow}>Venus AI Consulting</Text>
        <Heading style={heading}>New website inquiry</Heading>
        <Section style={card}>
          <Text style={row}>
            <span style={label}>Name</span>
            <br />
            {name || 'Not provided'}
          </Text>
          <Text style={row}>
            <span style={label}>Email</span>
            <br />
            {email || 'Not provided'}
          </Text>
          <Text style={row}>
            <span style={label}>Company</span>
            <br />
            {company || 'Not provided'}
          </Text>
          <Text style={row}>
            <span style={label}>Service area</span>
            <br />
            {serviceArea || 'Not specified'}
          </Text>
        </Section>
        <Hr style={hr} />
        <Text style={label}>Message</Text>
        <Text style={body}>{message || 'No message provided.'}</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: (data: Record<string, any>) =>
    `New inquiry: ${data['serviceArea'] || 'General'} — ${data['name'] || 'Website visitor'}`,
  displayName: 'Inquiry notification (internal)',
  previewData: {
    name: 'Jane Rivera',
    email: 'jane@acme.com',
    company: 'Acme Robotics',
    serviceArea: 'AI Governance',
    message: 'We are deploying an internal LLM assistant and need a governance review.',
  },
  to: 'mthorner@venusaiconsulting.com',
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Helvetica, Arial, sans-serif' }
const container = { padding: '28px 24px', maxWidth: '580px' }
const eyebrow = {
  color: '#5b6b82',
  fontSize: '12px',
  letterSpacing: '1.5px',
  textTransform: 'uppercase' as const,
  margin: '0 0 6px',
}
const heading = { color: '#0f2540', fontSize: '24px', margin: '0 0 20px' }
const card = {
  backgroundColor: '#f5f7fa',
  borderRadius: '8px',
  padding: '16px 18px',
}
const row = { color: '#0f2540', fontSize: '14px', margin: '0 0 12px' }
const label = {
  color: '#5b6b82',
  fontSize: '11px',
  letterSpacing: '1px',
  textTransform: 'uppercase' as const,
}
const hr = { borderColor: '#e2e8f0', margin: '24px 0 16px' }
const body = { color: '#0f2540', fontSize: '15px', lineHeight: '24px', whiteSpace: 'pre-wrap' as const }
