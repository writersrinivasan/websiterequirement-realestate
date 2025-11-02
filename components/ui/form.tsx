import * as React from 'react';

interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {}

const Form = React.forwardRef<HTMLFormElement, FormProps>(
  ({ className, ...props }, ref) => {
    return <form className={className} ref={ref} {...props} />;
  }
);
Form.displayName = 'Form';

interface FormFieldProps {
  children: React.ReactNode;
  className?: string;
}

const FormField = ({ children, className }: FormFieldProps) => {
  return <div className={className}>{children}</div>;
};

interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

const FormLabel = React.forwardRef<HTMLLabelElement, FormLabelProps>(
  ({ className, ...props }, ref) => {
    return (
      <label
        className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className}`}
        ref={ref}
        {...props}
      />
    );
  }
);
FormLabel.displayName = 'FormLabel';

interface FormMessageProps {
  children?: React.ReactNode;
  className?: string;
}

const FormMessage = ({ children, className }: FormMessageProps) => {
  if (!children) return null;
  
  return (
    <p className={`text-sm text-destructive ${className}`}>
      {children}
    </p>
  );
};

export { Form, FormField, FormLabel, FormMessage };
