import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './index.module.css';

export default function Home() {
  const diagram = useBaseUrl('/img/architecture.svg');
  return (
    <Layout title="Blender and Excalidraw MCP connectors" description="Local Blender and Excalidraw exposed to Perplexity through Caddy and Tailscale Funnel.">
      <header className={styles.hero}>
        <div className="container">
          <h1>Blender and Excalidraw as Perplexity connectors</h1>
          <p>A Windows setup with Tailscale Funnel, Caddy, a FastMCP tool allowlist and NSSM services. Includes the change history, the commands used and the open gaps.</p>
          <div className={styles.actions}>
            <Link className="button button--primary button--lg" to="/docs/overview">Read the overview</Link>
            <Link className="button button--secondary button--lg" to="/docs/troubleshooting">The HTTP 401 case</Link>
          </div>
        </div>
      </header>
      <main className="container">
        <section className={styles.cards} aria-label="Summary">
          <article><h2>Problem</h2><p>Remote access to two local applications without opening their ports.</p></article>
          <article><h2>Approach</h2><p>Local tests first, then a guard, a gateway, services and a log-based diagnosis.</p></article>
          <article><h2>Result</h2><p>Both connectors reported working. A restart test and tool calls from Perplexity are still open.</p></article>
        </section>
        <img className={styles.diagram} src={diagram} alt="Request path: Perplexity, Tailscale Funnel, Caddy, then the Excalidraw guard and canvas, or the Blender proxy" />
      </main>
    </Layout>
  );
}
