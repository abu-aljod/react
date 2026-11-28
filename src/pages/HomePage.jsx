import styles from './styles/HomePage.module.css';

function HomePage() {
  return (
    <section className={styles.home}>
      <h2 className={styles.home__h2}>Welcome, Commander, to Space Travel!</h2>
      <p className={styles.home__p}>
        Earth has suffered centuries of environmental degradation, and humanity's future now lies among the transformed, habitable worlds of our solar system. As a fleet commander, use this platform to coordinate the evacuation of humankind and manage interplanetary operations.
      </p>

      <div className={styles.home__features}>
        <article className={styles.home__feature}>
          <h3 className={styles.home__h3}>🚀 Fleet Operations & Spacecraft Details</h3>
          <p className={styles.home__p}>
            View your entire active fleet in one place, inspect detailed specifications and passenger capacities for individual vessels, and decommission outdated spacecraft when they are no longer needed.
          </p>
        </article>

        <article className={styles.home__feature}>
          <h3 className={styles.home__h3}>🛠️ Spacecraft Construction</h3>
          <p className={styles.home__p}>
            Commission and build brand-new spacecraft directly on Earth by specifying each vessel's name, passenger capacity, mission description, and visual profile to expand evacuation capabilities.
          </p>
        </article>

        <article className={styles.home__feature}>
          <h3 className={styles.home__h3}>🪐 Planetary Hubs & Population Tracking</h3>
          <p className={styles.home__p}>
            Monitor all habitable planets across the solar system, keep track of current population levels on every world, and see which spacecraft are stationed at each planetary hub.
          </p>
        </article>

        <article className={styles.home__feature}>
          <h3 className={styles.home__h3}>🧭 Interplanetary Citizen Transfers</h3>
          <p className={styles.home__p}>
            Dispatch stationed spacecraft from their current planet to new destination worlds to safely transport citizens up to each vessel's maximum capacity.
          </p>
        </article>
      </div>
    </section>
  );
}

export default HomePage;