// Docusaurus'un uyarı kutularına ":::spoiler" türünü ekler.
import DefaultAdmonitionTypes from '@theme-original/Admonition/Types';
import Spoiler from '@site/src/components/Spoiler';

export default {
  ...DefaultAdmonitionTypes,
  spoiler: Spoiler,
};
