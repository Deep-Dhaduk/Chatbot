import React, { Suspense } from 'react';
import ResetPassword from '@/components/reset-password';

const Resetpassword = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ResetPassword />
    </Suspense>
  );
};

export default Resetpassword;
