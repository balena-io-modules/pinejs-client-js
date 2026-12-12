import { expect } from 'chai';
import { PinejsClientCore } from '..';

class PinejsClient extends PinejsClientCore {
	public urls: string[] = [];
	public _request(
		params: Parameters<PinejsClientCore['_request']>[0],
	): Promise<any> {
		this.urls.push(params.url);
		return Promise.resolve({ d: [] });
	}
}

describe('prepare typings', () => {
	it('should require the parameter aliases that were declared', async () => {
		const client = new PinejsClient('/');
		const prepared = client.prepare(
			{ resource: 'a', options: { $filter: { b: { '@': 'b' } } } },
			{ b: ['number'] },
		);
		await prepared({ b: 1 });
		// @ts-expect-error The declared `b` alias is missing
		await prepared();
		// @ts-expect-error The declared `b` alias is missing
		await prepared({});
		expect(client.urls).to.deep.equal([
			'/a?$filter=b eq @b&@b=1',
			'/a?$filter=b eq @b',
			'/a?$filter=b eq @b&',
		]);
	});

	it('should not require parameter aliases when none were declared', async () => {
		const client = new PinejsClient('/');
		const prepared = client.prepare({ resource: 'a' }, {});
		await prepared();
		await prepared({});
		expect(client.urls).to.deep.equal(['/a', '/a?']);
	});
});
