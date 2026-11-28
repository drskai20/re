/**
 * WhatsApp Business API Integration Service
 * Handles message queuing, template selection, and status tracking.
 */

export type MessageStatus = 'pending' | 'sent' | 'delivered' | 'failed';

export interface WhatsAppMessage {
  id: string;
  templateId: string;
  recipient: string;
  status: MessageStatus;
  timestamp: Date;
}

/**
 * Sends a pre-defined template to a specific phone number.
 * Currently simulates the WhatsApp Business API response.
 */
export async function sendTemplateMessage(templateId: string, phoneNumber: string): Promise<WhatsAppMessage> {
  console.log(`Sending template ${templateId} to ${phoneNumber}...`);

  // Simulate API latency
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Simulate a successful send
  return {
    id: Math.random().toString(36).substr(2, 9),
    templateId,
    recipient: phoneNumber,
    status: 'sent',
    timestamp: new Date()
  };
}

/**
 * Helper to find a template by its title (useful for the Quick Action buttons)
 */
export function findTemplateByTitle(title: string) {
  // This will eventually hit the DB
  const mockTemplates = [
    { id: '1', title: 'Welcome/Introduction', content: 'Hello! Thank you for inquiring...', category: 'New Lead' },
    { id: '2', title: 'Site Visit Confirmation', content: 'Hi! Your visit... is confirmed.', category: 'Scheduled' }
  ];
  return mockTemplates.find(t => t.title === title);
}
