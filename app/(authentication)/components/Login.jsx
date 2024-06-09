'use client';
import React from 'react';
import toast from 'react-hot-toast';

import { z } from 'zod';
import { Input } from '@nextui-org/react';
import { Eye, EyeOff } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useImdosUI } from '@/providers/ImdosProvider';
import { LoadingButton } from '@/components/imdos-ui/loading-button';

const schema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export default function Login() {
  const [passwordToggle, setPasswordToggle] = React.useState(false);
  const { setLoading } = useImdosUI();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    setLoading(true);
    const request = await fetch('/api/authentication', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ...data }),
    });

    const response = await request.json();

    if (!request.ok) {
      toast.error(response.message);
    }
    if (request.status == 200) {
      localStorage.setItem(
        process.env.NEXT_PUBLIC_PREFIX_KEY + '-user',
        JSON.stringify(response?.user)
      );
      location.replace('/admin/dashboard');
    }
    setLoading(false);
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='flex flex-col space-y-2'
      >
        <Input
          type='email'
          label='Email'
          {...register('email')}
          isInvalid={Boolean(errors?.email)}
          errorMessage={errors?.email?.message}
        />
        <Input
          type={passwordToggle ? 'text' : 'password'}
          label='Password'
          {...register('password')}
          isInvalid={Boolean(errors?.password)}
          errorMessage={errors?.password?.message}
          endContent={
            <button
              className='focus:outline-none'
              type='button'
              onClick={() => setPasswordToggle(!passwordToggle)}
            >
              {passwordToggle ? (
                <EyeOff className='text-xl text-default-400 pointer-events-none mb-[5px]' />
              ) : (
                <Eye className='text-xl text-default-400 pointer-events-none mb-[5px]' />
              )}
            </button>
          }
        />
        <LoadingButton className='py-6'>Login</LoadingButton>
      </form>
    </>
  );
}
