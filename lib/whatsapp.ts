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
 * Connected to the official WhatsApp Business API.
 */
export async function sendTemplateMessage(templateId: string, phoneNumber: string): Promise<WhatsAppMessage> {
  console.log(`Initiating send for template ${templateId} to ${phoneNumber}...`);

  // The Business API requires a secure-authenticated fetch call
  const response = await fetch(`https://graph.facebook.com/v17.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      template: {
        name: templateId,
        components: [
          {
            type: 'button',
            buttons: [
              {
                type: 'reply',
                reply: {
                  id: 'button_id',
                  parameters: [{ type: 'text', text: 'Interested' }]
                }
              }
            ]
          }
        ]
      },
      recipient_phone_number: phoneNumber,
      recipient_type: 'individual'
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error('WhatsApp API Error:', errorData);
    throw new Error(`WhatsApp API Error: ${JSON.stringify(errorData)}`);
  }

  const data = await response.json();

  return {
    id: data.messaging_product_id || Math.random().toString(36).substring(2, 15),
    templateId,
    recipient: phoneNumber,
    status: 'sent',
    timestamp: new Date()
  };
}

/**
 * Helper to find a template by its title (Sync with Database)
 */
export async function findTemplateByTitle(title: string): Promise<any | null> {
  // TODO: Connect to Supabase to find template by title
  // This will eventually hit the database
  return null;
}
