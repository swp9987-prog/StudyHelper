import { TopicStudyGuide } from '../../types';
import { CORE_LOWER_GUIDES } from './coreLower';
import { CORE_UPPER_GUIDES } from './coreUpper';
import { ULCS_SYSTEMS_GUIDES } from './ulcsSystems';
import { ULCS_WEB_STATS_GUIDES } from './ulcsWebStats';

export const STUDY_GUIDES: Record<string, TopicStudyGuide> = {
  ...CORE_LOWER_GUIDES,
  ...CORE_UPPER_GUIDES,
  ...ULCS_SYSTEMS_GUIDES,
  ...ULCS_WEB_STATS_GUIDES,
};

export function getTopicGuide(topicId: string): TopicStudyGuide | undefined {
  return STUDY_GUIDES[topicId];
}
