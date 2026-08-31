import React from 'react'
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Text,
} from '@react-email/components'
import type { TemplateEntry } from './registry'

interface Props {
  name?: string
  serviceArea?: string
  message?: string
}

const Email = ({ name, serviceArea, message }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>We received your inquiry — Venus AI Consulting</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={eyebrow}>Venus AI and Data Protection Legal Consultants</Text>
        <Heading style={heading}>Thank you for reaching out</Heading>
        <Text style={body}>
          {name ? `Hi ${name},` : 'Hello,'}
        </Text>
        <Text style={body}>
          We received your inquiry{serviceArea ? ` about ${serviceArea}` : ''} and a member of our
          team will follow up shortly. If your matter is time-sensitive, you can reach us directly
          at mthorner@venusaiconsulting.com or +1 (224) 830-3120.
        </Text>
        {message ? (
          <>
            <Hr style={hr} />
            <Text style={label}>Your message</Text>
            <Text style={quote}>{message}</Text>
          </>
        ) : null}
        <Hr style={hr} />
        <Text style={fine}>
          This message is for general information only and does not constitute legal advice or
          create a professional engagement.
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: 'We received your inquiry — Venus AI Consulting',
  displayName: 'Inquiry confirmation',
  previewData: {
    name: 'Jane Rivera',
    serviceArea: 'AI Governance',
    message: 'We are deploying an internal LLM assistant and need a governance review.',
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Helvetica, Arial, sans-serif' }
const container = { padding: '28px 24px', maxWidth: '580px' }
const eyebrow = {
  color: '#5b6b82',
  fontSize: '12px',
  letterSpacing: '1.2px',
  textTransform: 'uppercase' as const,
  margin: '0 0 6px',
}
const heading = { color: '#0f2540', fontSize: '24px', margin: '0 0 18px' }
const body = { color: '#0f2540', fontSize: '15px', lineHeight: '24px', margin: '0 0 14px' }
const label = {
  color: '#5b6b82',
  fontSize: '11px',
  letterSpacing: '1px',
  textTransform: 'uppercase' as const,
  margin: '0 0 6px',
}
const quote = {
  color: '#0f2540',
  fontSize: '14px',
  lineHeight: '22px',
  backgroundColor: '#f5f7fa',
  borderRadius: '8px',
  padding: '14px 16px',
  whiteSpace: 'pre-wrap' as const,
}
const hr = { borderColor: '#e2e8f0', margin: '22px 0 16px' }
const fine = { color: '#5b6b82', fontSize: '12px', lineHeight: '18px' }
