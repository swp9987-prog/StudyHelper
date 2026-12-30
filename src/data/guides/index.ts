import { TopicStudyGuide } from '../../types';
import { EECS203_GUIDES } from './eecs203';
import { EECS280_GUIDES } from './eecs280';
import { EECS281_GUIDES } from './eecs281';
import { EECS370_GUIDES } from './eecs370';
import { EECS376_GUIDES } from './eecs376';
import { MATH214_GUIDES } from './math214';
import { EECS482_GUIDES } from './eecs482';
import { EECS484_GUIDES } from './eecs484';
import { EECS485_GUIDES } from './eecs485';
import { STATS_GUIDES } from './stats';

export const STUDY_GUIDES: Record<string, TopicStudyGuide> = {
  ...EECS203_GUIDES,
  ...EECS280_GUIDES,
  ...EECS281_GUIDES,
  ...EECS370_GUIDES,
  ...EECS376_GUIDES,
  ...MATH214_GUIDES,
  ...EECS482_GUIDES,
  ...EECS484_GUIDES,
  ...EECS485_GUIDES,
  ...STATS_GUIDES,
};

export function getTopicGuide(topicId: string): TopicStudyGuide | undefined {
  return STUDY_GUIDES[topicId];
}
