// 구독용 캘린더 파일: 모든 행사
import { allEvents, icsResponse, siteRoot } from '../lib/events.js';

export const GET = ({ site }) => icsResponse(allEvents, siteRoot(site));
