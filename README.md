# 🚀 Space Travel

A single-page React application built for interplanetary evacuation management. Commanders can inspect habitable planets, view their fleet of spacecraft, construct new vessels with validated forms, decommission existing ships, and dispatch spacecraft across the solar system to transfer populations between worlds.

---

## ✨ Features

- **Home Page (`/`)**: Introduces the mission of Space Travel and provides an overview of available fleet and planetary management tools.
- **Spacecrafts Page (`/spacecrafts`)**:
  - Lists all active spacecraft with their name, passenger capacity, and visual preview.
  - Provides quick navigation to inspect individual spacecraft details or construct a new spacecraft.
  - Supports decommissioning individual vessels or clearing the entire fleet.
- **Spacecraft Details Page (`/spacecrafts/:id`)**: Displays full specifications for a selected spacecraft, including its description, passenger capacity, and image.
- **Spacecraft Construction Page (`/spacecrafts/buildSpacecraft`)**:
  - Built with **Formik** and **Material UI** for form state management and real-time input validation (`name`, `capacity`, `description`, and optional `pictureUrl`).
  - Includes a back-navigation control to return to the Spacecrafts overview.
- **Planets Page (`/planets`)**:
  - Lists all planets with their current populations and stationed spacecraft.
  - Enables dispatching any stationed spacecraft to a different destination planet (filtering out its current location) and automatically updates planetary populations.
- **Loading & Error Handling**:
  - Displays a centered Material UI loading overlay during asynchronous API operations.
  - Includes `try/catch` error handling and redirects unmatched routes (`*`) or failed lookups cleanly.
