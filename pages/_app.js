import { useEffect } from 'react';
import { BodyCompositionProvider } from '../contexts/bodycomposition.context';
import Layout, { layout } from '../components/layout';
import { wakeYagcc } from '../services/config';
import '@/styles/globals.css'

export default function App({ Component, pageProps }) {
  useEffect(() => { wakeYagcc(); }, []);

  return (
    <BodyCompositionProvider>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </BodyCompositionProvider>
  )
}
