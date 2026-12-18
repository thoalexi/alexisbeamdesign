import * as React from 'react'
import { Body, Container, Head, Heading, Hr, Html, Preview, Section, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'

interface Props {
  name?: string
  email?: string
  service?: string
  websiteUrl?: string
  message?: string
}

const Row = ({ label, value }: { label: string; value?: string | undefined }) => (
  <Section style={{ margin: '0 0 14px' }}>
    <Text style={labelStyle}>{label}</Text>
    <Text style={valueStyle}>{value || 'Not provided'}</Text>
  </Section>
)

const Email = ({ name, email, service, websiteUrl, message }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>Your inquiry has been received. Here’s a copy of what you submitted.</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={brand}>alexis beam design<span style={{ color: '#C88E76' }}>.</span></Text>
        <Heading style={h1}>I’ve received your inquiry.</Heading>
        <Text style={bodyText}>Hi {name || 'there'},</Text>
        <Text style={bodyText}>
          Thanks for reaching out. I will reach out within 24 hours to discuss next steps.
        </Text>
        <Hr style={hr} />
        <Heading as="h2" style={h2}>A copy of your inquiry</Heading>
        <Row label="Name" value={name} />
        <Row label="Email" value={email} />
        <Row label="Service" value={service} />
        <Row label="Existing website" value={websiteUrl} />
        <Text style={labelStyle}>Message</Text>
        <Text style={{ ...valueStyle, whiteSpace: 'pre-wrap' }}>{message || 'Not provided'}</Text>
        <Hr style={hr} />
        <Text style={foot}>If you need to add or correct anything, reply to this email.</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: 'Your inquiry has been received',
  displayName: 'Inquiry confirmation',
  previewData: {
    name: 'Jane Doe',
    email: 'jane@example.com',
    service: 'Website Redesign',
    websiteUrl: 'https://example.com/',
    message: 'Hi Alexis, I would love to talk about refreshing our website.',
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, Helvetica, sans-serif', color: '#252525' }
const container = { padding: '32px 28px', maxWidth: '560px' }
const brand = { fontFamily: 'Georgia, serif', fontSize: '20px', margin: '0 0 24px' }
const h1 = { fontFamily: 'Georgia, serif', fontSize: '28px', fontWeight: 400, lineHeight: '1.25', margin: '0 0 20px' }
const h2 = { fontFamily: 'Georgia, serif', fontSize: '20px', fontWeight: 400, margin: '0 0 18px' }
const bodyText = { fontSize: '15px', lineHeight: '1.6', margin: '0 0 14px' }
const hr = { borderColor: '#EFECE5', margin: '24px 0' }
const labelStyle = { fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' as const, color: '#547780', margin: '0 0 4px' }
const valueStyle = { fontSize: '15px', lineHeight: '1.5', overflowWrap: 'break-word' as const, margin: 0 }
const foot = { fontSize: '13px', lineHeight: '1.5', color: '#6b6b6b', margin: 0 }
