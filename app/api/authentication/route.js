import CryptoJS from 'crypto-js';
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import {
  generateServerAuthKey,
  generateServerSignature,
  signJWT,
} from '@/lib/utils/server';

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    const apiRequest = await fetch(process.env.API_ENDPOINT + 'main.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-TOKEN': await generateServerSignature(),
        'X-AUTH-KEY': await generateServerAuthKey(),
      },
      body: JSON.stringify({
        query:
          'SELECT id, name, role FROM authentication WHERE email = ? AND password = ?',
        params: [email, password],
      }),
    });

    const response = await apiRequest.json();

    if (!response.length) {
      return NextResponse.json(
        { message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const token = await signJWT({ data: response }, { exp: '168h' });
    const secureToken = CryptoJS.AES.encrypt(
      token,
      process.env.CRYPTO_SECRET
    ).toString();

    const cookieOptions = {
      name: process.env.NEXT_PUBLIC_PREFIX_KEY + '-token',
      value: secureToken,
      httpOnly: true,
      path: '/',
      secure: process.env.NODE_ENV !== 'development',
      maxAge: 315360000,
    };

    await Promise.all([cookies().set(cookieOptions)]);

    return NextResponse.json(
      {
        message: 'Login successful',
        user: { name: response?.[0]?.name, role: response?.[0]?.role },
      },
      { status: 200 }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: 'Something went wrong' },
      { status: 500 }
    );
  }
}
