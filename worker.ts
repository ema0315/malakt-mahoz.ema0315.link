import { WorkerEntrypoint } from 'cloudflare:workers';
import app from './site/.svelte-kit/cloudflare/_worker.js';
import { gateway, withCachePolicy } from './gateway.ts';

export class Pages extends WorkerEntrypoint {
	async fetch(request) {
		return withCachePolicy(request, await app.fetch(request, this.env, this.ctx));
	}
}

export default {
	fetch(request, env, ctx) {
		return gateway(request, ctx.exports.Pages);
	}
};
