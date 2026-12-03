import { expect } from 'chai';
import { PinejsClientCore } from '..';

class PinejsClient extends PinejsClientCore {
	public _request(): Promise<any> {
		return Promise.resolve({ d: [{ id: 1, slug: 'a' }] });
	}
}

describe('getOrCreate typings', () => {
	it('should not type the result as possibly undefined', async () => {
		const result = await new PinejsClient('/').getOrCreate({
			resource: 'a',
			id: { slug: 'a' },
			body: {},
			options: { $select: 'id' },
		});
		// This would fail to type check if the result could be undefined
		const id: number = result.id;
		expect(id).to.equal(1);
	});
});
