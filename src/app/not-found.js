'use client';
import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <div style={styles.number}>404</div>
        <div style={styles.text}>Page not found</div>
        <div style={styles.text}>This may not mean anything.</div>
        <div style={styles.text}>I am probably working on something that has blown up.</div>
        <button style={styles.button} onClick={() => router.push('/')}>
          Go back home
        </button>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    width: '100%',
    height: '100vh',
    backgroundImage:
      'url(https://s3-us-west-2.amazonaws.com/s.cdpn.io/257418/andy-holmes-698828-unsplash.jpg)',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    fontFamily: '"Roboto Mono", "Liberation Mono", Consolas, monospace',
    color: 'rgba(255, 255, 255, 0.87)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '0 1rem',
  },
  container: {
    textAlign: 'center',
  },
  number: {
    fontSize: '4rem',
    fontWeight: 500,
    marginBottom: '1rem',
  },
  text: {
    fontWeight: 300,
    marginBottom: '0.5rem',
  },
  button: {
    marginTop: '1.5rem',
    padding: '0.75rem 1.5rem',
    backgroundColor: '#fff',
    color: '#000',
    border: 'none',
    borderRadius: '0.5rem',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
};
