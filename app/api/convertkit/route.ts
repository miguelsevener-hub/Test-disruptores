import { NextResponse } from 'next/server';

const CONVERTKIT_API_KEY = 'n5My_n69XO8IcWls0cvnCvfa2P_pedUki0bsd2xtDZA';
const CONVERTKIT_FORM_ID = '9345100'; // Form "Clare form" - Test Disruptores

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, firstName, tags, fields } = body;

    console.log('[ConvertKit] Attempting subscription:', { email, firstName, formId: CONVERTKIT_FORM_ID });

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

    const responseData = await response.json();
    
    if (!response.ok) {
      console.error('[ConvertKit] API Error:', responseData);
      // Aún así retornar success para que el usuario vea sus resultados
      // pero logear el error para debugging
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
    // Retornar success igualmente
    return NextResponse.json({ success: true, error: String(error) });
  }
}
