import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Metadata } from 'next';

import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';

import { APP_NAME } from '@/lib/constants';
import SignUpForm from './sign-up-form';
import { auth } from '@/auth';

export const metadata: Metadata = {
  title: 'Sign Up',
};

const SignUpPage = async () => {
  const session = await auth();
  if (session) return redirect('/');

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <Link href="/" className="flex-center">
          <Image
            src="/images/logo.svg"
            alt={`${APP_NAME} Logo`}
            width={100}
            height={100}
            priority={true}
          />
        </Link>
        <CardTitle className="text-center">Create an account</CardTitle>
        <CardDescription className="text-center">
          Create an account to get started
        </CardDescription>
      </CardHeader>
      <CardContent>
        <SignUpForm />
      </CardContent>
    </Card>
  );
};

export default SignUpPage;
