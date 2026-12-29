// 행사 하나를 담은 캘린더 파일
import { allEvents, icsResponse, siteRoot } from '../../lib/events.js';

export const getStaticPaths = () => allEvents.map((event) => ({ params: { slug: event.slug }, props: { event } }));

export const GET = ({ props, site }) => icsResponse([props.event], siteRoot(site));
