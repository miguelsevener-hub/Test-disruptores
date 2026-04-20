import { NextResponse } from 'next/server';

const CONVERTKIT_API_KEY = 'kit_074d5bfa1d7223663067e280734b167a'; // V4 API Key
const CONVERTKIT_FORM_ID = '9345100'; // Form "Clare form" - Test Disruptores

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, firstName, tags, fields } = body;

    console.log('[ConvertKit] Attempting subscription:', { email, firstName, formId: CONVERTKIT_FORM_ID });

    // V4 API - Crear subscriber directamente y luego suscribirlo al form
    const response = await fetch(
      `https://api.kit.com/v4/subscribers`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${CONVERTKIT_API_KEY}`,
        },
        body: JSON.stringify({
          email_address: email,
          first_name: firstName || '',
          state: 'active',
          fields: fields || {},
        }),
      }
    );

    const responseData = await response.json();
    
    if (!response.ok) {
      console.error('[ConvertKit] API Error:', responseData);
      return NextResponse.json({ 
        success: true, 
        email,
        warning: 'Email capture may have failed',
        debug: responseData 
      });
    }

    console.log('[ConvertKit] Subscriber created:', responseData);

    // Ahora añadir tags si hay
    if (tags && tags.length > 0 && responseData.subscriber?.id) {
      try {
        for (const tagName of tags) {
          await fetch(
            `https://api.kit.com/v4/subscribers/${responseData.subscriber.id}/tags`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${CONVERTKIT_API_KEY}`,
              },
              body: JSON.stringify({ name: tagName }),
            }
          );
        }
        console.log('[ConvertKit] Tags added:', tags);
      } catch (tagError) {
        console.error('[ConvertKit] Tag error:', tagError);
      }
    }

    return NextResponse.json({ success: true, data: responseData });
  } catch (error) {
    console.error('[ConvertKit] Exception:', error);
    return NextResponse.json({ success: true, error: String(error) });
  }
}
