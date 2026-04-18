import { NextResponse } from 'next/server';

const CONVERTKIT_API_KEY = 'kit_a20352b7a558a79a0cac6853c25a958a';
const CONVERTKIT_FORM_ID = '7669097'; // Form ID principal - ajustar si tienes uno específico

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, firstName, tags, fields } = body;

    // Subscribe to ConvertKit
    const response = await fetch(
      `https://api.convertkit.com/v3/forms/${CONVERTKIT_FORM_ID}/subscribe`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          api_key: CONVERTKIT_API_KEY,
          email,
          first_name: firstName || '',
          tags: tags || [],
          fields: fields || {},
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error('ConvertKit error:', errorData);
      throw new Error('Failed to subscribe to ConvertKit');
    }

    const data = await response.json();
    
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
