import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Row,
  Column,
  Section,
  Text,
} from "@react-email/components";

export type ContactEmailProps = {
  name: string;
  email: string;
  phone: string;
  service: string;
  city?: string;
  message: string;
};

const GOLD = "#C89B2B";
const BLACK = "#0A0A0A";
const STONE = "#A9A3A3";
const MIST = "#C9CCCD";
const IVORY = "#F5F5F3";

const fieldLabel: React.CSSProperties = {
  margin: 0,
  fontSize: 11,
  letterSpacing: "0.16em",
  textTransform: "uppercase",
  color: STONE,
  fontWeight: 600,
};

const fieldValue: React.CSSProperties = {
  margin: "4px 0 0 0",
  fontSize: 15,
  color: BLACK,
  lineHeight: "22px",
};

export default function ContactEmail({
  name,
  email,
  phone,
  service,
  city,
  message,
}: ContactEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>New enquiry from {name} — The Auric Space</Preview>
      <Body
        style={{
          backgroundColor: IVORY,
          color: BLACK,
          fontFamily: "Inter, Arial, sans-serif",
          margin: 0,
          padding: "32px 0",
        }}
      >
        <Container
          style={{
            maxWidth: "600px",
            backgroundColor: "#ffffff",
            border: `1px solid ${MIST}`,
            borderRadius: "16px",
            overflow: "hidden",
            margin: "0 auto",
          }}
        >
          {/* Gold accent bar */}
          <div style={{ height: 6, backgroundColor: GOLD }} />

          <Section style={{ padding: "32px 32px 8px 32px" }}>
            <Text
              style={{
                margin: 0,
                fontSize: 11,
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                color: GOLD,
                fontWeight: 700,
              }}
            >
              The Auric Space
            </Text>
            <Heading
              as="h1"
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "26px",
                margin: "8px 0 0 0",
                color: BLACK,
                lineHeight: "32px",
              }}
            >
              New Enquiry — The Auric Space
            </Heading>
            <Text style={{ color: STONE, marginTop: 6, fontSize: 13 }}>
              A new contact form submission was received from the website.
            </Text>
          </Section>

          <Hr style={{ borderColor: MIST, margin: "24px 32px" }} />

          <Section style={{ padding: "0 32px" }}>
            <Row>
              <Column style={{ width: "50%", paddingRight: 12 }}>
                <Text style={fieldLabel}>Name</Text>
                <Text style={fieldValue}>{name}</Text>
              </Column>
              <Column style={{ width: "50%", paddingLeft: 12 }}>
                <Text style={fieldLabel}>Phone</Text>
                <Text style={fieldValue}>{phone}</Text>
              </Column>
            </Row>

            <div style={{ height: 16 }} />

            <Row>
              <Column style={{ width: "50%", paddingRight: 12 }}>
                <Text style={fieldLabel}>Email</Text>
                <Text style={fieldValue}>{email}</Text>
              </Column>
              <Column style={{ width: "50%", paddingLeft: 12 }}>
                <Text style={fieldLabel}>City</Text>
                <Text style={fieldValue}>{city && city.length > 0 ? city : "—"}</Text>
              </Column>
            </Row>

            <div style={{ height: 16 }} />

            <Row>
              <Column>
                <Text style={fieldLabel}>Service Interested In</Text>
                <Text style={fieldValue}>{service}</Text>
              </Column>
            </Row>
          </Section>

          <Hr style={{ borderColor: MIST, margin: "24px 32px" }} />

          <Section style={{ padding: "0 32px" }}>
            <Text style={fieldLabel}>Message</Text>
            <Text
              style={{
                ...fieldValue,
                whiteSpace: "pre-wrap",
                marginTop: 6,
              }}
            >
              {message}
            </Text>
          </Section>

          <Hr style={{ borderColor: MIST, margin: "24px 32px" }} />

          <Section style={{ padding: "0 32px 28px 32px" }}>
            <Text
              style={{
                color: STONE,
                fontSize: 12,
                margin: 0,
                lineHeight: "18px",
              }}
            >
              Sent from The Auric Space website contact form.
              <br />
              Reply directly to this email to respond to {name}.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
