import { NextResponse } from 'next/server';

const CONVERTKIT_API_KEY = 'kit_074d5bfa1d7223663067e280734b167a'; // V4 API Key
const CONVERTKIT_FORM_ID = '9345100'; // Form "Clare form" - Test Disruptores

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, firstName, tags, fields } = body;

    console.log('[ConvertKit] Attempting subscription:', { email, firstName, formId: CONVERTKIT_FORM_ID });

    // V4 API usa Bearer token en headers
    const response = await fetch(
      `https://api.kit.com/v4/forms/${CONVERTKIT_FORM_ID}/subscribe`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${CONVERTKIT_API_KEY}`,
        },
        body: JSON.stringify({
          email_address: email,
          first_name: firstName || '',
          tags: tags || [],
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

    console.log('[ConvertKit] Success:', responseData);
    return NextResponse.json({ success: true, data: responseData });
  } catch (error) {
    console.error('[ConvertKit] Exception:', error);
    return NextResponse.json({ success: true, error: String(error) });
  }
}
