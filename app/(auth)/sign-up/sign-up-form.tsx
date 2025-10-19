'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SIGN_UP_DEFAULT_VALUES } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { useActionState } from 'react';
import { signUpUser } from '@/lib/actions/user.actions';
import { useFormStatus } from 'react-dom';
import Link from 'next/link';

const SignUpForm = () => {
  const [data, action] = useActionState(signUpUser, {
    success: false,
    message: '',
  });

  const SignUpButton = () => {
    const { pending } = useFormStatus();

    return (
      <Button
        className="w-full"
        variant="default"
        type="submit"
        disabled={pending}
      >
        {pending ? 'Creating Account...' : 'Create Account'}
      </Button>
    );
  };

  return (
    <form action={action} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          name="name"
          type="text"
          defaultValue={SIGN_UP_DEFAULT_VALUES.name}
          autoComplete="name"
          placeholder="John Doe"
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email Address</Label>
        <Input
          id="email"
          name="email"
          type="email"
          defaultValue={SIGN_UP_DEFAULT_VALUES.email}
          autoComplete="email"
          placeholder="example@example.com"
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          defaultValue={SIGN_UP_DEFAULT_VALUES.password}
          autoComplete="password"
          placeholder="********"
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="confirmPassword">Confirm Password</Label>
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          defaultValue={SIGN_UP_DEFAULT_VALUES.confirmPassword}
          autoComplete="confirm-password"
          required
        />
      </div>
      <div>
        <SignUpButton />
      </div>

      {data && !data.success && (
        <div className="text-sm text-destructive text-center">
          {data.message}
        </div>
      )}

      <div className="text-sm text-center text-muted-foreground mt-4">
        Already have an account?{' '}
        <Link href="/sign-in" target="_self" className="link font-medium">
          Sign In
        </Link>
      </div>
    </form>
  );
};

export default SignUpForm;
