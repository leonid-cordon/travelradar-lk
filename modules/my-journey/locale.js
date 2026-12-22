import { copy as english } from './en.js';
import { copy as russian } from './ru.js';

export const language = typeof document !== 'undefined' && /^en(?:-|$)/i.test(document.documentElement.lang) ? 'en' : 'ru';
export const intlLocale = language === 'en' ? 'en-US' : 'ru-RU';
export const copy = language === 'en' ? english : russian;
export const guideLink = url => language === 'en' ? url.replace(/^\/ru(?=\/)/, '/en') : url;
