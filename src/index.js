import Resolver from '@forge/resolver';
import { scoreHook, makeBrief } from './score.js';
const resolver = new Resolver();
resolver.define('scoreHook', ({ payload }) => scoreHook(payload?.text || ''));
resolver.define('makeBrief', ({ payload }) => makeBrief(payload || {}));
export const handler = resolver.getDefinitions();
