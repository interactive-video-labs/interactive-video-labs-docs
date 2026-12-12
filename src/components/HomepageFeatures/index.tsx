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
    title: 'Framework-Agnostic Core',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        Built with zero-dependency TypeScript (<code>@interactive-video-labs/core</code>)
        featuring <code>IVLabsPlayer</code>, a state machine, segment branching, and
        pluggable decision adapters.
      </>
    ),
  },
  {
    title: 'Multi-Framework Wrappers',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        Embed interactive video with typed props, events, and callbacks across{' '}
        <strong>React</strong>, <strong>Vue 3</strong>,{' '}
        <strong>Angular (15+)</strong>, and <strong>Svelte</strong>.
      </>
    ),
  },
  {
    title: 'Cue Persistence & Backend APIs',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        Pair frontend playback with Python, <strong>SQLAlchemy</strong>, and{' '}
        <strong>FastAPI</strong> packages for cue storage, session state, and
        node-transition validation.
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