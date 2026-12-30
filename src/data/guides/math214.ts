import { TopicStudyGuide } from '../../types';
import { MATH214_PART1_GUIDES } from './math214Part1';
import { MATH214_PART2_GUIDES } from './math214Part2';

export const MATH214_GUIDES: Record<string, TopicStudyGuide> = {
  ...MATH214_PART1_GUIDES,
  ...MATH214_PART2_GUIDES,
};
