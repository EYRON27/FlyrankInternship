import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
  username: z.string().min(3, { message: 'Username must be at least 3 characters' }).max(20),
  email: z.string().email({ message: 'Invalid email address' }),
  notifications: z.boolean(),
});

type FormData = z.infer<typeof schema>;

export default function SettingsForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      username: '',
      email: '',
      notifications: false,
    },
  });

  const onSubmit = async (data: FormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('Saved data:', data);
    alert('Settings saved successfully!');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Profile Settings</h2>
      <form onSubmit={handleSubmit(onSubmit)} aria-label="Settings Form" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <div>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            aria-invalid={errors.username ? 'true' : 'false'}
            aria-describedby="username-error"
            {...register('username')}
          />
          {errors.username && <span id="username-error" style={{ color: 'red', display: 'block' }}>{errors.username.message}</span>}
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby="email-error"
            {...register('email')}
          />
          {errors.email && <span id="email-error" style={{ color: 'red', display: 'block' }}>{errors.email.message}</span>}
        </div>

        <div>
          <label>
            <input
              type="checkbox"
              {...register('notifications')}
            />
            Receive Notifications
          </label>
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save Settings'}
        </button>
      </form>
    </div>
  );
}
