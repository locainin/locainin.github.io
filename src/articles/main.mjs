import { initArticleIntro } from './intro.mjs';
import { initContents } from './contents.mjs';
import { initReader } from './reader.mjs';

const dispose = initArticleIntro(document, window);
const disposeReader = initReader(document, window);
const disposeContents = initContents(document, window);

// Development updates replace the scene and reader controls together
if (import.meta.hot) import.meta.hot.dispose(() => {
  dispose();
  disposeContents();
  disposeReader();
});
