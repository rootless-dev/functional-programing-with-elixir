import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Pensar funcional, vindo de POO',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        Cada conceito tem um box <strong>“Vindo de POO”</strong> contrastando
        com Java/C#/Python. Imutabilidade, pattern matching e funções no lugar
        de objetos, explicados passo a passo.
      </>
    ),
  },
  {
    title: 'Mão na massa de verdade',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        Exercícios a cada conceito, mini-projetos por módulo e um projeto-guia
        final que integra tudo. Todo o código é validado no Elixir real — não é
        só leitura.
      </>
    ),
  },
  {
    title: 'A stack completa',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        Da linguagem ao deploy: OTP, Ecto, Phoenix (REST e HTML), LiveView,
        Channels, GraphQL, autenticação OIDC, mensageria, observabilidade e
        produção.
      </>
    ),
  },
];

function Feature({title, Svg, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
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
