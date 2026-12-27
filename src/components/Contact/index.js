import React from 'react'
import styled from 'styled-components'
import emailjs from '@emailjs/browser';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import { Bio } from '../../data/constants';

const Container = styled.div`
display: flex;
flex-direction: column;
justify-content: center;
position: relative;
z-index: 1;
align-items: center;
@media (max-width: 960px) {
    padding: 0px;
}
`

const Wrapper = styled.div`
position: relative;
display: flex;
justify-content: space-between;
align-items: center;
flex-direction: column;
width: 100%;
max-width: 1350px;
padding: 0px 0px 80px 0px;
gap: 12px;
@media (max-width: 960px) {
    flex-direction: column;
}
`

const Title = styled.div`
font-size: 42px;
text-align: center;
font-weight: 600;
margin-top: 20px;
  color: ${({ theme }) => theme.text_primary};
  @media (max-width: 768px) {
      margin-top: 12px;
      font-size: 32px;
  }
`;

const Desc = styled.div`
    font-size: 18px;
    text-align: center;
    max-width: 600px;
    color: ${({ theme }) => theme.text_secondary};
    @media (max-width: 768px) {
        margin-top: 12px;
        font-size: 16px;
    }
`;


const ContactForm = styled.form`
  width: 95%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => theme.card};
  padding: 32px;
  border-radius: 16px;
  box-shadow: rgba(23, 92, 230, 0.15) 0px 4px 24px;
  margin-top: 28px;
  gap: 12px;
`

const ContactTitle = styled.h3`
  font-size: 24px;
  margin-bottom: 6px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  margin-top: 0;
`

const ContactInput = styled.input`
  flex: 1;
  background-color: transparent;
  border: 1px solid ${({ theme }) => theme.text_secondary};
  outline: none;
  font-size: 18px;
  color: ${({ theme }) => theme.text_primary};
  border-radius: 12px;
  padding: 12px 16px;
  &:focus {
    border: 1px solid ${({ theme }) => theme.primary};
  }
`

const ContactInputMessage = styled.textarea`
  flex: 1;
  background-color: transparent;
  border: 1px solid ${({ theme }) => theme.text_secondary};
  outline: none;
  font-size: 18px;
  color: ${({ theme }) => theme.text_primary};
  border-radius: 12px;
  padding: 12px 16px;
  &:focus {
    border: 1px solid ${({ theme }) => theme.primary};
  }
`

const SubmitButton = styled.button`
  width: 100%;
  padding: 13px 16px;
  margin-top: 2px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(225deg, #8000ff 0%, #d000ff 100%);
  color: ${({ theme }) => theme.white};
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: filter 180ms ease, opacity 180ms ease;

  &:hover:not(:disabled) {
    filter: brightness(1.12);
  }

  &:disabled {
    opacity: 0.65;
    cursor: wait;
  }
`

const Contact = () => {
  const [isSending, setIsSending] = React.useState(false);
  const [notification, setNotification] = React.useState({
    open: false,
    severity: 'success',
    message: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setIsSending(true);

    try {
      await emailjs.sendForm(
        'service_7etmkel',
        'template_gai3i2b',
        form,
        'oo4F3U-0RCPwS9LCJ'
      );
      form.reset();
      setNotification({
        open: true,
        severity: 'success',
        message: 'Your message was sent successfully. Thank you for reaching out!',
      });
    } catch (error) {
      console.error('Contact form submission failed:', error);
      setNotification({
        open: true,
        severity: 'error',
        message: `Message could not be sent. Please email ${Bio.email} directly.`,
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <Container>
      <Wrapper>
        <Title>Contact</Title>
        <Desc>Feel free to reach out to me for any questions or opportunities!</Desc>
        <ContactForm onSubmit={handleSubmit}>
          <ContactTitle>Email Me 🚀</ContactTitle>
          <ContactInput
            type="email"
            placeholder="Your Email"
            aria-label="Your email"
            autoComplete="email"
            name="from_email"
            required
          />
          <ContactInput
            type="text"
            placeholder="Your Name"
            aria-label="Your name"
            autoComplete="name"
            name="from_name"
            required
          />
          <ContactInput
            type="text"
            placeholder="Subject"
            aria-label="Subject"
            name="subject"
            required
          />
          <ContactInputMessage
            placeholder="Message"
            aria-label="Message"
            rows="4"
            name="message"
            required
          />
          <SubmitButton type="submit" disabled={isSending} aria-busy={isSending}>
            {isSending ? 'Sending…' : 'Send message'}
          </SubmitButton>
        </ContactForm>
        <Snackbar
          open={notification.open}
          autoHideDuration={6000}
          onClose={() => setNotification((current) => ({ ...current, open: false }))}
        >
          <Alert
            severity={notification.severity}
            variant="filled"
            onClose={() => setNotification((current) => ({ ...current, open: false }))}
          >
            {notification.message}
          </Alert>
        </Snackbar>
      </Wrapper>
    </Container>
  )
}

export default Contact