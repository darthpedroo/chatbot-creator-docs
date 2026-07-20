import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Tu propio agente de IA',
    description: (
      <>
        Creá un chatbot con su propio prompt, modelo y personalidad en
        minutos, sin escribir código de backend.
      </>
    ),
  },
  {
    title: 'Con el contexto de tu negocio',
    description: (
      <>
        Subile archivos o conectale herramientas externas por MCP para que
        responda con información real, no solo con lo que sabe el modelo.
      </>
    ),
  },
  {
    title: 'Embebido en tu web',
    description: (
      <>
        Personalizá su apariencia y pegalo en tu sitio con un simple{' '}
        <code>&lt;script&gt;</code>, listo para responder a tus visitantes.
      </>
    ),
  },
];

function Feature({title, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
