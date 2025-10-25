
'use client';

import { redirect } from 'next/navigation';
import { useEffect } from 'react';

export default function BerandaRedirectPage() {
  useEffect(() => {
    redirect('/home/dashboard');
  }, []);

  return null;
}
