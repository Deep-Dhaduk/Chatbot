import { useEffect, useState } from 'react';
import Form from 'next/form';

import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { EyeClosedIcon, EyeIcon } from './icons';

export function AuthForm({
  action,
  children,
  defaultEmail = '',
  setIsFormValid
}: {
  action: NonNullable<
    string | ((formData: FormData) => void | Promise<void>) | undefined
  >;
  children: React.ReactNode;
  defaultEmail?: string;
  setIsFormValid?:any
}) {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState('');


  useEffect(() => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const isValid = emailRegex.test(email) && password.length >=1;
      setIsFormValid(isValid);

  }, [email, password]);
  
  return (
    <Form action={action} className="flex flex-col gap-6 sm:px-10 px-4">
      <div className='flex flex-col sm:gap-6 gap-4'>
        <div className="flex flex-col gap-2">
          <Label
            htmlFor="email"
            className="text-neutral-600 font-medium leading-[19px]"
          >
            Email
          </Label>

          <Input
            id="email"
            name="email"
            className="text-sm h-9 border-neutral-200 rounded-lg text-neutral-900 placeholder:text-neutral-600"
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
            required
            autoFocus
            defaultValue={defaultEmail}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label
            htmlFor="password"
            className="text-neutral-600 font-medium leading-[19px]"
          >
            Password
          </Label>

          <div className="relative">
            <Input
              id="password"
              name="password"
              className="text-sm h-9 border-neutral-200 rounded-lg text-neutral-900 placeholder:text-neutral-600"
              type={showPassword ? "text" : "password"}
              placeholder='Enter your password'
              required
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className={`absolute right-0 top-0 h-full px-3 py-1 hover:bg-transparent [&_svg]:size-auto ${showPassword ? '' : 'pr-2.5'}`}
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? (
                <EyeIcon color='#737B8F' />
              ) : (
                <EyeClosedIcon color='#737B8F' size={20} />
              )}
            </Button>
          </div>
        </div>
      </div>

      {children}
    </Form>
  );
}
