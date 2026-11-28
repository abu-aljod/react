import styles from './styles/Planets.module.css';

import { useSpaceDataContext } from '../context/SpaceDataContext';

import ErrorRedirect from '../components/ErrorRedirect';
import Loading from '../components/Loading';

function Planets() {
  const {
    sendSpacecraftToOtherPlanet,
    spacecrafts,
    planets,
    isLoading,
    error,
  } = useSpaceDataContext();

  if (error) return <ErrorRedirect location="/" />;
  if (isLoading) return <Loading />;

  return (
    <div className={styles.planets}>
      {planets.map((planet) => {
        const stationedSpacecrafts = spacecrafts.filter(
          (spacecraft) => spacecraft.currentLocation === planet.id
        );

        return (
          <div key={planet.id} className={styles.planet}>
            <div>
              {planet.pictureUrl ? (
                <img
                  className={styles.planet__img}
                  src={planet.pictureUrl}
                  alt={planet.name}
                />
              ) : (
                <p className={styles.planet__img}>🪐</p>
              )}
            </div>

            <div>
              <p className={styles.planet__info}>{planet.name}</p>
              <p className={styles.planet__info}>
                Population: {planet.currentPopulation}
              </p>
            </div>

            {/* Stationed spacecrafts and destination selector for each ship */}
            <div className={styles.planet__spacecrafts}>
              {stationedSpacecrafts.length === 0 ? (
                <p>No spacecraft stationed here</p>
              ) : (
                stationedSpacecrafts.map((spacecraft) => (
                  <div key={spacecraft.id} className={styles.planet__spacecraft}>
                    <p>
                      {spacecraft.name} (Capacity: {spacecraft.capacity})
                    </p>
                    <select
                      defaultValue=""
                      onChange={(e) => {
                        if (e.target.value !== '') {
                          sendSpacecraftToOtherPlanet(
                            spacecraft.id,
                            Number(e.target.value)
                          );
                        }
                      }}
                    >
                      <option value="" disabled>
                        Select destination planet...
                      </option>
                      {planets
                        .filter((destination) => destination.id !== planet.id)
                        .map((destination) => (
                          <option key={destination.id} value={destination.id}>
                            {destination.name}
                          </option>
                        ))}
                    </select>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Planets;
