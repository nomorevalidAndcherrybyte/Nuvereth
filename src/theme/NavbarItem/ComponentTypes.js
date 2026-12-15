// Docusaurus'un üst menü öğe türlerine "Animasyonları azalt" düğmesini ekler.
import ComponentTypes from '@theme-original/NavbarItem/ComponentTypes';
import MotionToggle from '@site/src/components/MotionToggle';

export default {
  ...ComponentTypes,
  'custom-motionToggle': MotionToggle,
};
