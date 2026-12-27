import { initMedia } from './controller.mjs';

// Pages with ordinary videos do not need the project animation loaders
const dispose = initMedia(document, window);
if (import.meta.hot) import.meta.hot.dispose(dispose);
