import { cn } from '@/lib/utils';
import { cva } from 'class-variance-authority';

type ButtonProps = React.HTMLAttributes<HTMLButtonElement> & {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary';
};

const Button = ({ className, size, variant, ...props }: ButtonProps) => {
  return (
    <button
      {...props}
      className={cn(buttonVariants({ size, variant, className }))}
    />
  );
};

const buttonVariants = cva(
  'py-2 px-4 rounded-md hover:opacity-90 transition-opacity',
  {
    variants: {
      size: {
        sm: 'text-sm',
        md: 'text-base',
        lg: 'text-lg',
      },
      variant: {
        primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/90',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
);

export default Button;
