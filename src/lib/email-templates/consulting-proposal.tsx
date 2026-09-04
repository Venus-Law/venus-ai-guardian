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
  recipientName?: string
  title?: string
  feeStructure?: string
  message?: string
  body?: string
}

const Email = ({ recipientName, title, feeStructure, message, body }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>{title || 'Consulting proposal from Venus AI Consulting'}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={eyebrow}>Venus AI Consulting</Text>
        <Heading style={heading}>{title || 'Consulting proposal'}</Heading>
        <Text style={paragraph}>
          {recipientName ? `Hello ${recipientName},` : 'Hello,'}
        </Text>
        {message ? <Text style={paragraph}>{message}</Text> : null}
        {feeStructure ? (
          <Text style={meta}>Proposed fee structure: {feeStructure}</Text>
        ) : null}
        <Hr style={rule} />
        <Section>
          <Text style={proposal}>{body || ''}</Text>
        </Section>
        <Hr style={rule} />
        <Text style={footer}>
          Venus AI and Data Protection Legal Consultants, LLC · Silicon Valley, CA
        </Text>
        <Text style={footer}>
          The information in this proposal does not constitute legal advice, including work
          performed by our expert consultants. Please consult with our legal partners or your own
          counsel if you require the services of an attorney.
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: (data: Record<string, any>) =>
    data['title'] ? `${data['title']} — Venus AI Consulting` : 'Consulting proposal — Venus AI Consulting',
  displayName: 'Consulting proposal',
  previewData: {
    recipientName: 'Jordan Lee',
    title: 'AI governance program proposal',
    feeStructure: 'Flat Fee Per Matter',
    message: 'Thank you for the conversation last week. Our proposal is below.',
    body: '## Overview\n\nA short sample proposal body.',
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, Helvetica, sans-serif' }
const container = { padding: '28px 28px 40px', maxWidth: '640px' }
const eyebrow = {
  color: '#D4AF37',
  fontSize: '12px',
  letterSpacing: '1.5px',
  textTransform: 'uppercase' as const,
  margin: '0 0 8px',
}
const heading = { color: '#0B1D33', fontSize: '24px', margin: '0 0 16px' }
const paragraph = { color: '#1f2937', fontSize: '15px', lineHeight: '24px', margin: '0 0 12px' }
const meta = { color: '#112E4C', fontSize: '14px', fontWeight: 600, margin: '8px 0 0' }
const proposal = {
  color: '#1f2937',
  fontSize: '14px',
  lineHeight: '23px',
  whiteSpace: 'pre-wrap' as const,
  margin: '0',
}
const rule = { borderColor: '#E6E8EB', margin: '20px 0' }
const footer = { color: '#6b7280', fontSize: '12px', lineHeight: '18px', margin: '0 0 8px' }
