import React, { FC, useState } from 'react'
import { Form, FormField, FormGroup, RadioButton, TextArea, TextInput } from '@/components'

export type InquirySubject = 'hello' | 'quote';
export type ProjectType = 'Website' | 'Mobile' | 'Other';

export interface ContactFormPayload {
  name: string;
  email: string;
  subject: InquirySubject;
  message?: string;
  projectTypes?: ProjectType[];
  budget?: number;
  projectDescription?: string;
  
}

export interface ContactFormProps {
  initialSubject?: InquirySubject;
  defaultBudget?: number;
  minBudget?: number;
  maxBudget?: number;
  currencySymbol?: string;
  maxMessageLength?: number;
  onSubmit: (payload: ContactFormPayload) => void;
}

const SUBJECT_OPTIONS = [
  { value: 'to say hello', label: 'hello' },
  { value: 'a quote', label: 'quote' }
];

const PROJECT_TYPE_OPTIONS:ProjectType[] = ['Website', 'Mobile', 'Other'];

/**
* @author
* @function @ContactForm
**/

export const ContactForm:FC<ContactFormProps> = ({
  initialSubject = 'hello',
  defaultBudget = 1000,
  minBudget = 500,
  maxBudget = 10000,
  currencySymbol = '$',
  maxMessageLength = 500,
  onSubmit,
}) => {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState<InquirySubject>(initialSubject);
  const [message, setMessage] = useState('');
  const [projectTypes, setProjectTypes] = useState<ProjectType[]>(['Website']);
  const [budget, setBudget] = useState<number>(defaultBudget);
  const [projectDescription, setProjectDescription] = useState('');

  const [submittedAttempt, setSubmittedAttempt] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const isSubmitting = status === 'submitting';

  const handleProjectTypeChange = (type: ProjectType, checked: boolean) => {
    setProjectTypes((prev) => checked ? [...prev, type] : prev.filter((item) => item !== type));
  };

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isNameInvalid = submittedAttempt && !name.trim();
  const isEmailInvalid = submittedAttempt && !isEmailValid;
  const isMessageInvalid = submittedAttempt && subject === 'hello' && !message.trim();
  const isDescInvalid = submittedAttempt && subject === 'quote' && !projectDescription.trim();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedAttempt(true);

    if (!name.trim() || !isEmailValid) return;
    if (subject === 'hello' && !message.trim()) return;
    if (subject === 'quote' && !projectDescription.trim()) return;

    setStatus('submitting');

    const payload: ContactFormPayload =
      subject === 'hello'
        ? { name, email, subject, message }
        : { name, email, subject, projectTypes, budget, projectDescription };

    try {
      await onSubmit(payload);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };



  return (
    <Form 
      title="Contact Form" 
      description="Please fill out the form below to get in touch with us."
      submitLabel="Send Message"
      cancelLabel="Cancel"
      onSubmit={handleSubmit}
      noValidate
      className="contact-form"
    >
      <FormGroup>
        <FormField>
          <TextInput
            id="name"
            type="text"
            labelText="Your Name"
            isRequired
            value={name}
            onChangeInput={setName}
            isDisabled={isSubmitting}
            error={isNameInvalid}
            errorText={isNameInvalid ? 'Name is required.' : undefined}
            placeholder="Enter your name"
          />
          <TextInput
            id="email"
            type="email"
            labelText="Your Email"
            isRequired
            value={email}
            onChangeInput={setEmail}
            isDisabled={isSubmitting}
            error={isEmailInvalid}
            errorText={isEmailInvalid ? 'Email is required.' : undefined}
            placeholder="Enter your email"
          />
          <RadioButton 
            name="subject"
            ariaLabel="Subject: I want"
            options={SUBJECT_OPTIONS} 
            value={subject}
            disabled={isSubmitting}
            onChange={(value) => setSubject(value as InquirySubject)}
          />
        </FormField> 
        <>

          {subject === 'hello' ? (
            <FormField>
              <TextArea
                id="message"
                labelText="Your Message"
                isRequired
                value={message}
                onChangeInput={setMessage}
                isDisabled={isSubmitting}
                error={isMessageInvalid}
                errorText={isMessageInvalid ? 'Message is required.' : undefined}
                placeholder="Write your message here..."
              />
            </FormField>

          ) : (
            <FormField></FormField>
          )}
        </>
            

      </FormGroup>
    </Form>
   )
 }
