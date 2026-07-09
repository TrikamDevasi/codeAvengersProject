import supabase from './supabase';

export async function signInWithGoogle(appName: string = 'Flowspace') {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/dashboard`
    }
  });

  if (error) {
    console.error('[google-auth] signInWithOAuth failed:', error.message);
  }
}

export async function handleGoogleRedirect() {
  // Supabase automatically handles the OAuth redirect and session extraction
  // in the background. We no longer need custom logic here.
  
  // Optionally, you could check for error descriptions in the URL here
  const params = new URLSearchParams(window.location.search);
  const errorDescription = params.get('error_description');
  if (errorDescription) {
    console.error('[google-auth] Auth error from redirect:', errorDescription);
  }
}
