import type {ReactNode} from 'react';
import clsx from 'clsx';
import Translate from '@docusaurus/Translate';
import Heading from '@theme/Heading';
import styles from './styles.module.css';


type FeatureItem = {
  title: ReactNode;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: (
      <Translate
        id="homepage.feature.core.title"
        description="The title of the framework-agnostic core feature">
        Framework-Agnostic Core
      </Translate>
    ),
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        <Translate
          id="homepage.feature.core.description"
          description="The description of the framework-agnostic core feature"
          values={{
            core: <code>@interactive-video-labs/core</code>,
            player: <code>IVLabsPlayer</code>,
          }}>
          {
            'Built with zero-dependency TypeScript ({core}) featuring {player}, a state machine, segment branching, and pluggable decision adapters.'
          }
        </Translate>
      </>
    ),
  },
  {
    title: (
      <Translate
        id="homepage.feature.wrappers.title"
        description="The title of the multi-framework wrappers feature">
        Multi-Framework Wrappers
      </Translate>
    ),
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        <Translate
          id="homepage.feature.wrappers.description"
          description="The description of the multi-framework wrappers feature"
          values={{
            react: <strong>React</strong>,
            vue: <strong>Vue 3</strong>,
            angular: <strong>Angular (19-22)</strong>,
            svelte: <strong>Svelte</strong>,
          }}>
          {
            'Embed interactive video with typed props, events, and callbacks across {react}, {vue}, {angular}, and {svelte}.'
          }
        </Translate>
      </>
    ),
  },
  {
    title: (
      <Translate
        id="homepage.feature.backend.title"
        description="The title of the cue persistence and backend APIs feature">
        Cue Persistence &amp; Backend APIs
      </Translate>
    ),
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        <Translate
          id="homepage.feature.backend.description"
          description="The description of the cue persistence and backend APIs feature"
          values={{
            sqlalchemy: <strong>SQLAlchemy</strong>,
            fastapi: <strong>FastAPI</strong>,
          }}>
          {
            'Pair frontend playback with Python, {sqlalchemy}, and {fastapi} packages for cue storage, session state, and node-transition validation.'
          }
        </Translate>
      </>
    ),
  },
];

function Feature({title, Svg, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg
          className={styles.featureSvg}
          aria-hidden="true"
          focusable="false"
        />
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
    <section
      className={styles.features}
      aria-labelledby="homepage-features-title">
      <div className="container">
        <Heading
          as="h2"
          id="homepage-features-title"
          className={styles.visuallyHidden}>
          <Translate
            id="homepage.features.title"
            description="The accessible title for the homepage features section">
            Key Features
          </Translate>
        </Heading>
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}